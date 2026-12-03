# Somo

A literacy and numeracy website for young children in Kenya (about ages 5 to 9), built by our XPRIZE team.
Its learning model is **Internalize → Interpret → Impart**: children take in a new idea, make sense of it through play, then teach it to someone else.

**Live site:** https://zanetitusgallagher-jesus.github.io/Xprize-Kenya/somo2/ (GitHub Pages, from the `main` branch, root folder).

> **If you are an AI assistant editing this repo, read this whole file first.** It tells you what each file is, how the AI key works, and the rules to keep.

---

## What is where

| Path | What it is | Who made it |
|---|---|---|
| `somo2/index.html` | **Somo main page: the child's app (the learning path).** It looks like the original Somo, plus a row of feature buttons. Four stage tutors with Swahili names, numbers and reading paths, 20 games, lessons, treasure chests, certificates, rhymes, stories, tracing, grown-up mode and AI tutor chat. Also: "My teacher" (class chat and one-on-one chat with voice notes, challenges, leaderboard), welcome video, the student account, safari or village music, subtitles, a safari roadmap background, and at-home activities. | Zane's Somo, extended with the team's ideas |
| `somo2/sw.js`, `somo2/manifest.webmanifest`, `somo2/icon-*.png` | **Offline install.** The service worker caches somo2/, letters/, trail/ and setup/ (network first) and the voice pack (in its own cache). Change `VERSION` in `sw.js` to make every phone refresh everything. | Added Nov 12, 2026 |
| `somo2/audio/` | Recorded Kenyan-English voice clips (`en.json` Opus for most browsers, `en-mp3.json` for iPhone/iPad). Since Dec 3, 2026 the app loads them in 64 small pieces (`ogg/00–63.json`, `mp3/00–63.json`, list in `index.json`), only the piece a line needs, and falls back to the full pack. Remake the pieces with `python3 tools/split-audio.py` after changing a pack. | Generated |
| `somo2/parent/index.html` | **Family view** (Dec 3, 2026): each child's progress and learning gaps in pictures: a progress ring, week numbers, the path map by stage, gaps with things to try at home (English and Kiswahili), mistakes that come back, strengths by area, minutes and answers for 14 days, growth over time, every skill, learning gain, the progress story and certificates. It shows every child saved on this phone; another phone adds a child with the child's private **family link** ("Copy family link", read-only, from the `family` action of `somo-progress`). Opened from the Grown-ups corner. | Added Dec 3, 2026 |
| `somo2/trail/index.html` | **Turi's trail** (the team's Somo page): Turi the lion, the treasure trail, a certificate after every lesson, guestbook, polls and a grown-ups' tracker (no eggs since Nov 12, 2026). The button was taken off the home screen on Dec 3, 2026 (it gave a 404 for some); the page itself is kept. | Team (partner file) |
| `somo2/letters/index.html` | **Jambo Letters.** Letter tracing, capital and small letters, phonics, books, rhymes, a quiz and games for 5-year-olds. | Team (partner file), plus links at the top |
| `somo2/setup/index.html` | **AI key setup** for grown-ups (see below). | Added Nov 6, 2026 |
| `somo3/index.html` | **Somo 3, the admin view.** Log in with the admin key. Add teachers (people with a PIN, or AI teachers with a skill file), put each student with a teacher (by hand or "Assign by age"), see every student's info and progress, see exactly what any child sees and what any teacher sees, make restore codes, delete accounts, and hide guestbook notes. | Added Nov 12, 2026 |
| `somo4/index.html` | **Somo 4, the teacher view.** A teacher picks their name and types their PIN. They see their students' progress, exactly what each child sees, each child's progress report (AI story, gap chart, plan), a class chat and one-on-one chats (text and voice notes), challenges and the leaderboard. | Added Nov 12, 2026 |
| `somo4/teachers/` | **AI teacher skill files** (`*.md`) and their list (`index.json`). Copy `TEMPLATE.md` to make a new AI teacher. | Added Nov 12, 2026 |
| `somo2/games/` | **The games library's plug-in games** ("Michezo"): 13 Somo games, each in its own folder (`index.html`, `game.json`, `thumb.svg`), the registry `index.json`, the Games SDK `somo-sdk.js`, a `_template/` to copy, and data the tools read (`skills.json`, `graph-data.js`, `mastery.js`, `builtin.json`). See `GAMES.md`. | Added Nov 19 to 20, 2026 |
| `games-src/` | **Source of Somo's own games**: the shared kit, the pictures and one file per game. Build with `node tools/build-games.mjs`. | Added Nov 20, 2026 |
| `tools/` | `check-game.mjs` (checks a game package), `build-games.mjs` (builds the games), `gen-curriculum.mjs` (writes CURRICULUM.md), `simulate.mjs` (simulated learners, writes SIMULATION.md). Run with Node 18 or newer. | Added Nov 20, 2026 |
| `GAMES.md`, `CURRICULUM.md`, `SIMULATION.md` | How to make a game; the skill map (generated from the code); the simulated-learner report (models, not children). | Added Nov 20, 2026 |
| `somo2/learn/index.html` | An old address that now sends visitors to `somo2/`. | |
| `index.html`, `index (4).html` | The original team files at the repo root. Left as they were. | Team |
| `SOMO-GUIDE.md` | **What Somo is and everything it does**, in plain words, for the team, teachers, partners and judges. | |
| `AI-LOG.md` | **Log of every AI-assisted change.** Add an entry each time you change something. | Everyone |

