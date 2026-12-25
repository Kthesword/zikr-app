# Zikr

A bold, full-bleed azkar app built with Expo — no cards, no frames, just colour and type.

| Category | Colour | When |
| --- | --- | --- |
| **Salat** — أذكار الصلاة | green | after every prayer |
| **Morning** — أذكار الصباح | amber → magenta | after Fajr |
| **Evening** — أذكار المساء | pink → violet | after Asr |
| **Sleep** — أذكار النوم | navy → black | before sleeping |

- Collapsible sidebar rail (tap ☰) to switch category; the background cross-fades to that category's colours.
- One dhikr per page: swipe, tap the segment bar to jump, or use the arrows.
- Big counter: tap to count (with haptics), hold to reset. Finishing a dhikr auto-advances.
- Progress is saved on the device and resets every day. Opens on a sensible category for the time of day.
- Settings (gear in the sidebar): text sizes for the azkar and for the notes, bold azkar, show or hide the meaning and source, vibration, auto-advance, language, and reset all counts.
- Interface language: English or Arabic (button above the star in the sidebar). Arabic mirrors the layout to right-to-left. The azkar themselves always stay in Arabic.

## Run in Expo Go

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). Requires an Expo Go build that supports SDK 58.

## Content

All texts live in `src/data/azkar.ts` with counts and hadith sources. Please have the Arabic reviewed by someone qualified before publishing.

## Release & updates

See [RELEASING.md](RELEASING.md) for sharing an APK, publishing to Google Play and the automatic update pipeline.

## Icon

`scripts/make_icons.py` regenerates every icon in `assets/` (needs Python + Pillow): `python scripts/make_icons.py assets`.

## Website & privacy

- Home page: https://kthesword.github.io/zikr-app/
- Privacy policy: https://kthesword.github.io/zikr-app/privacy-policy.html

Both are served by GitHub Pages from `docs/` on `main`.

## License

[MIT](LICENSE)
