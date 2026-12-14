# Spring 2027 staff walkthrough

Local only. Synthetic accounts. No live roster write, no real student import, and no cohort release.

## Open it

Double-click `Start Hokulani Walkthrough.command` in this folder. It starts the local server on port 8765 when that port is free, then opens the instructor and student pages.

From this folder, after `npm ci`, the same server can be started by hand:

```bash
npm run build
npm run walkthrough
```

Then open:

- Instructor: http://127.0.0.1:8765/lesson-quiz/admin-v2/index.html
- Student: http://127.0.0.1:8765/lesson-quiz/index.html

On the instructor page choose **Spring walkthrough**. That loads three synthetic students and the spring lessons in course order. Technology stays instructor-led and has no test. **Preview as student** opens the student dashboard for that cohort. Refresh reloads the local walkthrough records and does not open the live Google workbook.

On the student page the synthetic sign-in works only on this computer, and only while this server is running:

- `synthetic.student` / `walkthrough`
- `synthetic.two` / `walkthrough`
- `synthetic.three` / `walkthrough`

The password is not an account on the live site. On this computer, a failed walkthrough sign-in stays here. It is not sent to the live student service.

## Saved walkthrough results

A scored staff copy is stored for these three accounts only. The record is lesson, PRE or POST, score count, and time. It is a private file outside the site. It has no item text and no answer key. The live Apps Script and the live workbook are not called.

The seed is:

- `synthetic.student`: PRE submitted for 03 and 05
- `synthetic.two`: PRE submitted for 03
- `synthetic.three`: nothing yet

**Reset walkthrough data** on the instructor page restores that seed.

Student Course and Tests show PRE Submitted after a staff copy is scored. The count is shown with that status. **Back to course** returns to the same signed-in synthetic session. Instructor Results, Missing work, Attempts, and Overview read the same records.

## Roster CSV

On Roster, paste or choose a CSV: `username,email,password`. Preview shows accepted rows, duplicate usernames, duplicate emails, and rejected lines. In the walkthrough the add button stays off. Nothing is written.

## Tests

Tests on the student page open a staff copy from this server. PRE and POST use the same private source file. The public site does not contain the items or the keys. The local server scores the copy and shows the count. Lessons 07 and 15 do not score. Other live-scoring holds are listed below.

## What is not cleared for a live score

- 04 Personal Statement: December 2024 instrument. Confirm the version against the newer lesson.
- 07 Ways to Pay: no official key. One source question is struck and is not scored.
- 12 Scientist: confirm the Word and PDF version.
- 15 STEM career: no official key. The work-study aid item has no mark.
- 16 Campus services: confirm the printed key against current campus guidance.
- 17 Early college: confirm the version, and confirm item 4 against the current application forms.

03, 05, 08, and 14 have transcribed official marks for this private walkthrough. They are still not released to a cohort.

Lessons 01, 02, 06, 09, 10, 11, and 13 have no digital staff assessment in the assessment index.

## Lessons and media

Sixteen self-paced lessons open from the course list. Interviews, the career card sort, and What a Scientist Does use the existing lesson pages. The other digital lessons use the spring pack. Goal Setting and Intro to the Internship include Director's captioned videos when this server is running. Transcripts are in `lessons/spring-2027/media/`. Interview Skills shows the third video, with captions, when this server is running. The written transcript remains on the page either way.

Technology for Learning and Internship Work is with the instructor. There is no self-paced page and no test.
