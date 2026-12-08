# Releasing Zikr

How the pieces fit:

| Piece | What it does |
| --- | --- |
| `eas.json` → `share` | Builds an **APK** you can send to anyone (link or file). |
| `eas.json` → `production` | Builds an **AAB** for Google Play. Version code increases automatically. |
| `expo-updates` + channel `production` | Installed apps (Play and shared APKs) download new JS/text/images on launch. |
| `.eas/workflows/deploy-to-production.yml` | On every push to `main`: if only JS/assets changed → publishes an over-the-air update; if native code changed → builds a new AAB and submits it to Play. |
| `.github/workflows/ci.yml` | Typecheck + bundle on every push / PR. |

## One-time setup (≈30 min)

### 1. Expo account and project
```powershell
npm install -g eas-cli
eas login
eas init                 # creates the Expo project, adds extra.eas.projectId to app.json
eas update:configure     # adds updates.url to app.json
```
Commit the `app.json` changes those commands make.

### 2. Put the code on GitHub
Create a repository, push `main`, then in **expo.dev → your project → Project settings → GitHub**
install the Expo GitHub app and connect the repository. From then on every push to `main` runs the deploy workflow.

### 3. First builds
```powershell
eas build -p android --profile share        # APK to share — EAS prints an install link/QR
eas build -p android --profile production   # AAB for Google Play
```
The first build asks to generate an Android keystore — say **yes**; EAS stores it safely.
**Never lose it**: Play only accepts updates signed with the same key (EAS keeps it for you; you can download a backup with `eas credentials`).

### 4. Google Play Console
1. Create a developer account at play.google.com/console (one-time fee) and **Create app** → name *Zikr*, app, free.
2. Fill **Store listing** from `store/listing.md`, upload `store/play-icon-512.png`, `store/feature-graphic-1024x500.png` and 2+ phone screenshots.
3. **Privacy policy URL**: `https://kthesword.github.io/zikr-app/privacy-policy.html` (GitHub Pages serves `docs/` from `main`; edit `docs/privacy-policy.html` and push to change it).
4. Complete **App content**: Data safety, content rating, target audience, ads = no (answers in `store/listing.md`).
5. Allow automatic submissions: create a Google Service Account key (JSON) with access to your app and upload it with
   `eas credentials -p android` → *Google Service Account* (production profile).
6. Submit the first AAB: `eas submit -p android --latest` → it lands on the **Internal testing** track as a draft.
   Roll it out in Play Console, add testers, then promote to Closed → Production when ready.
   (New personal developer accounts must run a closed test with testers for 14 days before Production.)

Once the app is live, change `releaseStatus` in `eas.json` from `draft` to `completed` so automatic submissions roll out without a manual click.

## Day to day

Just commit and push to `main`.

- Changed screens, text, azkar, colours? → an **over-the-air update** is published; users get it the next time they open the app (it applies on the following launch).
- Added a native library or changed `app.json` native settings? → a **new build** is made and submitted to Play automatically. People using the shared APK need the new APK (`eas build -p android --profile share`).

Manual commands if you ever need them:
```powershell
eas update --branch production --environment production --message "fix typo"
eas workflow:run .eas/workflows/deploy-to-production.yml
```

## Before the first upload — check
- [ ] `android.package` in `app.json` (`com.zikrapp.azkar`) is what you want. **It can never change after the first upload.**
- [ ] The Arabic texts in `src/data/azkar.ts` were reviewed.
- [x] Privacy policy is live at https://kthesword.github.io/zikr-app/privacy-policy.html with a contact email.
