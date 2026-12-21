/**
 * Short-lived links to protected files.
 *
 * An <img>, <audio> or <video> fetches its file by itself and cannot send the
 * Authorization header. Its address used to carry the session token (?token=…),
 * which then stayed in browser history and server logs. It now carries a file
 * link made by POST /api/file-links: one address, reading only, valid a few
 * minutes, and ended with the sign-in (see backend/services/fileLinks.js).
 */
import { useEffect, useRef, useState } from 'react';

type ApiCall = (endpoint: string, options?: RequestInit) => Promise<Response>;

const API_BASE = String(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '');

/** Links last 15 minutes; a page left open gets new ones before that. */
const RENEW_MS = 10 * 60 * 1000;

/**
 * Links for these addresses (API paths such as "/tcf/co/questions/4/audio", or
 * whole URLs), in the same order. An address no link can open gets null.
 */
export async function fetchFileLinks(apiCall: ApiCall, paths: string[]): Promise<(string | null)[]> {
  if (!paths.length) return [];
  const resp = await apiCall('/file-links', { method: 'POST', body: JSON.stringify({ paths }) });
  if (!resp.ok) throw new Error('The file links could not be prepared');
  const body = await resp.json().catch(() => null);
  const links: unknown[] = Array.isArray(body?.links) ? body.links : [];
  return paths.map((_, i) => {
    const url = (links[i] as { url?: unknown } | null | undefined)?.url;
    // The server answers with a path under the API; the address is always ours.
    return typeof url === 'string' && url.startsWith('/') ? `${API_BASE}${url}` : null;
  });
}

/** A link for one address. Throws when none can be made. */
export async function fetchFileLink(apiCall: ApiCall, path: string): Promise<string> {
  const [link] = await fetchFileLinks(apiCall, [path]);
  if (!link) throw new Error('This file cannot be opened');
  return link;
}

/**
 * Links for the addresses a view shows, renewed while it stays open.
 * Returns address → link; an address is missing until its link has arrived.
 */
export function useFileLinks(apiCall: ApiCall, paths: (string | null | undefined)[]): Record<string, string> {
  const wanted = Array.from(new Set(paths.filter((p): p is string => !!p))).sort();
  const key = wanted.join('\n');
  const callRef = useRef(apiCall);
  callRef.current = apiCall;
  const [links, setLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    const list = key ? key.split('\n') : [];
    if (!list.length) {
      setLinks({});
      return undefined;
    }
    let live = true;
    const load = () => {
      fetchFileLinks(callRef.current, list)
        .then(found => {
          if (!live) return;
          const next: Record<string, string> = {};
          list.forEach((p, i) => { const l = found[i]; if (l) next[p] = l; });
          setLinks(next);
        })
        // The picture or the player shows its own error; the next renewal tries again.
        .catch(() => undefined);
    };
    load();
    const timer = window.setInterval(load, RENEW_MS);
    return () => { live = false; window.clearInterval(timer); };
  }, [key]);

  return links;
}
