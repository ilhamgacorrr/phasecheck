# PhaseCheck 🔊

Speaker phase checker — 2 phones, real-time.

## How it works
- **HP 01** (`/output`) → Play a click signal through your speaker
- **HP 02** (`/checker`) → Mic listens, detects if phase is correct
- 🟢 Green lamp = In-phase (wiring correct)
- 🔴 Red lamp = Out-of-phase (wiring reversed)

---

## Run locally (Termux / VPS)

```bash
# Clone / copy files
cd phasecheck

# Install dependencies
npm install

# Start server
npm start
# → running at http://localhost:3000
```

Access from other phone on same WiFi:
```
http://<IP-kamu>:3000
```

---

## Deploy ke Vercel

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Login
```bash
vercel login
```

### 3. Deploy
```bash
vercel
# ikuti prompt, pilih defaults semua
```

### 4. Production deploy
```bash
vercel --prod
```

URL akan seperti: `https://phasecheck-xxx.vercel.app`

---

## File structure
```
phasecheck/
├── server.js          # Express backend
├── package.json
├── vercel.json        # Vercel config
└── public/
    ├── index.html     # Landing page
    ├── output.html    # HP 01 — play click
    └── checker.html   # HP 02 — detect phase
```

---

## Tips penggunaan
1. Volume HP 01 set ke Max
2. Tempelkan kedua HP berhadapan (jarak 10-30cm)
3. Gunakan mode Auto Loop di HP 01 untuk deteksi berulang
4. Matikan noise suppression jika bisa (sudah dinonaktifkan di kode)
# phasecheck
# phasecheck