Every page is a **single self-contained HTML file**: no npm, no framework. (The plug-in games are built from `games-src/` with one Node script, but each built game is still one self-contained file.) Open it in a browser, or serve the folder with `python3 -m http.server` and visit `http://localhost:8000/somo2/`.

---

## Somo as an app

- **Mac:** download [`apps/Somo-for-Mac.zip`](https://zanetitusgallagher-jesus.github.io/Xprize-Kenya/apps/Somo-for-Mac.zip), unzip it, and drag **Somo** (the mango icon) into Applications. The first time, right-click it and choose "Open" (or System Settings → Privacy & Security → "Open Anyway"), because it is not from the App Store. It opens Somo in its own window (Chrome, Edge or Brave app mode when one is installed, which also works offline; Safari otherwise). The app's files are in `apps/mac/Somo.app` (a small launcher, `Contents/MacOS/Somo`); after changing them, zip `Somo.app` and `HOW-TO-INSTALL.txt` again into `apps/Somo-for-Mac.zip`.
- **Any computer with Chrome or Edge:** open Somo, then the install icon in the address bar (or menu → "Install Somo"). It becomes a real app in Applications or the Start menu, works offline and updates itself.
- **Phones and tablets:** open Somo, then "Add to Home Screen" (Android: browser menu; iPhone: the Share button). The home screen also shows a reminder for grown-ups.

## How the AI works (and the API key)

The AI never decides whether a child's answer is right. The app's own code does that; the AI only coaches, hints and writes short notes.

The pages try these routes **in this order**:

1. **A key saved on this device.** A grown-up opens `somo2/setup/`, pastes a Claude API key and taps "Save and test". The key is stored in that browser only (localStorage, name `kenyai-key`) and stays until someone taps "Forget". Every Somo page on that device uses it. A one-time setup link also works: `…/somo2/setup/#key=sk-ant-…`.
2. **The Somo relay.** A Supabase Edge Function (`somo-kidi`, project "AI Tutor") holds a Claude key as a server secret and uses **Claude Haiku 5.5** (`claude-haiku-5-5`, the low-cost model; changed from Opus on Nov 19, 2026), so the tutors work for everyone with no key on the device. It only accepts requests from this site and from `rgallaghertt.github.io`, only tutor-style prompts, with rate and daily limits. The learning path (`somo2/`) uses it; Turi's trail does not yet.
3. **Inside Claude.** When a page is opened as a Claude artifact, it uses the viewer's Claude account.
4. **No AI.** Every feature has a written fallback (pre-written hints, a template caregiver note), so the site never breaks.

### Rules for the key (important)

- **Never put an API key in any file in this repo**: not in HTML, JavaScript, README, AI-LOG or a commit message. The repo is public, so anyone can read it. GitHub also scans public code for Claude keys and reports them to Anthropic, which **switches the key off within minutes**. To keep a key working, keep it out of the repo.
- To add a key, use `somo2/setup/` on each device, or ask the relay's owner to update the relay's server secret.
- Set a monthly spending limit on the key in the Anthropic Console.

---

## The learning path in more detail (`somo2/`)

- **First launch (Dec 3, 2026):** no placement quiz any more. A picture-only start (a hand shows: tap the egg, drag the mango into the basket; no words), then the welcome video, then the path opens at the first step. The path still fits the child from lesson 1 (below). A grown-up can still run the old placement check from the Grown-ups corner.
- **One path first:** stories open after 2 steps, games after 5, the closet after 7 and dress-up themes after 9. Everything else (certificates, music, look and more) sits in a **More** menu, so the home screen stays simple.
- **15 minutes a day** (Dec 3, 2026): the whole app, games included. At 13 minutes the friend gives an **off-screen mission** (count stones, find a sound at home), spoken in English and Kiswahili; at 15 minutes a calm "rest" screen. Never in the middle of a lesson. The next day the friend asks "Did you do your mission?" and gives a mission badge. Grown-ups can set 10, 15, 20 or 30 minutes, or give 5 more minutes today.
- **The path adjusts to the child** (Nov 20, 2026):
  - **Show me first:** before a new unit, 5 quick questions with no hints. 5 of 5 right skips the lesson and games ("You already know it!"); 4 of 5 skips only the lesson ("You know most of it!"); two misses end the check early and the unit starts as usual.
  - **More help when it is hard:** when 3 of the last 5 answers in a skill were missed or needed help, the unit grows: practice with the stage friend (the tutor), another game (a games-library game when there is one), and later the lesson again. The next unit waits for these, unless the skill earns a star.
  - **Fast lane:** a game round with 90% or more right the first time, on a skill the child can already do alone, skips the other games in that unit.
  - **More of what is needed:** from the home screen, Continue goes to numbers or reading, whichever needs more time (two turns for every one of the other).
  - **My plan:** a short note on the home screen says what changed and why.
- **Four stages, each with its own AI tutor**:

  | Stage | Tutor | Skills |
  |---|---|---|
  | 1 Mbegu (seed) | Kuku the hen | counting, big numbers, letter sounds, capital and small letters |
  | 2 Chipukizi (sprout) | Kobe the tortoise | quick sums, make ten, rhyming, blending |
  | 3 Mti (tree) | Kazi the twiga (giraffe) | tens and ones, equal groups, tricky words, read and find |
  | 4 Matunda (fruit) | Tembo the elephant | adding, taking away, sentences |

- **Every skill is a unit of three phases:**
  - **Internalize:** a nursery rhyme or story, then a lesson (Watch → Together → You).
  - **Interpret:** up to three games that train that skill.
  - **Impart:** the child teaches the tutor, who has made a mistake, then gets an activity to show a grown-up at home, in English and Kiswahili.
- **Surprise eggs (back on Dec 3, 2026; the one reward system):** finishing steps and skills, levelling up and the daily gift (after the first step that day) each give an egg: hen, guinea fowl, duck or ostrich. The child taps it 3 times, it cracks, and inside is a sticker, sometimes a closet outfit, coins and a true egg fact. Stickers go in **My egg basket**; coins buy outfits in the closet. Rewards still come only from learning.
- **Story words light up on the page** (no subtitle box in stories); **My turn** lets the child read the words back after the friend (echo reading); **Sing along** sings rhymes with a tune.
- **Each animal friend has its own voice** (speed and pitch). The giraffe is now **Kazi**.
- **Game time limits are a little longer** (the game clock runs at 75%).
- **Story corner:** public-domain nursery rhymes, some with tunes; Aesop fables and an East African hare tale, retold; a tracing book for all 52 letters.
- **Learning with a grown-up:** a switch on the home screen shows a tip in English or Kiswahili before each activity.
- **Grown-ups corner:** press and hold the people icon. It shows progress, mistakes, the AI status and its own key box, plus (Dec 3, 2026) the **AI progress story**, the **guestbook and poll**, **See all lessons** (a preview of every step; nothing is saved), the daily time limit, and the **learning gain** per skill (first 5 answers compared with the last 5, at least 2 days later). Children can also open **My lessons** under More to look back at earlier steps.
- **Feature buttons on the home screen** (added Nov 7, 2026):
  - **Welcome video:** plays by itself on first launch. It explains why to use Somo and how. A grown-up can turn off the autoplay.
  - **My teacher** (Nov 12, 2026): see "Teachers and the admin" below.
  - **Accounts:** the student (first name, age, boy or girl, favourite animal friend), with set-up instructions. There is no parent log-in: grown-ups use the **family view** (below).
  - **Certificates:** a certificate with the score after every lesson (print it or save it as a picture).
  - **Music:** switch between the village beat and the team's safari groove (kalimba, hand drum, drone).
  - **Subtitles:** every spoken line is also written on the screen (on by default).
  - **Theme:** the 3 Kenyan dress-up themes come first, the rest under "More themes". 9 colour themes named after Kenya (Savanna sunset, Lake Victoria, Kakamega forest, Night sky, Maasai beads, Mombasa coast, Tea hills of Kericho, Jacaranda Nairobi, and Bright and clear for high contrast). Each child's choice is saved with their progress.
  - **Dress-up themes:** 7 fun worlds (Christmas, Fairy-tale magic, Superheroes, Outer space, Dinosaurs, Under the sea, Football) and 3 Kenyan ones (Jamhuri Day, Matatu madness, Maasai Mara migration). Each changes the moving background, dresses Kuku, Kobe, Kazi and Tembo in a costume (Santa hat, tiara, hero mask and cape, space helmet, snorkel, Kenyan beads and more), and changes the greeting and praise words. All art is Somo's own: no film or comic characters. A closet hat replaces the theme hat.
  - **Turi's trail:** opens `somo2/trail/`.
  - **Michezo · Games** (the old "Free play"): the games library with the 20 built-in games and 13 plug-in games. Browse "For you", by skill or by stage; "Next for you" picks 3 games for the skills the child is on now. Games for skills that are not open yet show "Soon" and play as practice only. Each game shows levels done, never a score. Plug-in games run in a locked frame with no network; Somo keeps mastery, coins, the time cap and the attempt log.
- **Certificates (from Ekah's website):** after every lesson the child gets a certificate with their name, the lesson, the score (questions right the first time in the lesson's "You!" part), stars, the date and the animal friend's signature. It can be printed or saved as a picture. All certificates are kept under "Certificates" on the home screen, listed on the Parent page, and saved with the progress in Supabase. Turi's trail shows the same kind of certificate after each of its lessons.
- **Safari roadmap:** the path sits on a sunset savanna, with giraffes, elephants and zebras walking, birds and clouds. It stays still when the device asks for reduced motion.
- **At-home activities:** every unit ends with an optional activity away from the screen, using beans, sticks, bottle caps or cups (English and Kiswahili). A grown-up taps "We did it together!" to finish it. These activities never block the path.
- Test hooks for automated testing: `window.__arc`, `window.__jr`, `window.__rw`, `window.__b2`.

`somo2/index.html` is a **built file**. Its source lives in a separate, private repo (`rgallagherTT/Chronicle`, folder `prototypes/somo-arcade/`, built with `python3 build.py`). Small edits directly in `somo2/index.html` are fine. For big changes to the learning path, ask Zane or the repo owner, so the source and this copy don't drift apart.

---

## Teachers and the admin (Somo 3 and Somo 4, all in Supabase)

Three kinds of people use Somo: **children** (the app, `somo2/`), **teachers** (`somo4/`) and **the admin** (`somo3/`). Families see their own children in the **family view** (`somo2/parent/`, added Dec 3, 2026).

- **The admin is the only one who puts a student with a teacher.** In `somo3/` → All students, pick a teacher for each child, or tap "Assign by age": every student without a teacher goes to a teacher whose age range fits (people first, then AI teachers), the one with the fewest students. The admin also sees each student's info (first name, age, boy or girl, animal friend, when they joined), their progress, **exactly what the child sees** (the Somo app with the child's saved progress, read-only) and **exactly what any teacher sees** ("See what they see" opens `somo4/` as that teacher).
- **Teachers:** the admin adds a teacher with a name, an age range and a **PIN** (4 to 6 numbers). The teacher opens `somo4/`, picks their name and types the PIN. Five wrong PINs lock it for 15 minutes. A teacher sees only their own students: progress, gaps, repeated mistakes, "See what they see", the progress report (AI story in English and Kiswahili, gap chart, plan), a new restore code for a new phone, and delete account.
- **AI teachers:** the admin can add an AI teacher instead of a person, with a **skill file** from `somo4/teachers/` (Mwalimu Neema, Mwalimu Juma, Mwalimu Amani, or a new one made from `TEMPLATE.md`). The AI teacher answers the children by itself in the chats (Claude, through the `somo-progress` function and the project's server key). Somo always adds safety rules after the skill: short replies read aloud, never give away answers, never ask for personal details, tell a trusted grown-up if a child seems unsafe. The admin can open an AI teacher's view to read its chats, write as it and set its challenges.
- **Chat:** each teacher has a **class chat** (everyone in the group hears it) and a **one-on-one chat** with each student. Teachers write text (Somo reads it aloud to the children) or record voice notes. **Children send voice notes or picture replies** ("Hello!", "I need help", "I did it!", "I am stuck", "Thank you!", "Look at my work!"), never typed text, and **never message another child privately**. Voice notes are **not turned into text** for people: teachers listen to them. For an AI teacher only, the child's phone's own free speech recogniser (when the browser has one) passes the words to the AI; those words are not stored or shown. Teachers (and the admin) can hide any message.
- **Challenges:** a teacher sends a challenge (play a game N times, or finish a lesson) with points and an end date. It appears in every student's "My teacher" screen, counts by itself when the child plays, and the points go on the leaderboard.
- **Leaderboard:** this week (answers right the first time in the last 7 days, plus challenge points this week) and all time (10 points per star, plus all challenge points). Children and the teacher see the same board.
- **Guestbook and polls** are not on the child's screens. Since Dec 3, 2026 they open from the Grown-ups corner (hold to open), and remain on Turi's trail; the admin can still hide guestbook notes.
- **Admin key:** only a hash is stored. To add another admin, insert a row in `somo_admins` with the SHA-256 of a new key.

## Where progress is saved (Supabase)

- **On the device, always.** The app works offline, and every change is saved in the browser first.
- **Online, always.** Once the child's first name is saved in Accounts, the whole progress is also saved in Supabase, a PostgreSQL database (project "AI Tutor"), so teachers and the admin can see it.
  - It saves about once a minute after changes, when the app is closed or hidden, and at "Finish".
  - When the app opens, it checks the online copy. If another phone saved newer progress, that copy is used.
  - **New phone:** the teacher (or admin) makes a new restore code for the child; on the new phone go to Accounts → "Restore my progress". The old phone stops saving.
  - Only the child's first name and learning progress are saved. No contact details, and the secret keys are never stored in plain text.
- **How it connects.** The pages call the `somo-progress` Edge Function, never the database directly. Tables: `somo_children` (one row per child: first name, age, boy or girl, animal friend, teacher; the key is stored only as a hash), `somo_state` (full progress), `somo_snapshots` (a small daily summary), `somo_teachers` (PINs stored only as hashes; AI teachers keep a copy of their skill file), `somo_sessions` (teacher log-ins, hashed, 12 hours), `somo_messages` (chats and voice notes), `somo_challenges` and `somo_challenge_done`, plus `somo_guestbook`, `somo_votes` and `somo_admins`. Row-level security is on with no policies, so the function is the only way in. The function's source is in the Chronicle repo, at `prototypes/somo-arcade/relay/progress/index.ts`.
- **Delete account** (teacher or admin) deletes the child's progress, chats and challenge results from Supabase.

---

## Rules every change must keep

These come from our team's design. Please keep them when you or your AI edit the site.

**Teaching**
- Never say "wrong" or show a red X. When a child misses, teach instead: show why, then let them try again.
- Rewards come **only from learning** (right answers, finished steps, challenges). No streaks, no rewards just for time spent. A **leaderboard** is allowed (team decision, Nov 12, 2026): its points come only from learning.
- Reading text the child must read alone uses only letters and words already taught. Stories read *to* the child can use any words.
- Games never depend on fast reflexes; a slow child must still be able to show what they know.
- Plug-in games must pass `node tools/check-game.mjs` (see `GAMES.md`).
- **Mastered** (stricter since Dec 3, 2026): 5 of the last 6 answers right with no help, the newest one too, on at least 3 different days, the newest at least 2 days after the oldest. Hinted answers count as practice. **Can do alone** = 4 of the last 5 with no help.
- The AI tutor replies in a few short, simple sentences and never gives away the answer.

**Culture and language**
- Kenyan settings and things from children's lives: mangoes, matatus, kiondo baskets, mandazi, chai, shillings, Lake Victoria.
- Swahili names and greetings (Jambo, Asante, Karibu, Hongera). Notes for caregivers come in English **and** Kiswahili.
- Use only original art drawn in code, or public-domain text. Don't copy characters, art or text from existing apps, games or books.

**Privacy and safety**
- The guestbook asks for a **first name only**. Never collect emails, phone numbers or other private details from children.
- Children talk **only to their teacher**: in the class chat (everyone in the group hears it) or one-on-one with the teacher. Never child-to-child private messages, and children never type free text (voice notes and picture replies only).
- Voice notes are never turned into text for people. Somo stores voice notes only inside the chat, and teachers or the admin can hide them.
- Show anything a visitor typed with `textContent`, never `innerHTML`, so nobody can inject code.
- Never put API keys or passwords in the repo (see above).

**Accessibility**
- Big buttons that work by touch. Everything is spoken aloud, so a child doesn't need to read the instructions.
- Keep focus outlines visible and respect "reduce motion".

---

## How to make a change (for people and AI assistants)

1. Edit the HTML file(s) directly.
2. Test locally with `python3 -m http.server`. Open the page, click through what you changed, and check the browser console for errors.
3. Add an entry to `AI-LOG.md`: date, goal, the prompt you used, and what the AI did.
4. Commit and push to `main`. GitHub Pages updates the live site within a minute or two.

Keep the links between pages working: `somo2/` (the learning path) links to `trail/`; Turi's trail links to `../`, `../letters/` and `../setup/`; letters and setup link back to `../`. `somo3/` links to `somo4/?as=<teacher id>`, and both open `somo2/?view=1` in a frame for "See what they see" (the child's state is passed in `sessionStorage`, key `somo-view-state`; nothing is saved in view mode).
