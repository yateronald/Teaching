// Ear test of the Google voices for the exams: accent, age, how lively they sound.
import { ai, ask, say, spent, wav } from './speech.mjs';
const TEXT = 'Bonjour, je vous appelle au sujet de l’appartement. Est-ce que vous seriez libre jeudi, vers dix-huit heures ? J’aimerais bien le revoir, parce que la cuisine m’a paru un peu petite.';
const voices = process.argv.slice(2);
await Promise.all([0, 1, 2].map(async w => {
  for (let i = w; i < voices.length; i += 3) {
    const v = voices[i];
    try {
      const { samples, noise } = await say(TEXT, v);
      const r = await ask(() => ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/wav', data: wav(samples).toString('base64') } }, { text: 'Judge this voice for the recording of an official French listening exam (TCF, DELF). Answer on ONE line in this form: accent=<0-10, 10 = born and raised in France, no trace of another accent> | natural=<0-10, as a person really speaking, not reading> | sex=<woman/man> | age=<about how old it sounds> | tone=<three words> | flaw=<any wrong sound, or none>' }] }],
        config: { temperature: 0, thinkingConfig: { thinkingBudget: 256 } },
      }));
      console.log(`${v.padEnd(14)} ${(samples.length / 24000).toFixed(1)}s ${noise ? '' : '(no end noise found) '}${r.text.trim().replace(/\n+/g, ' ')}`);
    } catch (e) { console.log(v, '✗', String(e.message).slice(0, 120)); }
  }
}));
console.log(spent);
