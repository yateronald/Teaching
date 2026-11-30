// Global project endpoint with the existing API key: node backend/test-vertex-neon.js
// Use the Google Gen AI SDK with Application Default Credentials: node backend/test-vertex-neon.js --adc
const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env'), quiet: true });

const model = 'gemini-4-neon';
const prompt = 'Reply with exactly this word: Bonjour';
const generationConfig = { maxOutputTokens: 256, thinkingConfig: { thinkingLevel: 'LOW' } };
const useAdc = process.argv.includes('--adc');
const apiKey = [process.env.VERTEX_API_KEY, process.env.GOOGLE_CLOUD_API_KEY, process.env.Google_cloud_key]
    .map(value => value?.trim())
    .find(Boolean);

async function testWithAdc(project) {
    const { GoogleGenAI } = require('@google/genai');
    const ai = new GoogleGenAI({ vertexai: true, project, location: 'global', apiVersion: 'v1' });
    const result = await ai.models.generateContent({
        model,
        contents: prompt,
        config: { ...generationConfig, abortSignal: AbortSignal.timeout(30_000) },
    });
    const answer = result.text?.trim();
    if (!answer) {
        throw new Error(`No text returned (${result.candidates?.[0]?.finishReason || result.promptFeedback?.blockReason || 'unknown reason'}).`);
    }
    return { modelVersion: result.modelVersion, answer };
}

async function testWithApiKey(project) {
    if (!apiKey) {
        throw new Error('Set VERTEX_API_KEY, GOOGLE_CLOUD_API_KEY, or Google_cloud_key in the environment or backend/.env.');
    }

    const endpoint = `https://aiplatform.googleapis.com/v1/projects/${encodeURIComponent(project)}/locations/global/publishers/google/models/${model}:generateContent`;
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        redirect: 'error',
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig,
        }),
    });

    const result = await response.json().catch(() => null);
    if (!response.ok) {
        const detail = result?.error?.message || response.statusText;
        throw new Error(`HTTP ${response.status}: ${detail}`);
    }

    const candidate = result?.candidates?.[0];
    const answer = candidate?.content?.parts?.filter(part => !part.thought)
        .map(part => part.text).join('').trim();
    if (!answer) {
        const reason = candidate?.finishReason || result?.promptFeedback?.blockReason || 'no text returned';
        throw new Error(`HTTP ${response.status} but no answer (${reason}).`);
    }

    return { modelVersion: result.modelVersion, answer };
}

async function main() {
    const project = process.env.Project_ID?.trim();
    if (!project) {
        throw new Error('Set Project_ID in the environment or backend/.env.');
    }

    const started = performance.now();
    const { modelVersion, answer } = await (useAdc ? testWithAdc(project) : testWithApiKey(project));
    console.log(`${modelVersion || model} answered in ${Math.round(performance.now() - started)} ms: ${answer}`);
}

main().catch(error => {
    const message = apiKey ? error.message.replaceAll(apiKey, '[redacted]') : error.message;
    console.error(`${model} test failed: ${message}`);
    process.exitCode = 1;
});
