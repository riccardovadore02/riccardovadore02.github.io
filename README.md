# riccardovadore02.github.io

Sito portfolio statico (HTML, CSS, JS, nessuna build).

## Struttura
- `index.html` – pagine e testi (IT/EN)
- `projects.js` – elenco progetti: titolo, descrizione, immagini, anno, corso, link GitHub
- `app.js` – filtri, ricerca, lingua, lightbox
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

Se lo username è diverso, cambia `GITHUB_BASE` in `projects.js` e il link GitHub in `index.html`.

## Tesi triennale
Carica il PDF in `docs/Tesi_Triennale_Riccardo_Vadore.pdf`. I bottoni "Leggi la tesi" (Formazione e Progetti) compaiono da soli quando il file esiste.
