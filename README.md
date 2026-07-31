# ATELIER Essential Wear

Storefront multilingue per T-shirt e polo, costruito con React, TypeScript e Vite.
La lingua iniziale è l'arabo marocchino; sono disponibili anche francese, inglese,
spagnolo e italiano.

## Avvio locale

```bash
npm install
npm run dev
```

## Verifica e build

```bash
npm run build
npm run preview
```

## Deploy

### Vercel

Importa il repository GitHub in Vercel. `vercel.json` contiene già la configurazione:

- Build command: `npm run build`
- Output directory: `dist`

Non sono necessarie variabili d'ambiente.

### GitHub

```bash
git init
git add .
git commit -m "Initial ATELIER storefront"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

## Pannello amministratore

L'accesso nascosto si trova accanto alla Partita IVA nel footer.

- Password demo: `ADMIN`
- Prodotti, immagini e ordini sono memorizzati nel browser tramite `localStorage`.
- Il checkout non incassa pagamenti: invia l'ordine e mostra la conferma di ricontatto.

Per condividere catalogo e ordini fra dispositivi o utenti diversi sarà necessario
collegare un database e sostituire la password lato client con autenticazione server.

## SEO

Sono inclusi favicon, manifest, metadati arabi per il Marocco, Open Graph,
dati strutturati, `robots.txt` e sitemap. Dopo aver collegato il dominio definitivo,
aggiorna l'indirizzo presente in `public/robots.txt` e `public/sitemap.xml`.
