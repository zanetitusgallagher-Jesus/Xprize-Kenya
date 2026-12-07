# AI Work Log

## Guestbook (Part 3)
- **Date:** Nov 5, 2026
- **Goal:** Add a dynamic guestbook section connected to the class database API.
- **Prompt:**
  "Add a guestbook section to my website. Visitors type a first name and a short message, select a button to save it, and see the 20 newest notes below the form..."
- **What Claude Did:**
  - Added the helper script tag for `questx-data.js` with my site identifier.
  - Built an HTML form for collecting a name and message.
  - Used `QuestXData.save()` to send new entries to the database.
  - Used `QuestXData.list()` to fetch the 20 most recent messages.
  - Used `textContent` to safely display user submissions and prevent security risks.

## KenyAI learning path (Build 2) at /somo2/
- **Date:** Nov 6, 2026
- **Goal:** Combine the team's work into one KenyAI site: the KenyAI home page, Jambo Letters, and the full learning path (Somo Build 2).
- **Prompt:** "Put it at /somo2/, rename it to KenyAI, push it to GitHub and send me the working link. Use my partners' two index.html files, or merge them with what you made."
- **What Claude Did:**
  - `somo2/index.html`: the KenyAI home page (Turi the lion, trail, eggs, guestbook, polls), unchanged except two new buttons: "Learning path" and "Jambo Letters".
  - `somo2/learn/`: the learning path renamed from Somo to KenyAI. It has stage tutors with Swahili names (Kuku, Kobe, Twiga, Tembo), Inspire → Interpret → Impart units, an egg basket with Kenyan gifts and egg facts, rhymes, stories, a tracing book, three new games and a learning-with-a-grown-up mode.
  - `somo2/learn/audio/`: the recorded Kenyan English voice (Asilia) so lines play instantly.
  - `somo2/letters/`: Jambo Letters, with links back to the KenyAI home page and the learning path.
  - The AI tutor talks through a server relay that holds the Claude key. The key is never put in the page or the repo, because anyone can read a public website's code. The relay now accepts this site's address.
  - The root `index.html` and `index (4).html` are left as they were.

## AI key setup page and README
- **Date:** Nov 6, 2026
- **Goal:** Give the team a way to add a Claude API key that keeps working, and a README so partners and their AI tools can safely keep editing the repo.
- **Prompt:** "Make a way to add the API key and don't delete it. Please make a README because my partners will be using AI to further edit this repo."
- **What Claude Did:**
  - Added `somo2/setup/`: a grown-ups page to paste a Claude key, test it, show or hide it, and forget it. The key is saved in that browser on that device (localStorage `kenyai-key`) and stays until "Forget" is pressed.
  - The home page now uses that saved key when no other AI route answers. The learning path already reads the same key.
  - Kept the key out of the repo on purpose. GitHub reports Claude keys found in public code, and Anthropic then switches them off, so a key committed here would stop working.
  - Wrote `README.md`: what each file is, how the AI routes and the key work, the teaching, culture, privacy and accessibility rules, and how to test and log changes.

## Key setup: clean pasted keys and explain test failures
- **Date:** Nov 6, 2026
- **Goal:** The setup page said "could not reach Claude" with no reason.
- **What Claude Did:**
  - The setup page now strips hidden characters from a pasted key (spaces, line breaks, zero-width marks). Browsers refuse to send a key that contains them. The home page and the learning path clean the saved key the same way.
  - When the key test fails, the page shows the real error and what to do: wrong or switched-off key, no credit, a blocker or filter on api.anthropic.com, or no internet.

## KenyAI learning path becomes the main page, with eight new features
- **Date:** Nov 7, 2026
- **Goal:** Add the class requirements and the team's ideas to the Somo-based learning path, keep it looking like the original Somo, and add the new features as extra buttons.
- **Prompt:** "Please add these to the updated version of Somo: 1. guestbook and polls (the requirement from Mr. Kim), 2. an automatic welcome video, 3. account set-up instructions for parent and student, 4. an AI progress narrative for the parent/teacher, 5. an AI learning-gap chart and recommended plan, 6. a safari music option, 7. a more safari-like roadmap background with moving elements, 8. offline activities in the lesson map. It should look like the original Somo, except with the extra feature buttons."
- **What Claude Did:**
  - Made the learning path the main page at `somo2/`. Moved the team's KenyAI page to `somo2/trail/` (the "Turi's trail" button). `somo2/learn/` now sends visitors to `somo2/`.
  - Added a row of feature buttons under the Somo home screen: Welcome video, Accounts, Parent page, Guestbook & polls, Music (Village or Safari) and Turi's trail.
  - Guestbook and polls use the same class database and site id as the team page, with first names only and `textContent` for display.
  - Added the welcome video (narrated animated scenes with captions; it plays by itself the first time), accounts with instructions for parents, students and teachers, and a PIN-protected parent and teacher page with an AI progress story, a gap chart and an AI plan, all with written fallbacks.
  - Added the team's safari groove as a second music style, a moving savanna behind the roadmap, and an optional at-home activity in every unit.
  - Tested in a browser: the first-launch video, accounts, the at-home step, the parent page with PIN, guestbook and poll saving (with a stand-in database), music switching and saving across a reload, all with no page errors.

## Guestbook and polls: fix saving
- **Date:** Nov 12, 2026
- **Goal:** Notes and votes were not saving on the live site.
- **What Claude Did:**
  - Found the cause: the class database only accepts saves from the enrolled site's own address (site id `x` saves only from `x.github.io`). Our pages used the site id `livtreaux` but run on `zanetitusgallagher-jesus.github.io`, so every save was refused.
  - The main page now saves notes and votes under this page's own GitHub username. It still shows the team's earlier notes and votes from `livtreaux` (read-only), so nothing disappears.
  - Turi's trail (`somo2/trail/`) no longer hard-codes `data-site`, so the helper picks the right site id from the page's address on any host.
  - If a save still fails, the page now shows the server's actual reason instead of a generic message.
  - Tested in a browser with a stand-in server that enforces the same rule: saving a note and a vote both work, and the team's old note still shows.

