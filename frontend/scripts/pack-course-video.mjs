#!/usr/bin/env node
// Packages a rendered course video into an AES-128-CBC encrypted HLS stream in
// frontend/public/learn/video/hls/<streamId>/ while keeping the 16-byte decryption
// key exclusively in backend/private/course-videos/<streamId>.key.
// The captions are the whole script in clear: they go to backend/data/course-captions/,
// and the server sends them only to accounts that may watch the video. To write the
// captions again without new segments and a new key: course-captions.mjs.
//
// Usage:
//   node frontend/scripts/pack-course-video.mjs <streamId> [--input=<mp4>] [--html=<html>] [--force]

import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { captionsFile, writeCaptions } from './course-captions.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');

export async function probeDuration(filePath) {
  const { stdout } = await execFileAsync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath.replace(/\\/g, '/')],
    { maxBuffer: 2 * 1024 * 1024 }
  );
  return Number(String(stdout).trim()) || 0;
}

function isAlreadyPackaged(keyFile, outDir, captions) {
  if (!fs.existsSync(captions)) return false;
  if (!fs.existsSync(keyFile) || fs.statSync(keyFile).size !== 16) return false;
  if (!fs.existsSync(outDir)) return false;
  const files = fs.readdirSync(outDir);
  if (!files.includes('index.m3u8') || !files.includes('poster.jpg')) return false;
  return files.some((f) => /^seg_\d+\.ts$/i.test(f));
}

async function runFfmpeg(args) {
  await execFileAsync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], {
    maxBuffer: 10 * 1024 * 1024,
  });
}

export async function packCourseVideo({
  streamId,
  videoFile,
  htmlFile,
  force = false,
  quiet = false,
}) {
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(streamId)) {
    throw new Error(`Invalid streamId: ${streamId}`);
  }
  const resolvedVideo = path.isAbsolute(videoFile) ? videoFile : path.join(REPO_ROOT, videoFile);
  const resolvedHtml = path.isAbsolute(htmlFile) ? htmlFile : path.join(REPO_ROOT, htmlFile);

  if (!fs.existsSync(resolvedVideo)) throw new Error(`Missing video file: ${resolvedVideo}`);
  if (!fs.existsSync(resolvedHtml)) throw new Error(`Missing HTML file: ${resolvedHtml}`);

  const keyDir = path.join(REPO_ROOT, 'backend', 'private', 'course-videos');
  const keyFile = path.join(keyDir, `${streamId}.key`);
  const outDir = path.join(REPO_ROOT, 'frontend', 'public', 'learn', 'video', 'hls', streamId);

  fs.mkdirSync(keyDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });

  const durationSec = await probeDuration(resolvedVideo);

  if (!force && isAlreadyPackaged(keyFile, outDir, captionsFile(streamId))) {
    const segs = fs.readdirSync(outDir).filter((f) => /^seg_\d+\.ts$/i.test(f));
    if (!quiet) console.log(`[pack-course-video] ${streamId}: cached (${segs.length} .ts, ${durationSec.toFixed(2)}s)`);
    return { streamId, skipped: true, segments: segs.length, durationSec, encoder: 'cached' };
  }

  for (const name of fs.readdirSync(outDir)) {
    if (/^(seg_\d+\.ts|index\.m3u8)$/i.test(name)) {
      fs.unlinkSync(path.join(outDir, name));
    }
  }

  const keyBytes = crypto.randomBytes(16);
  const ivHex = crypto.randomBytes(16).toString('hex');
  fs.writeFileSync(keyFile, keyBytes);

  const tmpKeyInfo = path.join(os.tmpdir(), `lfwn-hls-keyinfo-${streamId}-${process.pid}-${Date.now()}.txt`);
  const posixKeyPath = keyFile.replace(/\\/g, '/');
  fs.writeFileSync(tmpKeyInfo, `key\n${posixKeyPath}\n${ivHex}\n`, 'utf8');

  const playlistPath = path.join(outDir, 'index.m3u8').replace(/\\/g, '/');
  const segPattern = path.join(outDir, 'seg_%03d.ts').replace(/\\/g, '/');
  const posixInput = resolvedVideo.replace(/\\/g, '/');
  const posixKeyInfo = tmpKeyInfo.replace(/\\/g, '/');

  const hlsArgs = [
    '-f', 'hls',
    '-hls_time', '4',
    '-hls_playlist_type', 'vod',
    '-hls_flags', 'independent_segments',
    '-hls_key_info_file', posixKeyInfo,
    '-hls_segment_filename', segPattern,
    playlistPath,
  ];

  let usedEncoder = 'h264_nvenc';
  try {
    try {
      await runFfmpeg([
        '-i', posixInput,
        '-c:v', 'h264_nvenc', '-preset', 'p5', '-cq', '23',
        '-g', '120', '-keyint_min', '120', '-forced-idr', '1',
        '-c:a', 'copy',
        ...hlsArgs,
      ]);
    } catch {
      usedEncoder = 'libx264';
      for (const name of fs.readdirSync(outDir)) {
        if (/^(seg_\d+\.ts|index\.m3u8)$/i.test(name)) {
          fs.unlinkSync(path.join(outDir, name));
        }
      }
      await runFfmpeg([
        '-i', posixInput,
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '21',
        '-g', '120', '-keyint_min', '120', '-sc_threshold', '0',
        '-c:a', 'copy',
        ...hlsArgs,
      ]);
    }

    const posterSec = Math.min(1.6, Math.max(0.4, durationSec * 0.15)).toFixed(2);
    const posterPath = path.join(outDir, 'poster.jpg').replace(/\\/g, '/');
    await runFfmpeg([
      '-ss', posterSec,
      '-i', posixInput,
      '-vframes', '1',
      '-vf', 'scale=1280:-2',
      '-q:v', '3',
      posterPath,
    ]);

    const cueCount = (await writeCaptions(streamId, path.dirname(resolvedHtml))).length;
    const segments = fs.readdirSync(outDir).filter((f) => /^seg_\d+\.ts$/i.test(f));

    if (!quiet) {
      console.log(`[pack-course-video] ${streamId} (${usedEncoder}): ${segments.length} .ts | ${durationSec.toFixed(2)}s | ${cueCount} cues`);
    }
    return { streamId, skipped: false, segments: segments.length, durationSec, cueCount, encoder: usedEncoder };
  } finally {
    try {
      fs.unlinkSync(tmpKeyInfo);
    } catch {
      // ignore cleanup error
    }
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) {
  const args = process.argv.slice(2);
  const streamId = args.find((a) => !a.startsWith('-')) || '';
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(streamId)) {
    console.error('Usage: node frontend/scripts/pack-course-video.mjs <streamId> [--input=<mp4>] [--html=<html>] [--force]');
    process.exit(1);
  }
  const getArg = (prefix) => {
    const hit = args.find((a) => a.startsWith(prefix));
    return hit ? hit.slice(prefix.length) : '';
  };
  const videoFile = getArg('--input=') || path.join('videos', streamId, 'out', 'final.mp4');
  const htmlFile = getArg('--html=') || path.join('videos', streamId, 'index.html');
  const force = args.includes('--force');

  packCourseVideo({ streamId, videoFile, htmlFile, force })
    .catch((err) => {
      console.error('✗ pack-course-video failed:', err.message);
      process.exit(1);
    });
}
