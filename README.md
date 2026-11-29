# AI MSc

Degree repository. Each semester is a submodule under `semesters/`. Each semester holds its courses as submodules.

Live hub: [https://alinikkhah2001.github.io/AI_MSc/](https://alinikkhah2001.github.io/AI_MSc/)

The degree Pages site loads `data/catalog.json`, then fetches each semester’s course catalog so new terms and courses appear without rewriting the shell.

## Semesters

| Semester | Path | Pages |
|---|---|---|
| Fall 2026 | [semesters/MSc_Fall_2026](semesters/MSc_Fall_2026) | [MSc_Fall_2026](https://alinikkhah2001.github.io/MSc_Fall_2026/) |

Fall 2026 courses: Deep Generative Models, Security and Privacy in ML, Machine Learning Theory, and Machine Learning Systems Engineering.

## Clone

```bash
git clone --recurse-submodules https://github.com/AliNikkhah2001/AI_MSc.git
```

If a checkout is missing a nested repository:

```bash
git submodule update --init --recursive
```

## Unified academic theme

All AI MSc course pages share an elite academic classic theme (local OFL Google Fonts, calligraphy drop caps, calendar, work log, homework prep, and study map). See `assets/FONTS.md`.

