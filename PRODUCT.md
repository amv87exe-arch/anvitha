<!-- impeccable:product-schema 1 -->
# Anvitha's Study Corner

## Platform
web (single static site, opened from disk or a local server; laptop, tablet and phone)

## What it is
A home-tutoring web app for Anvitha (born 2018), who has been in primary school in Forlì, Italy since 2023 and moves back to Bengaluru in April 2027. Every one of its seven lines (Maths, Kannada, Hindi, Science, General Knowledge, English and Social Studies / EVS) has a Class 3 set and a Class 4 set based on ICSE (CISCE) primary themes, with a per-line Class switch.

## Who uses it
- **Anvitha (8):** speaks some Kannada and Hindi at home but cannot read or write either script. Reads English. Uses it alone sometimes and with a parent beside her other times. Touch and mouse.
- **Parent (teacher):** not a trained teacher. Needs an ICSE-primary reference, clear Class 4 practice themes, what Anvitha has covered, where she is weak, and what to teach in each session.

## Jobs
1. Child: learn and practise one short topic (10–20 minutes) with immediate, joyful feedback; hear Kannada/Hindi pronounced; trace letters.
2. Parent: see progress per skill, weak spots, the Class 3 and Class 4 syllabus for every line, and follow a 16-week core plan with a flexible extension rotation.

## Constraints
- No backend, no accounts, no build step: plain HTML/CSS/JS, state in localStorage.
- Progress survives ordinary app updates. When lesson or quiz material changes, increment only that station's revision in `main.js`; its score resets while stars, streak and other lesson progress remain.
- Works offline from file://. Speech uses the browser's speech synthesis (Edge has Kannada/Hindi voices).
- Indic scripts must render large and clear (Noto Sans Kannada / Devanagari fallback to system).
- Child-safe: no external links, no ads, no tracking.

## Tone
Warm, encouraging, never babyish (she is 8, not 4). Clear instructions in English with the target-language word alongside. Rewards feel earned.

## Non-goals
Not a substitute for the Bengaluru school's prescribed textbooks or exact chapter sequence; GK is age-appropriate enrichment rather than a fixed ICSE syllabus; not a multi-child platform.
