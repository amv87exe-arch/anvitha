<!-- impeccable:product-schema 1 -->
# Anvitha's Study Corner

## Platform
web (single static site, opened from disk or a local server; laptop, tablet and phone)

## What it is
A home-tutoring web app for Anvitha (born 2018) who has been in primary school in Forlì, Italy since 2023 and moves back to India in April 2027 to join an ICSE school (Class 3). It covers the three subjects she must catch up on: Maths (ICSE Class 3), Kannada and Hindi (second/third language, beginner level).

## Who uses it
- **Anvitha (8):** speaks some Kannada and Hindi at home but cannot read or write either script. Reads English. Uses it alone sometimes and with a parent beside her other times. Touch and mouse.
- **Parent (teacher):** not a trained teacher. Needs to know exactly what the ICSE Class 3 syllabus expects, what Anvitha has covered, where she is weak, and what to teach in each session.

## Jobs
1. Child: learn and practise one short topic (10–20 minutes) with immediate, joyful feedback; hear Kannada/Hindi pronounced; trace letters.
2. Parent: see chapter-by-chapter ICSE Class 3 coverage, progress per skill, weak spots, and follow a 16-week plan (Dec 2026 – Apr 2027).

## Constraints
- No backend, no accounts, no build step: plain HTML/CSS/JS, state in localStorage.
- Works offline from file://. Speech uses the browser's speech synthesis (Edge has Kannada/Hindi voices).
- Indic scripts must render large and clear (Noto Sans Kannada / Devanagari fallback to system).
- Child-safe: no external links, no ads, no tracking.

## Tone
Warm, encouraging, never babyish (she is 8, not 4). Clear instructions in English with the target-language word alongside. Rewards feel earned.

## Non-goals
Not a full school curriculum for EVS/English/Science; not a multi-child platform.
