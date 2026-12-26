# riccardovadore02.github.io

Sito portfolio statico (HTML, CSS, JS, nessuna build).

## Struttura
- `index.html` – pagina unica e testi (IT/EN); le voci del menu scorrono alle sezioni
- `projects.js` – elenco progetti: titolo, descrizione, immagini, anno, corso, link GitHub
- `app.js` – filtri, ricerca, lingua, menu per telefono, animazioni, immagini ingrandite
- `charts.js` + `curves.js` – grafici interattivi dei progetti in evidenza e loro dati (letti dai report)
- `decor.js` – decorazioni: pad e piste attorno alla foto, catena di ricezione animata in apertura, disegni di sfondo delle sezioni
- `fonts/` – carattere Archivo (licenza OFL)
- `style.css` – stile
- `img/` – immagini (webp) e foto

## Aggiungere un progetto
Copia un blocco in `projects.js`, cambia testi e immagini, metti la foto in `img/`.
Il campo `repo` è il percorso dopo `GITHUB_BASE` (es. `aicd-labs/tree/main/lab1-current-mirrors`).

## Pubblicazione (GitHub Pages)
1. Crea il repository pubblico `riccardovadore02.github.io` (il nome deve essere `<username>.github.io`).
2. Carica tutti i file di questa cartella nella radice del repository (Add file → Upload files → Commit).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)` → Save.
4. Dopo 1–2 minuti il sito è su `https://riccardovadore02.github.io`.

## Progetti in evidenza
Cambia l'elenco `FEATURED` in fondo a `projects.js` (id dei progetti).

## CV e anteprima dei link
- CV: sostituisci `docs/CV_Riccardo_Vadore.pdf` tenendo lo stesso nome.
- Anteprima (LinkedIn, WhatsApp): `img/og-preview.png`, 1200×630, e i tag `og:` in `index.html`.

Se lo username è diverso, cambia `GITHUB_BASE` in `projects.js` e il link GitHub in `index.html`.

## Tesi triennale
Il PDF è `docs/Tesi_Triennale_Riccardo_Vadore.pdf`.
