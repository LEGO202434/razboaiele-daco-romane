# Războaiele daco-romane (101–102 și 105–106)

Un film 3D derulat cu scroll, urmat de o lecție completă pentru elevi.

## Două feluri de a-l deschide

**1. Doar site-ul (fără server):** dublu-clic pe `index.html`. Merge filmul, lecția și testul, dar rezultatele testului nu se salvează.

**2. Cu back end și bază de date:** pe calculator, în acest folder, rulează:

```
npm start
```

Apoi deschide adresa afișată:
- pe calculator: `http://localhost:8765`
- pe telefon (același Wi‑Fi): adresa `http://192.168…:8765` afișată de server

Elevii își pot salva rezultatul la test cu numele lor, iar secțiunea **Clasamentul clasei** arată primele 10 rezultate, media clasei și cea mai grea întrebare. Oprești serverul cu `Ctrl+C`.

Ai nevoie doar de Node.js 22.5 sau mai nou. Nu trebuie instalat nimic altceva: baza de date SQLite e inclusă în Node.

## Cum e făcut

| Parte | Unde | Ce face |
|---|---|---|
| Front end | `index.html`, `css/`, `js/app.js` (cod sursă în `src/`) | Filmul 3D, lecția, testul, clasamentul |
| Back end | `server/server.mjs` | Servește site-ul și API-ul `/api/…` |
| Bază de date | `server/db.mjs` → fișierul `data/site.db` | Tabelele `results` (nume, scor, dată) și `answers` (fiecare răspuns) |

API:
- `GET /api/health`: arată dacă serverul merge.
- `POST /api/results` cu `{ "name": "Ana", "answers": [10 numere] }`: salvează un rezultat. Scorul îl calculează serverul, nu browserul.
- `GET /api/results?limit=10`: întoarce clasamentul și statisticile.

Protecții:
- nume validate (2–40 de caractere);
- maximum 10 salvări pe minut de la aceeași adresă;
- serverul livrează doar fișierele site-ului, nu și codul sau baza de date.

Ca să ștergi toate rezultatele: oprește serverul și șterge folderul `data/`.

## Pentru dezvoltare

- `npm run build`: reconstruiește `js/app.js`, `css/style.css` și `index.html` din `src/`.
- `tools/`: testele automate. Ele verifică funcționarea prin `file://`, contrastul și capturile.
- `research.md`: sursele pentru fiecare afirmație istorică.
- `review.md`: notele pe scene.


## Online (GitHub Pages)

Site-ul este online la https://lego202434.github.io/razboaiele-daco-romane/ . Acolo nu există server, așa că rezultatele testului se salvează în browser (localStorage), doar pe dispozitivul elevului. Pentru un clasament comun al clasei, pornește serverul cu `npm start`.
