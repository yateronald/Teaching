# Writing an exam series: the guide

For the people and helpers who write the exam series of Practice. One series = one file, `frontend/exams/<id>.json`.
Check it with `node scripts/exams/check.mjs <id>` (in `frontend/`): it must end with **0 problem**.

The formats below were read in the official papers and manuals on 2026-12-25 (DELF manuals of July 2026, TCF manual of
November 2026, TEF sample papers). We copy the **format only**. Every text, recording and question is new and ours.

## 1. Rules that never bend

1. **One right answer, provable.** The words that prove it are in the document. Each wrong answer is proved wrong by the
   document, or clearly not said in it. If a good teacher could defend a second answer, rewrite.
2. **Tempting wrong answers.** Each one uses something from the document: a word heard, another person, another day, an
   idea that is true in life but not said. Never absurd, never a joke, never "all of these".
3. **Same shape.** The choices of a question have the same grammar and nearly the same length. The right one must not be
   the longest more often than the others.
4. **No answer by a word match.** From B1, the right answer says it in other words than the document. The words copied
   from the document go in wrong answers.
5. **French that a native writes.** Natural, current, correct typography: ’ and not ', « … », a space before ? ! : ;
   Read it aloud: people hesitate a little and answer each other, they do not recite.
6. **Realistic facts.** Plausible prices, times, addresses, distances. People and places vary: Montréal, Québec, Lyon,
   Lille, Marseille, Bruxelles, Liège, Genève, Dakar, Abidjan, Tunis, Fort-de-France… First names of every origin and age,
   jobs not tied to one sex. Never a real person (nor first name + surname that recall one), a real private company or a real newspaper: invent the names.
   Never an invented "source" that looks real: write « Magazine Horizons », « Site de la ville ».
7. **Nothing that will be false next year** (no "current" president, price or law given as a fact). No politics, religion,
   violence, alcohol as a main theme, no cliché about a country.
8. **Varied themes.** Inside a series, two questions never use the same situation. Housing, work, health, transport,
   studies, environment, culture, science, food, sport, administration, technology, family, town life…
9. **Never copy or adapt an official or commercial paper**, not even one sentence.
10. **`why` teaches.** One or two short sentences, in English and in French: the words that prove the right answer, and why
    the most tempting wrong answer is wrong. Quote the French words in « » in both languages. Never "option A/B/C/D" or
    "the first answer": the order changes on screen.
   In English sentences, no space before : ; ? ! (even after a French quotation: « … »: so).

## 2. Levels

| | Sentences | Document heard | Document read | What the questions ask |
|---|---|---|---|---|
| A1 | 4 to 9 words, present, very common words | 8–25 words | 15–45 words | who, where, when, how much |
| A2 | up to 13 words, passé composé, futur proche, simple links | 25–55 words | 40–110 words | a detail, the reason of a message |
| B1 | imparfait, conditional, relative clauses, opinion words | 65–105 words | 90–200 words | main idea, a cause, a reaction |
| B2 | nuance, concession, passive, abstract nouns | 95–140 words | 140–260 words | purpose, point of view, what is implied |
| C1 | dense argument, irony possible, precise vocabulary | 125–175 words | 180–320 words | the author's attitude, an implied criticism, the logic |
| C2 | essay or literary style, rare turns of phrase | 150–210 words | 200–340 words | the finest nuance, what is conceded, a tone |

A question belongs to the level of its document. A C1 question on a simple text is not C1.

## 3. The formats

**Listening, TCF Canada** (`listening-tcf-canada-N`), 39 questions, 35 min, each recording played once, 4 choices, from
easy to hard. Our order: 4 × A1, 6 × A2, 9 × B1, 10 × B2, 6 × C1, 4 × C2 = 39.
- Q1–4 (A1): a picture and four statements **heard** (`heard: true`, `doc.picture`). The learner picks the statement that
  fits the picture. No other recording: `lines` is empty.
- Q5–10 (A2): one line or a very short exchange, then four replies or answers **heard** (`heard: true`).
- Q11–39: a document heard, then the question heard, four choices **read**. Dialogues, voicemails, announcements, radio
  news, interviews, reports, talks, debates. One question per document.

