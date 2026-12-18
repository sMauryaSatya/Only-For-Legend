# Coding Book

Hindi mein coding symbols (brackets, colon, semicolon, quotes, etc.) samjhane wali 8-page PDF guide ka product page. Price: ₹10, payment UPI se.

Static site hai: koi build ya install nahi chahiye.

## Files

| File | Kaam |
|---|---|
| `index.html` | Page ka content |
| `style.css` | Design (light/dark mode dono) |
| `config.js` | **Yahan apna Instagram username daalein** |
| `script.js` | Instagram button ka logic |
| `assets/upi-qr.png` | UPI QR code (₹10 pehle se bhara) |

## Setup

1. `config.js` kholein aur `instagram: ""` mein apna username likhein (bina `@` ke).
2. UPI ID badalni ho to `index.html` mein `upi://pay?pa=...` wali line aur `assets/upi-qr.png` dono update karein.

## GitHub Pages par live karein

1. GitHub par naya repository banayein (jaise `coding-book`) aur ye saari files upload karein.
2. Repository mein **Settings → Pages** kholein.
3. **Source**: *Deploy from a branch*, **Branch**: `main`, folder `/ (root)` chunein, phir **Save**.
4. 1-2 minute baad site `https://<username>.github.io/coding-book/` par live ho jayegi.

Local mein dekhne ke liye: `python3 -m http.server` chalayein aur `http://localhost:8000` kholein.
