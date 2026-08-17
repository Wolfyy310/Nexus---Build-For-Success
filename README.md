# NEXUS — Közösségi Landing Page

A NEXUS Discord-közösség landing oldala. Tiszta **React 19 + Vite 8 + Tailwind CSS v4** alapokon — semmilyen Lovable-függőség vagy platform-specifikus varázslat nélkül. Bármelyik statikus hosztingon (Cloudflare Pages, Netlify, Vercel) módosítás nélkül elindítható.

## Tech stack

- **React 19** + **React Router 8** (kliens-oldali routing, `/` + 404 fallback)
- **Vite 8** (build eszköz, natív TS-path feloldással)
- **Tailwind CSS v4** (CSS-first konfiguráció, `src/styles/index.css`-ben)
- **TypeScript** (strict mode)
- **ESLint + Prettier** (kódminőség)

Nincs backend, nincs adatbázis, nincs API — teljesen statikus oldal.

## Előfeltételek

- Node.js **20.19+** (lásd `.nvmrc`) — `nvm use` automatikusan a helyes verziót választja
- npm (a projekt npm-mel lett tesztelve; yarn/pnpm/bun is működik, de a dokumentáció npm parancsokat mutat)

## 1. Indítás — fejlesztői szerver

```bash
npm install
npm run dev
```

Ez elindítja a Vite dev szervert a `http://localhost:5173` címen, forró újratöltéssel.

## 2. Build — éles verzió

```bash
npm run build
```

Ez lefuttatja a TypeScript típusellenőrzést (`tsc`), majd a Vite production buildet. Az eredmény a **`dist/`** mappában jön létre — ez a mappa az, amit egy statikus hostingra fel kell tölteni.

A build helyben tesztelhető:

```bash
npm run preview
```

→ `http://localhost:4173`

Egyéb hasznos parancsok:

```bash
npm run lint        # ESLint ellenőrzés
npm run format       # Prettier automatikus formázás
npm run typecheck    # csak TypeScript ellenőrzés, build nélkül
```

## 3. Publikálás (Deployment)

Minden alábbi platformon ugyanaz a két beállítás számít:

| Beállítás | Érték |
|---|---|
| **Build command** | `npm run build` |
| **Output / publish directory** | `dist` |

### Cloudflare Pages

**Dashboardból:** Workers & Pages → Create → Pages → Connect to Git → válaszd ki a repót → Build command: `npm run build`, Output directory: `dist`.

**CLI-ből** (a mellékelt `wrangler.toml` miatt egyetlen paranccsal):
```bash
npm run build
npx wrangler pages deploy dist
```

### Netlify

**Dashboardból:** Add new site → Import an existing project → Build command: `npm run build`, Publish directory: `dist`.

**CLI-ből:**
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

A mellékelt `public/_redirects` fájl gondoskodik róla, hogy a kliens-oldali routing (pl. a 404 oldal) frissítéskor is működjön.

### Vercel

**Dashboardból:** Import Project → a `vercel.json` miatt Vercel automatikusan felismeri a build parancsot és a kimeneti mappát, nincs teendő.

**CLI-ből:**
```bash
npx vercel --prod
```

## 4. Környezeti változók

A projektnek **nincs szüksége backend API-kulcsra vagy titkos adatra** — nincs szerver, nincs adatbázis-kapcsolat.

Egyetlen, **opcionális** változót használ:

| Változó | Célja | Alapérték |
|---|---|---|
| `VITE_SITE_URL` | A `index.html`-ben a canonical link és az Open Graph / Twitter Card URL-ek generálásához (pl. `https://nexus-community.example`) | lásd `.env` |

Ha nem állítod be, a build akkor is hibátlanul lefut — a közösségimédia-megosztási előnézetek ilyenkor relatív URL-eket kapnak, amit a legtöbb platform helyesen kezel. **Élesítés előtt érdemes átírni** a valós domainre — vagy a `.env` fájlban, vagy a hosting platform "Environment Variables" beállításában (mindhárom platform dashboardján elérhető).

## Mi változott a Lovable-verzióhoz képest

- Eltávolítva: `@lovable.dev/vite-tanstack-config`, a teljes TanStack Start / Nitro SSR-réteg, a Lovable hibariportáló kód, a `.lovable/` mappa, a Lovable git-sync `AGENTS.md`, a Lovable CDN-re mutató OG-kép és a `bunfig.toml` Lovable-allowlist.
- **Architektúra:** a TanStack Start (szerver-oldali renderelő keretrendszer) helyett tiszta kliens-oldali Vite + React SPA — ez felel meg a "tiszta React + Vite + Tailwind" célnak, és ez a legegyszerűbben hosztolható statikus fájlként bármelyik célplatformon.
- **Hibás kép javítva:** a hero kép egy Lovable-belső proxy-útvonalra (`.asset.json`) mutatott, ami a Lovable platformon kívül nem töltődött volna be. Most közvetlenül a helyi, optimalizált képfájlt importálja.
- **Kép-optimalizálás:** a hero kép WebP formátumban (~43 KB, az eredeti 1,17 MB PNG helyett) + PNG fallback `<picture>` elemben, `fetchpriority="high"` az LCP-hez.
- **Függőségek:** a teljes, sehol nem használt shadcn/ui komponenskönyvtár és a hozzá tartozó nehéz csomagok (react-hook-form, recharts, embla-carousel, date-fns stb.) eltávolítva — ~180 helyett csak a ténylegesen használt csomagok.
- **SEO:** valós title/description (a "test" placeholder helyett), helyi OG-kép, JSON-LD, favicon-készlet (SVG + ICO + PNG méretek), `robots.txt`.
- **Biztonság:** egy valós npm audit figyelmeztetést (react-router CSRF advisory) is javítottam a router-csomag cseréjével, nem csak dokumentáltam.

## Projektstruktúra

```
├── public/              statikus fájlok (favicon, OG-kép, robots.txt, _redirects)
├── src/
│   ├── assets/          képek (hero WebP + PNG)
│   ├── components/      újrafelhasználható UI-elemek + layout (Header, Footer) + sections
│   ├── lib/              cn() helper, konstansok (Discord invite link)
│   ├── pages/            Home, NotFound
│   ├── styles/           Tailwind + design tokenek
│   ├── App.tsx           router
│   └── main.tsx          belépési pont
├── index.html            SEO meta tagek, favicon linkek
├── vercel.json / wrangler.toml / public/_redirects   deployment konfigurációk
└── vite.config.ts
```