**Listening, TCF tout public and TCF Québec** (`listening-tcf-N`), 29 questions, 27 min (25 at the exam). As the TCF Canada, shorter: 4 × A1, 5 × A2, 6 × B1,
6 × B2, 5 × C1, 3 × C2. Q1–4: picture. Q5–9: exchange, then four replies heard. Q10–29: a document and its question.

**Listening, TCF IRN** (`listening-tcf-irn-N`), 25 questions, 20 min, up to B2: 6 × A1, 8 × A2, 7 × B1, 4 × B2. Q1–4 (A1): picture.
Q5–6 (A1) and Q7–10 (A2): a line, then four replies heard. Q11–14 (A2), then B1 and B2: a document and its question. Life in France: town hall,
school, work, doctor, housing, transport, associations.

**Listening, TEF Canada** (`listening-tef-canada-N`), 40 questions, 40 min, each recording played once, 4 choices. Nine parts:
| Part | Questions | What | Words of each | before / after | Level |
|---|---|---|---|---|---|
| Conversations | 1–4 | four conversations between two people, one panel of six drawings A to F: which drawing? | 35–70 | 5 / 10 (20 before the first, to look at the drawings) | A2 |
| Annonces publiques | 5–9 | five announcements (shop, station, museum, town, pool…) | 35–80 | 6 / 10 | A2–B1 |
| Messages sur répondeur | 10–14 | five voicemails | 40–90 | 6 / 10 | A2–B1 |
| Micro-trottoir 1 | 15–17 | three people answer the same question « Pour ou contre… ? » | 40–85 | 5 / 12 | B1 |
| Micro-trottoir 2 | 18–20 | three people, another question | 40–85 | 5 / 12 | B1–B2 |
| Chroniques | 21–22 | two radio chronicles, one question each | 100–170 | 8 / 12 | B2 |
| Interviews | 23–28 | three radio interviews, two questions each | 220–320 | 15 / 22 | B2–C1 |
| Reportage | 29–30 | one radio report, two questions | 160–240 | 10 / 15 | B2–C1 |
| Documents divers | 31–40 | ten documents: news item, talk, debate, opinion, book review, advice… one question each | 90–170 | 6 / 11 | B2–C1 |
- Part titles, in this order: « Conversations », « Annonces publiques », « Messages sur répondeur », « Micro-trottoir : <the subject> » (twice),
  « Chroniques », « Interviews », « Reportage », « Documents divers » (English: Conversations, Public announcements, Voicemail messages, Street
  interviews: …, Radio chronicles, Interviews, Report, Various recordings).
- Drawings: the first item has `doc.picture` = the panel (see 5), the three others `"picture": "="`. `q`: « À quel dessin correspond cette
  conversation ? », `"fixed": true`, `options` « Dessin A » to « Dessin F », `answer` = index. The four right drawings are all different, not in
  the order A, B, C, D; two drawings are never used. The six drawings look alike (same family of place), only the details heard decide.
- Micro-trottoir: `"fixed": true`, the four choices in this order: « est totalement pour. », « est pour à certaines conditions. », « est totalement
  contre. », « ne se prononce pas. »; `q`: « La personne interrogée… ». The answers vary from one person to the next. The question asked in the
  street is in `say`.
- Other questions: often the beginning of a sentence to finish (« Ce message est diffusé pour… », « Selon l’invitée, … »).

**Listening, DELF A1** (`listening-delf-a1-N`), played twice, 3 choices, 25 points, all A1. Four parts:
1. A voicemail from a friend or a service, 4 questions, 4 points (4 × 1). 35–70 words. before 30, after 30.
2. An announcement in a public place, 4 questions, 5 points (1, 1, 1, 2). 30–70 words. before 30, after 30.
3. A message at work with instructions, 4 questions, 6 points (1, 1, 2, 2). 45–85 words. before 30, after 30.
4. Five little dialogues and six drawings, 10 points (5 × 2). `layout: "match"`, `doc.dialogues` (five lists of lines, 110–200 words in all),
   `doc.picture` = the panel of six drawings, `choices`: « Image A » to « Image F ». before 30, after 30. One drawing is never used.

