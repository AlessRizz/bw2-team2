# EventHub

Piattaforma full stack per trovare e prenotare eventi e per pubblicarli come organizzatore. Sviluppata in gruppo durante la Build Week 2.

[Apri la demo su Render](https://eventhub-f0hb.onrender.com/) · [Avvio locale](#avvio-locale) · [Guida al deploy](RENDER_DEPLOY.md)

I prezzi sono illustrativi e le prenotazioni non elaborano pagamenti. I moduli newsletter e contatti simulano l'interazione senza iscrizioni o invii reali.

## Cosa fa

- **Visitatori:** esplorano gli eventi per categoria, data e località, cercano per testo e consultano i dettagli.
- **Partecipanti:** prenotano posti e ritrovano le iscrizioni nella dashboard.
- **Organizzatori:** creano e aggiornano i propri eventi e gestiscono le iscrizioni ricevute.

Il frontend ([`front/`](front/)) usa React, Vite, React Router e Bootstrap con Sass. Il backend ([`backend/`](backend/)) espone un'API REST Express su Node.js con autenticazione JWT e permessi per ruolo. PostgreSQL conserva i dati di utenti, eventi e iscrizioni; le prenotazioni aggiornano la disponibilità dei posti.

## Avvio locale

Servono **Node.js 24 LTS**, npm e un'istanza PostgreSQL. Crea un database vuoto chiamato `eventhub` e assegna al ruolo di connessione i permessi di creare tabelle. Usa un database dedicato: **in modalità `development` i seed possono svuotare le tabelle a ogni avvio**. Il server crea le tabelle automaticamente; per un primo avvio non serve eseguire SQL a mano.

```bash
git clone https://github.com/joxDev12/bw2-team2.git
cd bw2-team2/backend
npm ci
cp .env.example .env
```

Nel file `backend/.env`, imposta le credenziali del database locale (`DB_USER` e `DB_PASS`), la password dell'admin locale (`ADMIN_PASSWORD`) e un segreto JWT. Per generarne uno:

```bash
node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))'
```

Copia il valore in `JWT_SECRET`, poi esegui `npm start` in `backend/`. La verifica rapida è [`GET /health`](http://localhost:3000/health); l'API risponde su `http://localhost:3000/api`.

Da un secondo terminale, nella radice di `bw2-team2`:

```bash
cd front
npm ci
cp .env.example .env
npm run build-css
npm run dev
```

Apri [`http://localhost:5173`](http://localhost:5173) e prova il catalogo eventi. Per una build di produzione: `npm run build-css && npm run build` da `front/`. Per provare il backend, consulta il [riferimento API e la collezione Postman](backend/API.md).

## Team e contributi

Progetto di [Ievgeniia](https://github.com/Ievgeniia23), [Santi](https://github.com/santie96), [Alessandro](https://github.com/AlessRizz) e [Giorgio](https://github.com/joxDev12). Tra i contributi di Giorgio figurano la [homepage React e la sezione hero](https://github.com/joxDev12/bw2-team2/commit/f29733d88bc4a2f1255b633607267d1d1a8ea1ca) e la [guida al deploy su Render](https://github.com/joxDev12/bw2-team2/commit/a72b39f0bbf39dde7a5a273a6c271314e623f09c).

La [documentazione originale del gruppo](README/README.md) e la [scaletta](README/scaletta_progetto_EventHub.txt) sono conservate come materiali della Build Week.
