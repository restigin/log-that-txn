# Log that txn — local-first PWA (starter scaffold)

This repo contains the starter scaffold for the Log that txn PWA, local-only (IndexedDB via Dexie). It includes a quick-paste SMS parser tuned to your samples.

Quick start (local)

1. Install:
   npm install

2. Dev server:
   npm run dev
   The app will run at http://localhost:5173

Test on your iPhone (private local)
- Option 1: Connect your phone and laptop to the same Wi‑Fi network and open http://<your-machine-ip>:5173 in Safari (run `npm run dev -- --host` if needed).
- Option 2 (private but accessible remotely): use ngrok to expose your local server:
   npm run dev
   ngrok http 5173
  Open the ngrok URL in Safari on your iPhone.

Add to Home Screen (iOS)
1. Open the app URL in Safari.
2. Tap the Share button (square with arrow), scroll down, tap "Add to Home Screen".
3. The app will appear with the label "Log It" and open standalone.

Deploy to Vercel (optional)
1. Push this repo to GitHub (it is already pushed).
2. Sign in to Vercel and import the Git repo. Vercel detects Vite and sets build to `npm run build` and output to `dist`.
3. Every push to main will auto-deploy. Vercel has a free tier suitable for personal PWAs.

Parser improvements
- The parser is currently rule-based and offline. After you provide more SMS samples the parser can be refined.

Security & backup
- Export: you can export the full DB as JSON (built-in exporter).
- If you'd like encrypted backups, I can add client-side AES encryption with a passphrase.

LICENSE:
MIT License

Copyright (c) 2026 restigin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
