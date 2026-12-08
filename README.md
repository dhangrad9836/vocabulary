# Advanced Word Power · Vocabulary Trainer

A static study app for 100 advanced words arranged as 10 chapters of 10. It is built for
**using** the words, not just recognising them: spaced review, mixed-format quizzes, and a
speaking drill where you answer a prompt out loud for sixty seconds.

No build step, no dependencies, no tracking. Progress is stored in `localStorage` on the
device you study on.

## Run it locally

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8080 --bind 127.0.0.1
# then visit http://127.0.0.1:8080
```

## Publish to GitHub Pages

1. Create a repository and push these files to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Add vocabulary trainer"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The included workflow (`.github/workflows/pages.yml`) publishes the site on every push
   to `main`. The URL appears in the Actions run and in the Pages settings
   (`https://<you>.github.io/<repo>/`).

Prefer no Actions? Choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
The `.nojekyll` file is already there so no files are skipped.

## What is in the app

| Tab | What it does |
| --- | --- |
| **Today** | Due count, streak, solid-recall count, quiz average, chapter progress and chapter shortcuts. |
| **Learn** | Flashcards with pronunciation, definition, synonyms and an example. Grade *Again / Good / Easy*; the next review date is scheduled from your answer. Keys: `space` to flip, `1` `2` `3` to grade. |
| **Quiz** | Ten mixed questions: definition → word, word → definition, and fill-in-the-blank sentences. Missed words are re-queued and can be practised immediately. Keys: `1`–`4` to answer, `Enter` for next. |
| **Speak** | Six words per drill. Two prompts each, a 60-second timer, optional record-and-playback (stays on the device), and a self-rating. Unschedule nothing — spoken words are tracked separately. |
| **Word list** | All 100 words, searchable and filterable by chapter, colour-coded by study status. |

### How the review scheduling works

Each word keeps a review interval. *Again* sends it back in 10 minutes, *Good* multiplies
the interval (1 day → 3 days → ~6 days → …), *Easy* multiplies it faster. A word counts as
**solid recall** once its interval passes 21 days. Correct quiz answers count as a *Good*
review and wrong ones as *Again*, so quizzing feeds the same schedule.

## Editing the word list

Everything lives in `assets/words.js`. Each chapter is an entry with 10 tuples:

```js
["cogent", "adj.", "KOH-juhnt", "clear, logical, and convincing",
 "persuasive · compelling · lucid", "Her cogent argument won over even the skeptics."]
```

The field order is **word, part of speech, pronunciation, definition, synonyms (`·`
separated), example sentence**. Add, remove or replace words and chapters freely — the
quiz, speaking drill, progress and word list all read from this file. If you swap in the
exact words from your copy of the book, keep one example sentence per word and make sure the
example contains the word itself; that is what the fill-in-the-blank questions use.

The list shipped here is my own curated selection of 100 advanced words grouped into ten
themes, not a reproduction of the book's pages, so you can use it immediately and align it
with your book's chapters as you go.

## Files

```
index.html                  single page shell
assets/styles.css           all styling
assets/words.js             the 100-word dataset
assets/app.js               routing, scheduling, quiz, speaking drill
.github/workflows/pages.yml GitHub Pages deployment
.nojekyll                   keeps GitHub Pages from running Jekyll
```