**Listening, DELF A2** (`listening-delf-a2-N`), played twice, 3 choices, 25 points, all A2. Four parts:
1. Six announcements in public places, one question each, 6 points. 18–55 words. before 15, after 10.
2. Three radio extracts, two questions each, 6 points. 40–90 words. before 15, after 10.
3. A voicemail (at work, for a shop, for an association), 6 questions, 6 points. 80–135 words. before 30, after 30.
4. Four dialogues and six situations, 7 points (2, 2, 1.5, 1.5). `layout: "match"`, `doc.dialogues` (130–240 words in all), `choices`: six
   situations that begin with a verb (« Remercier quelqu’un », « Refuser une invitation »…). before 30, after 30. Two situations are never used.

**Listening, DELF B2** (`listening-delf-b2-N`), 3 choices, 25 points, all B2. Three parts:
1. and 2. A radio programme each (interview, debate, report with several people), 430–570 words, 7 questions, 9 points (1 or 1.5, one of 2),
   plays 2, before 60, after 60.
3. Three short radio extracts on different subjects, 130–210 words, two questions each, 7 points (1, 1, 1, 1, 1.5, 1.5), plays 1, before 15, after 20.

**Listening, DALF C1** (`listening-dalf-c1-N`), 3 choices, 25 points, all C1. Two parts:
1. A long interview or round table on an idea (850–1,080 words, about 6 min), 10 questions, 18 points (1.5 or 2), plays 2, before 180, `"gap": 180`, after 300.
2. Two short radio extracts (200–300 words), 3 then 4 questions, 7 points (7 × 1), plays 1, before 50, after 50.

**Listening, DALF C2** (`listening-dalf-c2-N`), 4 choices, 25 points: one round table or interview with two or three guests (1,850–2,400 words, about
14 min), 12 questions (11 × 2 points and one of 3), plays 2, before 180, `"gap": 120`, after 300. `say` tells that at the exam one then gives a spoken
summary, and that here one answers questions.

**Listening, DELF B1** (`listening-delf-b1-N`), 20 min of recording and answers (25 min on the day, with the instructions), played twice, 3 choices, 25 points. Three exercises:
a conversation (300–350 words, 6 questions, 7 points), a radio programme (330–380 words, 7 questions, 9 points), a radio
programme on another subject (290–340 words, 7 questions, 9 points). Points: 1 or 1.5 each. One minute to read the
questions, 10 s between the two listenings, 30 s at the end. The questions follow the order of the recording.

**Reading, TEF Canada** (`reading-tef-canada-N`), 40 questions, 60 min, 4 choices. Five parts:
1. Q1–7: seven everyday documents (sign, leaflet, card, notice, invitation, survey…), one question each. A2 to B1.
2. Q8–17: six sentences with a missing word, then two short texts with two gaps each `____ (1)`, `____ (2)`. B1 to B2.
3. Q18–22: four sets of four short texts (which one fits?), then one set of four graphs (which one fits the sentence?). B1–B2.
4. Q23–32: five administrative or professional documents, two questions each. B1 to C1.
5. Q33–40: four press articles (220–330 words), two questions each. B2 to C1.

**Reading, TCF Canada** (`reading-tcf-canada-N`), 39 questions, 60 min, 4 choices, from easy to hard: 4 × A1, 6 × A2, 9 × B1, 10 × B2, 6 × C1,
4 × C2. One document, one question, never two questions on a document. A1: sign, note, timetable, label, form. A2: message, small ad, leaflet, rules,
menu, programme. B1: letter, email at work, news in brief, review, practical article. B2: press article, column, administrative letter, report,
interview. C1: opinion piece, specialised article, essay extract, editorial. C2: literary prose or a dense essay **written by you**, irony, nuance.
Every document has its look (`look`, `title`, `meta`, `source`); at least two tables (`timetable`, prices). Question often « Ce document… », « L’auteur… »,
« Que reproche… ? ».

