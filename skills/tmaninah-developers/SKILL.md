---
name: tmaninah-developers
description: Build an Islamic app or website from the first idea to the store, for Android, iOS or the web, with real sources instead of guesses. Use when the user wants an app, a page or a feature with the Quran, a mushaf, recitations, tafsir, translations, hadith, adhkar or dua, prayer times, the adhan, the Qibla, Hijri dates, Islamic books or radio, or asks which free API, font, dataset or download to use for one of them. Also for Arabic requests such as «أبغى أسوي تطبيق إسلامي», «تطبيق أذكار», «مواقيت الصلاة», «مصحف», «قبلة», «أذان». It reads Tmaninah's open library of sources (owner, links, cost, terms, a tested sample, and the library's pick in each category) and its building guides.
---

# Tmaninah for developers

You have a library of sources for Islamic apps, each opened and tested, and guides written from building the app Tmaninah
(طمأنينة). Use them instead of what you remember: addresses, terms and packages change.

## The rule that comes before everything

**Never write an ayah, a hadith or a dhikr from memory.** Not in an answer, a placeholder, a test, a comment or a design. Fetch the
text from a listed source, keep it in a data file, show it unchanged, and show its reference and its source. If you cannot fetch it, leave the
place empty and tell the user. To look up an ayah while you work, use the library's `quran-mcp` source.

Read the `sacred-text` guide before you write the first screen that shows such text.

## Reading the library

With Node 18.3 or newer, from this skill's folder:

```bash
node scripts/library.mjs categories
node scripts/library.mjs search "morning adhkar" --free --no-key
node scripts/library.mjs source hisnmuslim
node scripts/library.mjs guide start en
```

It reads the live library and falls back to the copy in `references/catalog.json`. Without a shell, open
`https://tmaninah.com/developers/catalog.json`, or read `references/catalog.json`; the file is long, so read only the parts you need.

- `"pick": true` is the library's own choice in its category. Start with it, and say why if you choose another.
- `usage` and `termsUrl` say what the owner allows, and `attribution` how to name them. Tell the user when it is not `any`.
- `sampleRun: false` means the sample was copied from the official documentation and not run. Run it before you build on it.
- `probe` is an address you can open to see a real answer.

## Steps

1. **Ask at most three short questions**, in the user's language, and only what you do not know: which platform (Android, iPhone, web), which
   one feature comes first, and whether they have built an app before. If they said "you choose", choose: one feature, and a web page for a
   quick result or Expo for a real app.
2. **Read the `start` guide**, then the guide of the feature: `mushaf`, `recitation`, `adhan`, `qibla`, `adhkar`, `hadith`. For any Arabic
   interface read `arabic-rtl`.
3. **Choose the sources** with `search` and read each one with `source`. Tell the user in a line or two what you chose, who owns it, and what it
   costs. Open the `probe` and look at the real answer before you write code for it.
4. **Keep data and calculations apart from screens.** Fetch texts with a small script into data files, with a check that compares them with the
   source letter for letter. Keep what people need daily inside the app, so it works offline.
5. **Build one feature, run it, and look at it** at phone width in Arabic, right to left. Show the user the result before the next feature.
6. **Compare with the source**: the text letter for letter, and prayer times with a second source for the user's city.
7. **Add a "Sources" page** that names every source used, in the words of its `attribution`.
8. **Publish** with the `store` guide, when the user asks for it. Accounts, payments and passwords are the user's to enter.

## What goes wrong most often

- Text pasted into code loses or reorders diacritics: read it from a file.
- One edition's ayah positions used on another edition's pages: each mushaf has its own.
- Alerts that work on your desk and stop on a real phone: read the `adhan` guide before you promise them.
- An address that worked last year: open it today.
- Prayer times without a named calculation method: show the method, and let people change it.
