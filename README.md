## Dojo Manager Monorepo

Monorepo per la gestione di palestre/dojo (judo e altri sport), con:

- **Frontend**: applicazione Next.js (React + TypeScript) deployabile su Vercel.
- **Backend**: API REST/JSON in Node.js + TypeScript, deployabili su Vercel come progetto separato.
- **Database**: PostgreSQL su Neon, accessibile tramite Prisma e condiviso tra frontend (SSR/API) e backend.

### Struttura

- `apps/frontend`: frontend pubblico (Next.js).
- `apps/backend`: backend/API (Node + TypeScript).
- `packages/db`: client Prisma e schema condiviso per il database Neon.

### Deploy

- **Vercel**: configurare due progetti, uno puntato a `apps/frontend`, uno a `apps/backend`, entrambi con le stesse variabili d'ambiente per l'accesso a Neon.
- **Neon**: creare un database PostgreSQL e impostare la connection string in una variabile d'ambiente `DATABASE_URL`.

