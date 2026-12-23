# GPS MC Town Sadiqabad — Meridian

Independent, accessible editorial website concept for Ayamil Coders' school portfolio. This is not an official institution website, does not accept applications or payments, and has no tracking or collection of student data.

## Live concept
[Open GPS MC Town Sadiqabad](https://ayamilcodersdev.github.io/school_websites/gps_mc_town_sadiqabad/)

## Evidence and scope
- [Punjab PMIU official public monitoring entry, 11 March 2026](https://openpunjab.pesrp.edu.pk/schools/home/school_visit_detail/4243342): identifies GPS MC Town Sadiqabad, EMIS 31340687, primary level, Sadiqabad tehsil, Rahim Yar Khan district.
- [Punjab Education Foundation district list](https://www.pef.edu.pk/pdf/Ad/PSRPIII/Distirctswiselists_III/RAHIMYARKHAN.pdf#page=4): matching institution name and EMIS code. Does not establish current operator or program participation.
- Search conducted 23 December 2026; no attributable standalone official school site established. Exact street address, telephone, dates, current schedules, fees, staff and operational details omitted as unverified.

Home-learning activities, family questions, preparation checklists and visit guides are generic original editorial suggestions, not official school policies. The abstract, original compass SVG illustrations are not maps, campus pictures, or logos.

## Page map (7 sections per page)
1. Overview: public identity, content trail, family questions, learning ideas, boundaries, next steps.
2. Identity: name, administrative context, corroboration, date, question planning, evidence.
3. Learning: read, count, notice, create, routine, support.
4. Families: level, daily routine, materials, learning support, communication, notes.
5. Preparation: private local checklist, no submission, costs, visit and follow-up prompts.
6. Visit guide: destination, timing, purpose, privacy, decisions, follow-up.
7. Sources: PMIU, PEF, limitations, editorial distinction, original visuals, disclosure.

All 49 sections are static HTML and readable without JavaScript. Navigation has native disclosure on small screens, optional focus trap, Escape and reading-progress enhancement, lightweight diagram motion with reduced-motion support, and CSS print formatting. Tailwind CSS 4.1.18 compiled locally; no CDN/compiler, JS frameworks, backend, API keys or third-party media required at runtime.

## Run locally
From repository root `python3 -m http.server 8000`, then open `http://localhost:8000/gps_mc_town_sadiqabad/`.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).

## Verification · 23 December 2026
31 local Chromium checks passed: every page at 320, 390, 768 and 1440 CSS px (28 viewport/page combinations), 2 no-JS reading/navigation checks, and 1 default-motion/progress check. Includes keyboard Escape and focus, no horizontal overflow, 49 section checks, SVG bounding box alignment and preparation checklist. Actual mobile/desktop screenshot review corrected a rotated SVG and symbol glyph before the final run.

To rebuild CSS from repository root: `npm ci`, then `npx @tailwindcss/cli@4.1.18 -i gps_mc_town_sadiqabad/src/tailwind.css -o gps_mc_town_sadiqabad/style.css --minify`.