**Reading, TCF tout public and TCF Québec** (`reading-tcf-N`), 29 questions, 45 min: 4 × A1, 5 × A2, 6 × B1, 6 × B2, 5 × C1, 3 × C2. The same way.

**Reading, TCF IRN** (`reading-tcf-irn-N`), 25 questions, 35 min: 6 × A1, 8 × A2, 7 × B1, 4 × B2. The same way; papers of everyday life in France.

For the three TCF: parts = groups of questions, titled « Questions 1 à 4 »… (one part per level).

**Reading, DELF A1** (`reading-delf-a1-N`), 30 min, 3 choices, 25 points, all A1. Four parts of 5 questions:
1. A message from a friend or a neighbour, 30–80 words, 6 points (1, 1, 1, 1.5, 1.5).
2. A sign or a leaflet with directions and practical information, 35–100 words, 6 points. One question on the way to go.
3. A board of five or six small ads (`set`), or a timetable, 60–160 words, 6 points.
4. A short simple article, 65–130 words, 7 points (1, 1, 1.5, 1.5, 2).

**Reading, DELF B1** (`reading-delf-b1-N`), 45 min, 3 choices, 25 points, all B1. Three parts:
1. A situation with four criteria (in `say`), and four places, offers or courses to compare: four items of 55–105 words, each with four questions
   « <criterion> » `"options": ["Oui", "Non"], "fixed": true`, 0.5 point each (16 questions, 8 points). Each text speaks of the four criteria,
   in its own words. Only one of the four offers meets them all.
2. An informative article, 260–380 words, 7 questions, 8 points, two or three of them Vrai / Faux (`fixed`).
3. An article with points of view, 320–450 words, 7 questions, 9 points, two or three Vrai / Faux.

**Reading, DELF B2** (`reading-delf-b2-N`), 60 min, 3 choices, 25 points, all B2. Three parts:
1. and 2. A press article each (informative, then argued), 420–600 words, with quoted people, 7 questions, 9 points (0.5 to 2).
3. A forum: three people give their view on one subject (`set` of three texts of 90–140 words, titles = first names), six statements:
   « Qui pense que… ? » or a sentence, `options` = the three names in order, `"fixed": true`, 7 points (1, 1, 1, 1, 1.5, 1.5).

**Reading, DALF C1** (`reading-dalf-c1-N`), 50 min, 3 choices, 25 points: one text of ideas (essay or long press article, 1,100–1,600 words, with
headings or clear sections), 12 questions, 1.5 to 3 points each, two to four of them Vrai / Faux with a statement that rewords the text.

**Reading, DELF A2** (`reading-delf-a2-N`), 30 min, 3 choices, 25 points. Four exercises:
1. Six short ads to match with eight people (6 points: 6 × 1). `layout: "match"`.
2. A message or letter, 6 questions, 6 points.
3. Two or three documents at work or in a building (rules, note, instructions), 6 questions, 6 points.
4. A short press article (130–170 words), 5 questions, 7 points (1.5 / 1.5 / 1.5 / 1.5 / 1), one of them Vrai / Faux.

**Grammar and vocabulary, TCF** (`grammar-tcf-N`, `vocabulary-tcf-N`), 18 questions, 15 min, 4 choices, from A1 to C2
(3 per level, in order). Tasks: `error` (find the part with the mistake), `same` (the same meaning), `situation` (the right
wording for a situation), `gap`. Grammar: at least 5 `error`, 4 `same`, 4 `situation`. Vocabulary: words **and register**
(formal, everyday, familiar), at least 4 `error` (a wrong word or a wrong register), 5 `same`, 4 `situation`.

**Grammar, TEF** (`grammar-tef-N`) and **vocabulary, TEF** (`vocabulary-tef-N`): half of the TEF « Lexique et structure » each, 20 questions, 15 min,
4 choices, A2 to C1. Two parts:
1. Fourteen sentences with a missing word or group of words (`gap`), one item each, from A2 to C1.
2. Three short texts with two gaps each (`doc` text of 45–95 words with `____ (1)` and `____ (2)`, `q`: « (1) », « (2) », and a `point` for each).
   Grammar: words that link the ideas (connectors, pronouns, comparisons, tenses). Vocabulary: the word that fits the text.