## Guestbook and polls: keep notes until the site is enrolled
- **Date:** Nov 12, 2026
- **Goal:** The class database answers "The site "zanetitusgallagher-jesus" isn't enrolled yet. Ask your teacher to add it." Notes and votes should not be lost while we wait.
- **What Claude Did:**
  - Until the teacher enrolls the site, a note or vote that the database refuses for that reason is kept on the device. It shows in the list as "On this device, waiting to be shared".
  - Every time the guestbook opens, waiting notes and votes are sent again. Once the site is enrolled they reach the class database by themselves.
  - Fixed the doubled full stop in error messages.
  - Tested in a browser with a stand-in server: refused while not enrolled (kept on the device), then sent and cleared once enrolled.
- **Still needed:** the teacher must enroll the site id `zanetitusgallagher-jesus` in the QuestX class database.

## Delete account (parent control)
- **Date:** Nov 12, 2026
- **Goal:** Add a delete-account feature that the parent controls (from Tiffany's website).
- **Prompt:** "Can you add a delete account feature for the parent to control?"
- **What Claude Did:**
  - Added "Delete account" under "Account settings" on the Parent page, which is behind the parent PIN.
  - A confirmation screen lists exactly what will be erased from the device: the student and parent accounts and the PIN, all progress (stars, lessons, games, eggs, gifts, closet), the progress story, chart and plan, and guestbook notes and poll votes still waiting on the device. A tick box also removes the saved AI key.
  - The "Delete forever" button only works after the parent types the child's first name.
  - After deleting, the app starts fresh (welcome video, then account set-up). Only KenyAI's own saved data is removed, nothing else in the browser.
  - Notes already shared in the class guestbook stay there (the class database has no delete), and the screen says so.
  - Tested in a browser: the button stays locked until the right name is typed, then the account, the PIN and the progress are erased. Unticking the box keeps the AI key, and data saved by other websites is untouched.

## Save progress to Supabase; rename everything to Somo
- **Date:** Nov 12, 2026
- **Prompt:** "Can KenyAI save student progress to Supabase instead? And rename all to Somo."
- **What Claude Did:**
  - Supabase (project "AI Tutor", PostgreSQL 17): added the table `somo_state`, one row per child with their full progress. Row-level security is on with no policies, and the row is deleted along with the child. Updated the existing `somo-progress` Edge Function (version 2) with "save progress" and "load progress" actions, this site's address, and a higher limit so a class sharing one school connection isn't blocked. Everything it did before still works.
  - The app saves to the device first (it still works offline), and also online when a grown-up keeps "Save progress online" ticked (Accounts → Parent, ticked by default). It saves about once a minute after changes, when the app is closed and at "Finish". When the app opens, the newer online copy wins. A restore code on the Parent page moves progress to a new phone. Delete account also deletes the online copy.
  - Renamed everything visible from KenyAI back to Somo: the app, the welcome video, Turi's trail, the key setup page, Jambo Letters' links and this README. Internal names such as the `kenyai-key` saved-data key stay the same, so existing progress and keys keep working.
  - Tested in a browser against a stand-in server that behaves like the function. A new family is signed up and saved; the secret key is never stored inside the saved progress. Restoring on a second phone works, the first phone picks up the newer progress when it reopens, and deleting removes the online copy. No page errors. The live function couldn't be called from Claude's sandbox, so the first real test happens on the live site.

## Somo3 admin view, teacher view, all data in Supabase, subtitles
- **Date:** Nov 12, 2026
- **Prompt:** "The class DB should be Supabase also. All DB under Supabase, and then your admin can check progress from all your classes... see all the teachers and their views... check the student view... progress of all students... under a different link, Somo3." Then: "Somo 3 is the admin view. The teacher view is integrated into Somo 2. Add subtitles."
- **What Claude Did:**
  - Supabase: new tables `somo_guestbook`, `somo_votes` and `somo_admins` (row-level security on, no policies), plus a teacher name on classes. The `somo-progress` function (version 3) gained guestbook, polls, teacher-class and admin actions. Copied the team's 3 notes and 6 votes from the class database.
  - `somo2/`: the guestbook and polls now save to Supabase, with notes kept on the device and sent later when there's no internet. A new "Teacher" page: make a class (class code plus teacher key), open a class, see every student's progress, open one student. Families join a class with the code in Accounts → Parent. A "Subtitles" button; subtitles are on by default and show every spoken line.
  - `somo3/`: the admin page. It logs in with the admin key and shows totals, all students (searchable), teachers and classes, any class as its teacher sees it, any student's view, and guestbook moderation.
  - `somo2/trail/`: its guestbook and polls now use Supabase through a stand-in for the old helper.
  - Tested in a browser against a stand-in server that mirrors the function: the teacher makes a class, a family joins and plays, and the teacher sees the student. The admin view (a wrong key is refused, then overview, class and student) and hiding a note work. Guestbook and polls work in the app and on Turi's trail, subtitles show, and there were no page errors.

## Remove the egg stuff
- **Date:** Nov 12, 2026
- **Prompt:** "I don't like the egg stuff." Asked which part: "Remove all of it."
- **What Claude Did:**
  - Removed the egg basket rewards (egg cracking, gifts, the gift shelf) and the Egg Farm game from the Somo app (`somo2/`).
  - Brought back Somo's original treasure chests (after a step, a finished skill, a level-up and a daily gift) with stickers, coins and the sticker book. The closet still dresses whichever stage friend is on duty.
  - Updated the welcome video, the student instructions and the delete-account screen to talk about chests and stickers instead of eggs.
  - Left untouched: the Humpty Dumpty rhyme picture (it is part of the nursery rhyme), and Turi's trail, which is the partner's own page with its own surprise eggs.
  - Tested in a browser: Egg Farm and the basket are gone, a finished step pops a chest with a sticker, the sticker book and closet are on the home screen, and there were no page errors.

## Lesson certificates; no eggs on Turi's trail
- **Date:** Nov 12, 2026
- **Goal:** Bring the certificate feature from Ekah's website into the team build: show the child's score after every lesson. Remove the eggs from Turi's trail too.
- **Prompt:** "Remove the eggs from Turi's trail too." / "Can you add a certificate feature that shows the user's score after every lesson so we can add a feature from Ekah's website into our team build 3?"
- **What Claude Did:**
  - `somo2/index.html`: after every lesson, a "Certificate of Learning" with the child's name, the lesson, the score (right the first time), 1 to 3 stars, the date and the stage friend's signature. Buttons: Print, Save picture, Continue (back to the usual "You learned it!" screen). A "Certificates" button on the home screen lists them all; the Parent page lists the latest ones. Certificates are saved with progress (and in Supabase when online saving is on). Source: `prototypes/somo-arcade/src/b2/certs.js` in the Chronicle repo.
  - `somo2/trail/index.html`: removed the egg basket and the "crack an egg" screen; finishing a lesson now gives points and a certificate (name, lesson, score, stars, friend, date) with a "Print or save my certificate" button. Certificates are kept in the saved progress (`st.certs`).
  - Tested in a headless browser: score counted correctly, print/save and the certificate list work, no page errors.

## Somo 4: teacher view, admin assigns students, chats with voice notes, challenges, leaderboard, AI teachers
- **Date:** Nov 12, 2026
- **Goal:** A teacher view (Somo 4) that sees what each child sees; the admin (Somo 3) sees what teachers and children see and is the only one who assigns students to teachers, by age; group and one-on-one chat with voice notes; leaderboards and challenges; AI teachers from skill files. Remove the parent view, the guestbook and polls from the child's app.
- **Prompt:** "Make Somo 4. Somo 4 is the teacher view... the admin is the only one who can assign a student to a teacher... the teacher can have direct chat, like a chat group to the students. Can have like leaderboards, put out games, challenges... The teachers can also be sometimes AI... just do different skill files." Then: leaderboards yes; children send voice notes; teachers log in with just a PIN; group chat and one-on-one chat; the child cannot chat privately with other children; voice notes are not turned into text; guestbook, polls, teacher and parent are out of the child view; there is no parent view.
- **What Claude Did:**
  - Supabase: new tables `somo_teachers`, `somo_sessions`, `somo_messages`, `somo_challenges`, `somo_challenge_done` and the columns `teacher_id`, `age`, `kind` on `somo_children` (row-level security on, no policies). The `somo-progress` function (v4) got teacher PIN log-in with a lockout, teacher and admin views, chats and voice notes, challenges, the leaderboard, AI teacher replies, assign and assign-by-age, restore codes and delete. Tested against the live function with temporary test data, then removed it.
  - `somo4/`: the new teacher page. `somo4/teachers/`: three AI teacher skill files, a template and a list.
  - `somo3/`: a Teachers tab (add a person with a PIN or an AI teacher with a skill file, edit, remove, "See what they see"), a teacher picker per student, "Assign by age", the student's info, "See what they see", progress report, restore code, delete.
  - `somo2/`: "My teacher" (class chat, one-on-one chat, voice notes and picture replies, challenges that count by themselves, leaderboard), a view-only mode (`?view=1`) used by Somo 3 and 4, progress always saved online, and the Parent page, parent account, Teacher page, guestbook and polls removed from the child's app. Source: `prototypes/somo-arcade/src/b2/school.js` in the Chronicle repo.
  - README: new sections and the leaderboard rule updated to the team's decision.
  - Tested in a headless browser (admin → teacher → child, with a stand-in for the server and a fake microphone): no page errors.

## Somo guide (all the features in one file)
- **Date:** Nov 12, 2026
- **Goal:** One long, plain-words file that explains what Somo is and every feature.
- **Prompt:** "Tell me all the features of Somo and what Somo is in a long file."
- **What Claude Did:** wrote `SOMO-GUIDE.md` (what Somo is, the learning model, the child's app feature by feature, Somo 4, Somo 3, AI teachers, data, privacy, how it is built, the timeline) and linked it from the README. Also fixed an empty blue bar that showed on the teacher page for teachers who are not the admin.

## Feature 1: read-aloud check
- **Date:** Nov 12, 2026
- **Goal:** The child reads a short passage out loud; Somo follows word by word and saves accuracy and words correct per minute.
- **Prompt:** "Read-aloud check: add to the Stage 3 Read and find unit, the Stage 4 Sentences unit and the story corner... Web Speech API (en-KE, then en-US)... match in order, up to 3 words ahead... accuracy % and words correct per minute... Let's read these together... a grown-up switch Reading microphone... fallback Read it to a grown-up."
- **What Claude Did:**
  - `somo2/`: a "Read aloud" step before "Teach" in Read and find and Sentences, and a "Read it" shelf in the story corner. 8 passages, checked in code to use only taught words. Live word highlight, "read" / "not yet" words, "Let's read these together" with tap-to-hear, every attempt saved with progress (synced online), a "Reading aloud" trend in the progress report.
  - The "Reading microphone" switch is in the grown-ups panel (press and hold the people icon), because there is no Parent page any more. It is off until a grown-up turns it on. Without it: "Read it to a grown-up", then "Read it well" or "Needs more practice". No audio is stored.
  - `somo4/`: a "Reading aloud" chart and table on each student's page.
  - Source: `prototypes/somo-arcade/src/b2/reading.js` (Chronicle). Tested with a stand-in speech recogniser: no page or console errors.

## Feature 2: learning engine (review dates, warm-up, twin question, hint ladder, fix-it round, Practice Boost)
- **Date:** Nov 12, 2026
- **Goal:** Make every skill stick: spaced review, a check after teaching, better hints, and extra practice.
- **Prompt:** "Review dates from the existing mastery: weak 1 day, building 3 days, strong 7 then 14 days. Each session opens with a warm-up of up to 3 due-review items... Twin question... Hint ladder... Fix-it round... Practice Boost button: 6 questions from the 3 weakest skills."
- **What Claude Did:** (`somo2/`, source `src/b2/learn.js` in Chronicle)
  - Every answer sets the skill's next review date from its mastery (under 60%: 1 day; 60 to 79%: 3 days; 80% and up: 7 days, then 14 after a good strong review).
  - The first step of each session starts with a warm-up of up to 3 questions from due skills (after a 7-day break, the skills left longest come first), then goes on to the step.
  - In lessons: miss 1 gives the nudge and the picture help (as before); miss 2 now shows a worked example (a different question of the same kind, solved, read aloud, with its picture panel) and lets the child try again; after a miss, a twin question on the same skill follows; at the end, a fix-it round replays the questions missed on the first try (no penalty: fix-it answers do not change mastery).
  - "Practice Boost" on the home screen: 6 questions from the 3 weakest skills, 5 coins at the end (normal rewards).
  - Tested in a headless browser: no page or console errors.

## Feature 3: offline install
- **Date:** Nov 12, 2026
- **Goal:** Somo works with no internet and can be added to the home screen like an app.
- **Prompt:** "Add a manifest and a service worker scoped to /Xprize-Kenya/somo2/. Cache the app shell for somo2/, letters/, trail/ and setup/. On first load, cache the one audio file this device uses, showing a progress bar and then a Ready for offline badge. Versioned cache... Supabase and the AI relay go to the network first... a grown-up prompt to add Somo to the home screen."
- **What Claude Did:**
  - `somo2/sw.js`: caches the shell when it installs; pages are network-first (a new push shows at once when online, the cached copy when offline); the voice pack is cache-first in its own cache (`somo-audio-v1`) so new versions of the pages do not download it again; Supabase and the AI relay are never cached. Versioned caches (`somo-shell-v1`); old ones are deleted on update.
  - `somo2/manifest.webmanifest` and icons drawn in code (192, 512, maskable, Apple touch icon).
  - `somo2/` (source `src/b2/offline.js`): the voice pack downloads once with a progress bar, then a "Ready for offline" badge on the home screen; "Grown-up: add Somo to the home screen" chip (install prompt on Android and desktop, instructions on iPhone), also in the grown-ups panel, which can hide the reminder.
  - Tested in a headless browser: shell and voice cached, the app, letters, trail and setup open offline; no page or console errors.

## Feature 4: several children on one phone
- **Date:** Nov 12, 2026
- **Goal:** Brothers and sisters can share one phone, each with their own Somo.
- **Prompt:** "A Who's learning? screen. A grown-up can add a child (first name, age, animal friend). Each child has separate progress, rewards, certificates and fluency history, their own somo_children row... per-child delete. Migrate the existing single account to child 1 with zero data loss (keep the existing kenyai-* storage keys working)."
- **What Claude Did:** (`somo2/`, source `src/b2/kids.js` in Chronicle)
  - "Who's learning?" at the start of each session when a phone has more than one child, and a "Who's learning?" button on the home screen.
  - Adding a child is in the grown-ups panel (press and hold the people icon), because there is no parent PIN any more. Name, age and animal friend are filled in for the new child; online saving registers a separate `somo_children` row for each child, and the admin puts each one with a teacher (class codes were replaced by admin assignment).
  - Separate progress, rewards, certificates and reading history: the first child keeps the existing `kenyai-state` key (no migration needed, nothing lost); other children use `kenyai-state-<id>`; the list is in `kenyai-kids`.
  - "Remove from this phone" per child (tap twice). Online progress stays until a teacher or the admin deletes it.
  - Tested in a headless browser (old single-child phone, add a child, new session, switch back, remove): no data lost, no page or console errors.

## Feature 5: Story sums and Number patterns (two new skills)
- **Date:** Nov 12, 2026
- **Goal:** Word problems and number patterns, as full Inspire → Interpret → Impart units.
- **Prompt:** "Story sums (Stages 3–4): adding and taking away within 20, then within 100, read aloud, with pictures, in Kenyan settings. Number patterns (Stages 2–3): what comes next and the missing number, counting in 1s, 2s, 5s and 10s, forwards and back. Reuse existing game engines... at most one new game. At-home activity and caregiver tip in both languages. Add both to the placement check, the mastery chart and misconception tagging."
- **What Claude Did:** (`somo2/`, source `src/b2/skills2.js` in Chronicle)
  - Number patterns (Stage 2, after Make ten): levels go from 1s to 20, to 2s/5s/10s to 50, to forwards and back to 100 with missing numbers. A pattern-strip picture. Inspire: "Buckle My Shoe: count in twos".
  - Story sums (Stage 4, after Taking away): short stories read aloud about mangoes, the matatu, chai and mandazi with shillings, goats, bananas and eggs; within 10, then 20, then 100; a picture of the things coming or going away. Inspire: a new story, "Baraka's Market Day".
  - Lessons (Watch → Together → You!), Teach (Impart), games (Boda Boda Rush, Penalty King, Star Blaster, Mango Catcher; no new game), at-home activities with Kiswahili steps, grown-up tips in English and Kiswahili, placement check, the teacher and admin skill charts, and new mistake tags (wrong jump size, wrong way, picked a number from the story) with their own coach tips.
  - Tested: 600 generated questions per skill all valid; both lessons, teach-back, a game, the at-home activity, a coach tip and the story run with no page or console errors.

## The Somo logo
- **Date:** Nov 12, 2026
- **Goal:** Use the team's new Somo logo everywhere.
- **Prompt:** "This is the logo of Somo. Add this into Somo." (a design-system zip with the wordmark, mono and reverse versions, and the app icon)
- **What Claude Did:** saved the logo files in `somo2/art/` (the content-credential metadata was taken out to keep them small); new app icons (192, 512, maskable, Apple touch) drawn from `somo-icon.svg`; the wordmark on the Somo home screen (source `src/b2/brand.js` in Chronicle) and in the headers of the teacher (`somo4/`) and admin (`somo3/`) pages; the icon as the browser-tab icon. The service worker cache version went up so phones pick up the new icons. Checked in a headless browser: no page or console errors.

## Somo as a Mac app
- **Date:** Nov 12, 2026
- **Goal:** Somo as "a literal app" to drag into Applications.
- **Prompt:** "Create this into an app, a literal app... Put it into a file and then I'll drag it to Applications."
- **What Claude Did:** made `apps/Somo-for-Mac.zip` (with `HOW-TO-INSTALL.txt`): a small Mac app, `Somo.app`, with the new mango icon. It opens Somo in its own window (Chrome, Edge or Brave app mode, else Safari), so it is always the newest Somo and works offline after the first visit in Chrome or Edge. It is not signed by Apple, so the first launch needs right-click → Open (or "Open Anyway" in Privacy & Security). README: "Somo as an app" (Mac, install from Chrome/Edge, phones).

## Feature 6: attempt log and CSV export
- **Date:** Nov 13, 2026
- **Goal:** Teachers and the admin can download every finished lesson phase and game round as a spreadsheet.
- **Prompt:** "Log every finished lesson phase and game round: child first name, skill, unit, phase, date, first-try correct, total, hints used, duration. Sync it through the somo-progress function (a table with row-level security on and no policies). Export CSV in the Teacher view (that class) and in somo3 (all classes). First names only."
- **What Claude Did:**
  - Supabase: new table `somo_attempts` (row-level security on, no policies; deleting a child deletes their rows). `somo-progress` v5: `log_attempts` (from the phone, duplicates ignored), `t_export` (a teacher's students) and `admin_export` (everyone). Tested on the live function.
  - `somo2/` (source `src/b2/alog.js` in Chronicle): logs lessons (Inspire), rhymes and stories (Inspire), game rounds and read-aloud (Interpret), teach-back (Impart), warm-up and Practice Boost (Review), with first-try right, total, hints and seconds. Kept on the phone and sent when there is internet.
  - `somo4/`: "Export CSV" on My students. `somo3/`: "Export CSV (all classes)", with the teacher's name. First names only.
  - Tested in a headless browser (child → teacher CSV → admin CSV): no page or console errors from Somo.

## The tutors and AI teachers run on Haiku
- **Date:** Nov 19, 2026
- **Goal:** Lower the cost of the AI, which is billed to the Claude key on the Supabase server.
- **Prompt:** "Make sure the AI tutors and teachers run on Haiku." (after asking what the old model was and how much it cost)
- **What Claude Did:** every Claude call now uses Claude Haiku 5.5 (`claude-haiku-5-5`) with thinking off and low effort: the tutor relay `somo-kidi` (deployed as version 8), the AI teachers in `somo-progress` (version 6), a key saved on a device (`somo2/`, source `src/core.js` in Chronicle), the key test on `somo2/setup/`, and Turi's trail. Haiku costs about 40 times less than the Opus model used before ($0.10 / $0.50 per million tokens instead of $4 / $20). It is still billed to the key's account; the daily cap of 3,000 tutor chats stays. Tested with a real call through the live relay.

## Feature 7: word highlight in subtitles
- **Date:** Nov 19, 2026
- **Goal:** Children can follow the words while Somo speaks.
- **Prompt:** "Highlight the current word as it's spoken. For speech synthesis, use the word-boundary events. For recorded clips, estimate timing from word length."
- **What Claude Did:** (`somo2/`, source `src/b2/subshl.js` and small hooks in `src/core.js` in Chronicle)
  - The subtitle shows every word separately; the word being spoken is highlighted in yellow, and the words already said fade a little.
  - Device voice: word-boundary events; if a voice sends none, timing is estimated from the speaking rate. Recorded clips and the live relay voice: each clip's known length is shared among its words by word length.
  - Fixed an older bug: the subtitle was hidden the moment speech started (stopping the previous line hid the new subtitle). Subtitles now stay on screen while Somo speaks.
  - Tested in a headless browser with the recorded voice pack and a stand-in device voice: the highlight follows each word; no page or console errors.

## Feature 8: daily gift only after a step
- **Date:** Nov 19, 2026
- **Goal:** The daily treasure chest rewards learning, not just opening Somo.
- **Prompt:** "The daily treasure chest appears only after the child finishes at least one step that day."
- **What Claude Did:** (`somo2/`, source `src/rewards.js` in Chronicle) the daily chest is no longer added when the home screen opens; it is added once a day, the first time the child finishes a step (a replayed step counts, so children who have finished everything still get it). README and SOMO-GUIDE updated, including a section on everything added Nov 12 to 19. Tested in a headless browser (open only, first step, second step, a new day, the chest popping): no page or console errors.

## Theme button (9 colour themes)
- **Date:** Nov 19, 2026
- **Goal:** Children can choose the colours of Somo.
- **Prompt:** "Add theme change button (min 7 themes/color palettes)."
- **What Claude Did:** (`somo2/`, source `src/b2/themes.js` in Chronicle) a "Theme" button on the home screen opens "Pick your colours" with 9 themes: Savanna sunset (the original), Lake Victoria, Kakamega forest, Night sky (with stars), Maasai beads, Mombasa coast, Tea hills of Kericho, Jacaranda Nairobi, and Bright and clear (high contrast). A theme changes the sky behind the path, every screen's background and the accent colours; light text stays on a dark ground so everything stays readable. Names are in English and Kiswahili, the picker is spoken aloud, and each child's choice is saved with their progress. Tested in a headless browser (pick, home screen, reload): no page or console errors.

## Dress-up themes (fun worlds + Kenya)
- Asked: themes like Christmas, Disney and Marvel, plus Kenyan ones, where the characters and the vibe change too.
- Built (src/b2/themes.js): 10 decorated themes. Fun worlds: Christmas, Fairy-tale magic, Superheroes, Outer space, Dinosaurs, Under the sea, Football. Kenya: Jamhuri Day, Matatu madness, Maasai Mara migration. Each has its own moving background (snow and lights, castle and rainbow, city and flying heroes, planets and rockets, volcano and dinosaurs, fish and bubbles, goal and bouncing balls, Kenyan flags and fireworks, matatus over Nairobi, wildebeest and a balloon), a costume on every animal friend, its own greeting and extra praise words.
- Disney and Marvel are not copied: "Fairy-tale magic" and "Superheroes" are original, drawn in code. The picker shows three groups: Fun worlds, Kenya, Kenyan colours (the 9 palettes from before).
- Moving pictures stop when the phone asks for reduced motion. A closet hat wins over a theme hat.
- Tested in a headless browser: all 19 themes pick, save and show; no page or console errors.

## A1: game package format and registry
- **Date:** Nov 19, 2026
- **Goal:** Let the team add games to Somo as small plug-in packages, like a games library.
- **Prompt:** "Each game lives in somo2/games/<game-id>/ with index.html (self-contained, works offline) and game.json ... Registry: somo2/games/index.json lists the enabled games. Write GAMES.md."
- **What Claude Did:**
  - `somo2/games/index.json` (the registry: one line per game, `enabled` true or false) and `somo2/games/game.schema.json` (the rules for `game.json`: id, titles in English and Kiswahili, author, licence, version, skills, stages, ages, levels, languages, assets, thumbnail, `slowModeSupported: true`).
  - `GAMES.md`: how to make a game, the rules every game keeps, the message protocol, the sandbox, and how to test.
  - `somo2/` (source `src/b2/games.js` in Chronicle): Somo reads the registry when it starts, checks every `game.json` against the rules and keeps only valid games with known skills (problems show in the console with `?dev=1`).
  - Written from scratch; ideas from ReadTrail 2 and the Brainzy library model, no code or content copied.
  - Tested in a headless browser: the registry loads (empty for now), a bad `game.json` is refused; no page or console errors.

## A2: Somo Games SDK and message protocol
- **Date:** Nov 19, 2026
- **Prompt:** "Somo Games SDK (somo2/games/somo-sdk.js, small, no dependencies), postMessage protocol, versioned. Somo → game: init, pause, resume, end. Game → Somo: ready, item, levelDone, say, hint, quit. Send no name, age or personal data. Somo checks the message origin and shape, rate-limits, clamps values, ignores anything malformed and logs it in development."
- **What Claude Did:**
  - `somo2/games/somo-sdk.js` (protocol 1, about 5 KB): `Somo.onInit`, `Somo.on('pause'|'resume'|'end')`, `Somo.say`, `Somo.newItem(skill, id)` (tracks first try, hints and time, and sends the item once), `Somo.item`, `Somo.levelDone`, `Somo.hint`, `Somo.quit`. Opened on its own, a game shows "Open this game from Somo" and a "Test without Somo" button.
  - `somo2/` (source `src/b2/games.js`): the game player. It fetches the game, puts the SDK inside it, loads it in a locked frame, and sends `init` (level, skill, language, voice, subtitles, reduced motion, minutes left, theme colours, practice, slow mode, assets; no name or age). It accepts messages only from that game's frame with the right envelope; limits: 30 messages in 10 s, 2 items a second, 1 `say` a second; clamps hints (0 to 9), time (0 to 10 min), levels, and "items right" to what Somo itself received; unknown mistake tags and repeated item ids are ignored. `say` uses Somo's voice and subtitles; `hint` uses a hint ladder (the skill's hint, a worked example, then the tutor).
  - Tested in a headless browser with a test game that misbehaves on purpose: its network calls and localStorage were blocked, malformed, flooding and out-of-range messages were ignored, and good items and levels were recorded. The only console errors were the browser blocking the test game's network calls, which is what should happen.

## A3: Somo owns everything that matters in a plug-in game
- **Date:** Nov 19, 2026
- **Prompt:** "Item results update mastery through the learning engine. Results go to somo_attempts and the telemetry log. Coins come from learning only, through Somo's existing rewards. Somo enforces the daily time cap: it pauses the game, then ends it gently. Games appear in teacher challenges and in the reports."
- **What Claude Did:** (`somo2/`, source `src/b2/games.js`)
  - Each `item` goes through `Engine.answer` for its skill (mastery, mistake tags). Answers after a miss or a hint are marked "hinted" (phase B counts them as practising, never mastery). Practice mode changes no mastery.
  - Each visit is logged in the attempt log (`somo_attempts`, so it is in the teachers' and admin's CSV and reports) as "Game: <title> (level n)", and in telemetry (phase C).
  - Coins: one coin and 10 XP for each item right on the first try in a finished level, **counted by Somo**. A game that claims more gets nothing extra.
  - Daily time cap (default 20 minutes per child per day, counted while Somo is open and in use): Somo pauses the game, shows "Time to rest!", then ends it after a few seconds.
  - Teacher challenges count plug-in games, and a challenge can open one.
  - Tested in a headless browser with a test game: mastery and the mistake tag recorded, 2 coins (the game claimed 4), the attempt row written, practice mode left mastery alone, the time cap paused and closed the game; no page or console errors.

## A4: the sandbox, and games offline
- **Date:** Nov 19, 2026
- **Prompt:** "Load each game in an iframe with sandbox="allow-scripts" (no same-origin, no forms, no popups, no top navigation). A CSP in each game blocks all network access. Games can't reach localStorage, Supabase, the AI relay or the microphone. The service worker caches each enabled game's listed assets, so games work offline."
- **What Claude Did:**
  - Already done in A2: games load from `srcdoc` into `<iframe sandbox="allow-scripts" allow="">` (opaque origin), with Somo's own Content Security Policy put first in the game's `<head>` (`connect-src 'none'`, images and media from `data:`/`blob:` only). Each game also carries the same CSP itself (the template has it; the checker in A7 requires it). Somo fetches the game's files itself and passes assets as data URLs, so the game never needs the network.
  - `somo2/sw.js` (cache `somo-shell-v3`): on install, and whenever the app asks after loading the registry, it caches `games/index.json`, the SDK and every enabled game's `game.json`, `index.html`, thumbnail and listed assets.
  - Tested in a headless browser with a temporary game (not committed): its files were cached, then with the network off Somo opened the game and the game ran; the frame has only `allow-scripts`; no page or console errors.

## A5: the games library, "Michezo"
- **Date:** Nov 19, 2026
- **Prompt:** "Game library screen (Michezo / Games). Browse by skill and by stage. Big picture tiles, everything spoken aloud. Next for you: 3 games picked from the engine's current and due skills. Games for skills the child isn't ready for yet show a Soon badge and stay playable only in practice mode (practice-mode results don't change mastery). Each game shows the child's progress (levels done), not a score. The existing 20 built-in games show in the same library."
- **What Claude Did:** (`somo2/`, source `src/b2/games.js`)
  - "Michezo · Games" replaces the old arcade screen ("Free play" on the home screen now opens it). Tabs: **For you** ("Next for you", then all games), **By skill** (a chip per skill) and **By stage** (the four stages with their animal friend). Big picture tiles with English and Kiswahili names (our own translations for the 20 built-in games). Everything is spoken; tapping a tile opens a sheet that says the game's name and what it trains, then Play.
  - "Next for you": up to 3 games for the current step of each path and the skills due for review, least-played first.
  - "Soon": a game whose skills are not open yet is greyed with a Soon badge and opens in **practice mode** ("Practise"): answers are checked but change no mastery, for built-in and plug-in games alike.
  - Progress, not scores: plug-in games show "n of N levels"; built-in games show how many times they were played.
  - Tested in a headless browser (with a test plug-in game): the library opens and speaks, For you / By skill / By stage work, a "Soon" game plays in practice mode with no change to mastery, results return to the library, the plug-in game opens and closes back to it; no page or console errors.

## 13 new games for the games library (and the system they need)
- **Date:** Nov 20, 2026
- **Goal:** Short, playable Grade 1 skill games in the style of a games library (education.com / Brainzy model), all original to us, as plug-in packages.
- **Prompt:** "12 new real games ... Sauti Sokoni, Ngoma Beats, Sound Boxes, Matatu Spell, Real or Silly?, Family Tree, Duka la Herufi, Tricky Treasure, Story Strip, Safari Words, Bao Sums, Mizani. BONUS: Kiondo Patterns. Rules: self-contained, under 1.5 MB, no network, spoken through say, Kiswahili for every line, 8–12 items, 3 levels, no speed, hint ladder, item messages, taught letters only, drag and tap-to-place. Pass check-game.mjs; add to index.json, the library, teacher challenges and CURRICULUM.md. Add the new skills to the skill graph; simulated children play them; mastery still needs 2 days."
- **What Claude Did:**
  - Finished the games system: `tools/check-game.mjs` (the checker), `somo2/games/_template/`, `taughtLetters` and `taughtTricky` in the `init` message, a `lines` list (English and Kiswahili) in `game.json`, plug-in games in Somo 4's challenge list.
  - A shared kit (`games-src/kit.js`), 70 new pictures drawn in code (plus Somo's own), and `tools/build-games.mjs`, which builds each game into one self-contained file.
  - 13 games in `somo2/games/` (see SOMO-GUIDE 2.15), all registered in `index.json` and shown in Michezo. All written from scratch: no code, art, text, stories or game designs copied from education.com, Brainzy, ReadTrail 2 or anyone else. Stories in Story Strip are original; its reading stories are checked in code to use only taught letters and tricky words.
  - Somo (source in Chronicle, `src/b2/graph-data.js`, `mastery.js`, `graph.js`): a skill graph with 10 new skills (vocabulary, syllables, first/last/middle sounds, story order, segmenting, made-up words, word families, sh/ch/th, missing addend, equality) and their mistake tags; the five mastery states, where **mastered needs 2 different days** and hinted answers count as practice; stars follow the states. "Next for you" now recommends the games closest to the child's current step.
  - `CURRICULUM.md` (generated by `tools/gen-curriculum.mjs`) and `SIMULATION.md` (by `tools/simulate.mjs`: 5 model children, 30 days; mastery never in one sitting; no skill introduced before its prerequisites; one finding: the strongest model spends 12% of items being re-taught skills it knew, because placement is strict; a "check first" step would fix it, not built yet).
  - Tests: `check-game.mjs --all`: 14 of 14 pass (13 games and the template). Every game played through all 3 levels in a headless browser inside Somo, including misses (nudge, worked example), with items reaching mastery and the attempt log; no page or console errors. With Chrome's 4x CPU slowdown on a 360×740 screen, every game opened in about 0.2 to 0.35 s and the longest frame while playing was 17 to 67 ms.
- **Needs recording:** the games' 166 distinct lines (362 with Kiswahili) are spoken by the phone's own voice until recorded in the Kenyan voice. Most important: the letter sounds the games say as text ("mmm", "buh", "shh", "ch", "th", "ah", "eh", "ih", "aw", "uh"), which a device voice says poorly, and the Kiswahili lines, which need a Kiswahili voice on the phone.

## The path adjusts to each child
- **Date:** Nov 20, 2026
- **Goal:** A personalised path: if a child struggles in maths, Somo gives more maths, more games and more time with the tutor; if she already knows something, she skips it.
- **Prompt:** "Make the path adjust for the child. For example, if she's struggling at math, so we do more math and it adjusts the path. Does more games, better learning, and more time at the tutor. If you already know it, just skip over. So it adjusts and feels more personalised."
- **What Claude Did:** (`somo2/`, source `src/b2/adapt.js` in Chronicle)
  - **Show me first:** before a new unit, 4 quick questions, no hints. 4 of 4 right → "You already know it!", the lesson and games are marked done and the child goes on to teach the friend. Two misses end the check early ("Let's learn it together!"). Each unit is checked once; answers count in mastery.
  - **More help when it is hard:** 3 of the last 5 answers missed or helped → the unit gets extra steps before "Teach": practice with the stage friend (the AI tutor), another game for the skill (a games-library game when there is one, else a built-in one), and in a second round the lesson again. They show on the map and the next unit waits for them (unless the skill earns a star).
  - **Fast lane:** 90% or more first-try right in a game round on an "independent" skill skips that unit's other games.
  - **More of what is needed:** Continue from the home screen gives the path (numbers or reading) whose current skill is hard two turns for every one of the other, unless the child picked a path herself.
  - **My plan** on the home screen, in plain words, with what changed and why.
  - `tools/simulate.mjs` now models "show me first"; all checks pass (strongest model: 9% of items re-teaching known skills, down from 12%; 17 skills skipped by the check). SIMULATION.md updated.
  - Tested in a headless browser: a child who knows Counting skips it after 4 of 4; a child who misses twice gets the lesson after 2 questions; a struggling child's Big numbers unit gains "Practise with Kuku" and another game; the home screen picks numbers and shows My plan; the tutor step runs and marks itself done; the games library and a plug-in game still work. No page or console errors.

## Team Kenya feedback (Olivia's list)
- **Date:** Dec 3, 2026
- **Goal:** Add everything from the team chat (Nov 11 to Dec 3) without deleting features, and report what contradicts earlier decisions.
- **Prompt:** "add this don't delete anything if it contradicts (eggs etc) (tell what contradicts)", followed by the team chat.
- **What Claude Did:**
  - First launch: no placement quiz; a picture-only start (tap the egg, drag the mango), the welcome video (now about learning on your own, 15 minutes a day), then the first step. Inspire is now **Internalize** everywhere.
  - One path first: stories, games, closet and themes open after 2, 5, 7 and 9 steps; other buttons go under **More**. The Turi's trail button is off the home screen (the page is kept).
  - **Surprise eggs** are back as the one reward system (steps, skills, level-ups, the daily gift): 4 Kenyan eggs, 3 taps to crack, a sticker or outfit, coins and an egg fact. The sticker book is "My egg basket".
  - **15-minute day** for the whole app: off-screen mission at 13 minutes (English then Kiswahili), rest at 15, never mid-lesson; next-day "Did you do your mission?" with badges; grown-ups set 10/15/20/30 or 5 more minutes.
  - **Grown-ups corner:** AI progress story, guestbook and poll, see all lessons (preview, nothing saved), time limit, learning gain per skill. Children get **My lessons** to look back.
  - Stories light up the words on the page (no subtitle box); **My turn** (echo reading); **Sing along**; a different voice for each friend; the giraffe is **Kazi**; 3 Kenyan themes first; game clock at 75% (more time).
  - Stricter mastery (3 days) and a 5-question "show me first" check (4 of 5 skips the lesson only). `tools/simulate.mjs` and SIMULATION.md updated.
  - Audio in 64 small pieces (`tools/split-audio.py`), loaded only when needed; the service worker caches them.
  - Tested in a headless browser: first launch, eggs, unlocks, the 15-minute day, stories, preview, grown-ups corner, audio pieces, adaptive checks and the games library; no console errors.

## Family view (parent charts)
- **Date:** Dec 3, 2026
- **Goal:** A parent view that shows each child's progress and learning gaps in graphs, and looks good.
- **Prompt:** "make a parent view that shows their student/s progress and learning gaps in graphs etc and other stuff (make it visually appealling)"
- **What Claude Did:**
  - New page `somo2/parent/`: a sunset hero with a progress ring, six week tiles, the path map by stage (Mbegu to Matunda), learning gaps with things to try at home (English and Kiswahili), mistakes that come back, a strengths web, minutes and answers for 14 days (15-minute goal line), growth over time, every skill (numbers and reading), learning gain, the progress story and certificates. Works on phones, in dark mode, offline (added to `sw.js`).
  - Several children: every child saved on the phone shows as a tab. Another phone adds a child with the private family link ("Copy family link"); it is read-only.
  - `somo-progress` (version 7): the `family` action now also returns learning fields from the saved state (no account details, keys or chats).
  - The app now keeps minutes per day in its history, and the Grown-ups corner has a "Family view" button.
  - Note: on Nov 12 the team removed the parent view. This brings a family view back as its own page; the child's screens are unchanged.
  - Tested in a headless browser with two sample children on a desktop and a phone (Pixel 7): no page errors, no sideways scrolling.

## Landscape layout (phone held sideways)
- **Date:** Dec 7, 2026
- **Goal:** Make the app itself work when the phone is turned sideways, instead of a narrow upright strip with dark bars.
- **Prompt:** "Make a landscape for the actual app itself."
- **What Claude Did:**
  - When the phone is sideways and no canvas game is running, the stage becomes wide (360 units tall, as wide as the phone allows, up to 780). Everything is bigger and easier to read than the old strip.
  - Home: buttons on the left, the path map on the right; the map scrolls on its own and stays in view.
  - Lessons: the picture on the left; the friend's words, the answers and Next on the right.
  - Other screens (skill page, welcome video, menus) stay one column, centred.
  - Canvas games stay upright, because they are drawn for a tall screen. The app switches back to wide when the game ends, and follows the phone when it is turned.
  - Offline cache bumped to `somo-shell-v7` so phones pick up the change.
  - Tested in a headless browser at 915×412 and 740×360 (sideways) and 412×915 (upright): home, lesson, skill page, video, a game, and turning the phone both ways. No page or console errors, no sideways scrolling.

## Landscape home: menu bar on top, one thing at a time
- **Date:** Dec 7, 2026
- **Goal:** Make the sideways home screen neater, like Duolingo on a computer: a menu bar along the top, then scroll down to the map.
- **Prompt:** "can you make arrange the things in such a way that its neater and less cluttered? like they just see one thing at a time? maybe you could just have a menu bar at the top of the screen so when people scroll down, they can see the map and start learning. like in duolingo when its on desktop"
- **What Claude Did:**
  - Sideways only (`landHome()`): a slim bar stays at the top while scrolling, with the logo, then Games, Stories, Tracing, Basket, Closet, Teacher, More and Finish (each a picture with a short name), then coins and the level.
  - Below the bar, the first screen shows only Kuku's message, the big Continue button and today's plan, with a "My path" arrow.
  - Scrolling down (or tapping the arrow) shows "My path": the Numbers/Reading switch and the map, centred.
  - The bar holds the same buttons as before, so the unlock order is unchanged (a new child sees only Basket, Teacher, More and Finish).
  - On smaller phones the bar is tighter and the level shows only its picture. Turning the phone redraws the home screen without Kuku speaking again.
  - Offline cache bumped to `somo-shell-v8`.
  - Tested in a headless browser at 915×412 and 667×375: every bar button opens its screen, Continue starts the lesson, turning the phone both ways, starting a game and coming back, and a new child. No page or console errors, no sideways scrolling.
