# Countries Dashboard

Small app that shows a countries dashboard using the REST Countries API, with a simple (mock) auth flow.

## Features
- Mock signup/login + protected dashboard
- Countries table with search, sorting, pagination
- Country details modal

## Tech
- Next.js (TypeScript) + Tailwind CSS + shadcn/ui
- Data: REST Countries API (`https://restcountries.com`)

## Run locally
### Prerequisites
- Node.js 18+

### Install & start
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### Build & run (production)
```bash
npm run build
npm run start
```