- Grammar: agreement, tenses, moods, pronouns, prepositions, connectors. Vocabulary: collocations, near synonyms, look-alike words, fixed phrases,
  words of work and administration. The four choices are of the same nature.

**The full « Lexique et structure » of the TEF** (`vocabulary-tef-full-N`, exam `tef-full`), 40 questions, 30 min, four parts: 14 vocabulary sentences, 3 texts
with 2 vocabulary gaps, 14 grammar sentences, 3 texts with 2 linking gaps.

**Grammar and vocabulary, one level** (`grammar-c1-N`, `vocabulary-b2-N`…), 20 questions, 15 min, all of that level,
five of each task, twenty different points.

**Dictation** (`dictation-brevet-N`, `dictation-a2-N`…): one text by us, a complete little story or description.
- brevet type: 105–125 words, about 600 characters, B1–B2, literary but clear. 20 min.
- by level: A1 25–35 words, A2 50–70, B1 80–100, B2 100–120, C1 120–145, C2 130–155. 8 min (A1) to 20 min (C2).
Mark with `|` where the reader stops: groups of 3 to 8 words, a stop at every comma and full stop.
A quotation may end with its own stop (« … un rez-de-chaussée ! »): the reader says « point d’exclamation, fermez les guillemets ».
Give 6 to 10 `traps`: the words that hide a rule (agreement, homophone, silent letter), each explained.

## 4. The file

Write the **right answer first**; the site mixes the choices. Use `"fixed": true` and `"answer": <index>` only when the order
has a meaning (Vrai / Faux, Offre 1 to 4, times or prices in order).

```json
{
  "id": "listening-tcf-canada-1", "skill": "listening", "exam": "tcf-canada", "n": 1,
  "seconds": 2100,
  "theme": { "en": "One short line on what it covers", "fr": "…" },
  "cover": "prompt of the cover picture, see 5",
  "parts": [
    { "title": { "en": "Questions 1 to 4", "fr": "Questions 1 à 4" },
      "say": "the instruction in French, as in an exam (shown, and read aloud in a listening test)",
      "points": 7,
      "items": [ { } ] } ]
}
```
`level` is added at the top (`"level": "B1"`) for a DELF, a dictation and the "one level" series. `points` only for the DELF.

**An item** = one document and its questions:
```json
{ "level": "B1", "topic": "housing", "plays": 1, "before": 3, "after": 7,
  "doc": { },
  "qs": [ { "q": "Pourquoi l’homme appelle-t-il ?",
            "options": ["right", "wrong", "wrong", "wrong"],
            "points": 1.5,
            "why": { "en": "…", "fr": "…" } } ] }
```
`before` / `after` (listening only): seconds of silence to read and to answer. TCF: before 3; after 6 (A1, A2), 7 (B1), 8 (B2, C1), 10 (C2): 35 minutes in all.
DELF B1: before 60, after 60, plays 2 (30 s between the two). Other exams: see 3. `gap`: seconds between the two listenings, only where 3 gives it.

**Documents heard**
```json
{ "kind": "audio", "effect": "none", "scene": { "en": "At the station", "fr": "À la gare" },
  "lines": [ { "v": "f1", "t": "Pardon, le train de 8 h 12 est déjà parti ?" }, { "v": "m2", "t": "…" } ] }
```
- `v`: f1 woman, f2 young woman, f3 older woman, f4 woman journalist, m1 man, m2 young man, m3 older man, m4 man journalist.
  A different voice for each person of a document; use all eight across a series.
- `effect`: `none`, `phone` (voicemail, call), `station` (loudspeaker), `radio` (programme, report).
- `t` is what the voice reads: write numbers and abbreviations as you want them read (« huit heures douze », « monsieur »).
  No stage directions, no « euh » more than twice in a series.
- `scene` is only shown with the correction.
- Several little dialogues in one recording (DELF A1 and A2, part 4): `"dialogues": [ [ {"v":"f1","t":"…"}, {"v":"m1","t":"…"} ], [ … ] ]` in place of
  `lines`. « Dialogue 1 » and the pauses are added by the site; do not write them. The item: `"layout": "match"`, `"choices": [six]`, and one `qs` per
  dialogue: `{ "answer": <index in choices>, "points": 2, "why": {…} }`.
- Picture question: add `"picture": "English description of one clear scene, no text in it"` and leave `lines` empty.

**Documents read**
```json
{ "kind": "text", "look": "email", "title": "", "meta": ["De : Service client", "Objet : Votre commande"],
  "text": "Paragraphs separated by a blank line (\n\n). A list: lines that begin with •", "source": "Site de la ville" }
{ "kind": "table", "look": "timetable", "title": "", "head": ["", "Lundi"], "rows": [["Piscine", "9 h – 12 h"]], "note": "" }
{ "kind": "set", "docs": [ { "title": "Offre 1", "text": "…" }, { "title": "Offre 2", "text": "…" } ] }
{ "kind": "set", "docs": [ { "title": "Graphique 1", "chart": { "type": "line", "unit": "%", "labels": ["2019", "2020"], "values": [12, 15] } } ] }
```
`look`: email, sms, letter, notice, ad, leaflet, ticket, menu, form, article, post, review, instructions, plain.
Chart `type`: `line` or `bars`.

**Matching** (DELF A2, exercise 1): `"layout": "match"`, `doc` is a `set` of 6, `"choices"` = the eight people, and six `qs`
`{ "answer": <index in choices>, "points": 1, "why": {…} }` in the order of the documents.

**Grammar and vocabulary**: items without `doc`, one question each:
```json
{ "level": "A2", "qs": [ { "task": "same", "fr": "Il est parti **sans tarder**.", "options": ["right","…","…","…"],
  "point": { "en": "…", "fr": "…" }, "why": { } } ] }
```
- `gap`: one `___` in `fr`. `same`: the words to replace in `**bold**`. `situation`: `fr` describes the situation in one sentence.
- `error`: `fr` holds exactly four parts `[[…]]`, `answer` = index (0 to 3) of the part with the mistake, `fix` = the
  corrected words; no `options`. Spread the mistake evenly over the four places. The other three parts must be flawless.

**Dictation**: no `parts`:
```json
{ "title": "Le premier matin", "text": "Le matin du départ, | Samir descendit | sans bruit.",
  "given": ["Samir"], "traps": [ { "word": "descendit", "why": { "en": "…", "fr": "…" } } ] }
```
`given`: the proper nouns shown to the learner, as on the board.

## 5. Pictures

`cover`: English prompt. Style of the site: 3D matte geometric blocks and objects, navy, cobalt, coral, saffron and cream,
with one short headline of 1 to 3 French words in bold cream letters. Ask for the headline at the top or on the
right, never in the lower left corner: the level label sits there. No « » around it in the prompt. Name the objects and the exact headline. No people, no
logo, no exam name, no other text.

Scenes (`doc.picture`, A1 questions): « Realistic warm illustration of … », one clear scene, people of all origins and ages, dressed for everyday life,
no text in it. Say what the four statements speak of: number of people, place, object, gesture, weather.

Panel of six drawings (TEF Q1–4, DELF A1 part 4): « A panel of six separate drawings in two rows of three, with thin white space between them, each with
its letter in a small white circle in its top left corner: A, B, C on the top row, D, E, F on the bottom row. Same warm realistic illustration style.
A: … B: … C: … D: … E: … F: … No other text. »

## 6. A long paper, piece by piece

Write `frontend/.cache/exam-drafts/<id>/0.json` (the head: everything but `parts`), then `1.json`, `2.json`… each a list of parts (8 to 12 questions a
file; a part that goes on in the next file keeps its title). `node scripts/exams/join.mjs <id>` makes `frontend/exams/<id>.json`. Then check it.
