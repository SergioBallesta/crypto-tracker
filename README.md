# ◈ CRYP.TO — Crypto Price Tracker

[![Deploy with Vercel](https://vercel.com/button)](https://crypto-tracker-rho-khaki.vercel.app)

A minimalist, terminal-inspired cryptocurrency tracker with real-time prices, portfolio management, and sparkline charts.

Built with **React 18 + TypeScript + Vite + Recharts** — powered by [CoinGecko API](https://www.coingecko.com/en/api).

---

## ✨ Features

- **Real-time Market Data** — Top 50 cryptocurrencies by market cap with live prices
- **Multi-currency** — Switch between USD, EUR, and GBP instantly
- **Sparkline Charts** — 7-day mini charts for each coin (via Recharts)
- **Search** — Filter coins by name or symbol
- **Favorites** — Star coins and track them in a dedicated tab (persisted in localStorage)
- **Portfolio Tracker** — Add positions with quantity + buy price, see total value, ROI, P/L, and allocation breakdown
- **Auto-refresh** — Prices update every 90 seconds
- **Dark / Light Mode** — Toggle with one click (persisted)
- **Responsive** — Mobile-first design, works on any screen size
- **API Key via env var** — Your key never touches the repo

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Charts | Recharts |
| API | CoinGecko (Demo API with key) |
| Styling | CSS-in-JS (inline styles + theme system) |
| Fonts | JetBrains Mono |
| Persistence | localStorage |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── CoinCard.tsx        # Individual crypto card with sparkline
│   ├── CurrencyToggle.tsx  # USD/EUR/GBP selector
│   ├── Portfolio.tsx       # Portfolio management + add form
│   ├── SearchBar.tsx       # Search input
│   └── Sparkline.tsx       # 7-day mini area chart
├── hooks/
│   ├── useCryptoAPI.ts     # Fetch + auto-refresh + error handling
│   └── usePortfolio.ts     # Portfolio CRUD + live enrichment
├── services/
│   └── coingecko.ts        # CoinGecko API calls + API key header
├── types/
│   ├── crypto.ts           # TypeScript interfaces
│   └── theme.ts            # Theme definitions + context
├── utils/
│   ├── formatting.ts       # Price, percent, number formatting
│   └── storage.ts          # localStorage helpers
├── App.tsx                 # Root component
├── main.tsx                # Entry point
└── index.css               # Global styles + font import
```

---

## 🔑 API Key Setup

This project uses CoinGecko's **Demo API**. Your key is stored in a `.env` file that is **gitignored** — it never gets pushed to GitHub.

1. Copy the example env file:
   ```powershell
   copy .env.example .env
   ```

2. Edit `.env` and add your key:
   ```
   VITE_COINGECKO_API_KEY=your_key_here
   ```

3. That's it. The app reads it automatically via `import.meta.env`.

> **Nota sobre seguridad:** En apps frontend (sin backend), la API key se incluye en el bundle del navegador — cualquier usuario podría verla en DevTools. Para la Demo API de CoinGecko esto es aceptable (es gratis y con rate limits bajos). Si necesitas más seguridad, la solución sería crear un proxy backend.

---

## 🚀 Quick Start (Windows)

**Requisitos:** [Node.js 18+](https://nodejs.org), [Git](https://git-scm.com)

```powershell
# 1. Descomprime el proyecto (o clona el repo)
cd crypto-tracker

# 2. Configura tu API key
copy .env.example .env
# Edita .env con tu key

# 3. Instala dependencias
npm install

# 4. Arranca en local
npm run dev
```

Se abre en `http://localhost:3000`.

---

## 📦 Build

```powershell
npm run build
```

Output en `dist/`. Preview local:

```powershell
npm run preview
```

---

## 🌐 Deploy

### Opción A: Script automático (PowerShell)

Instala [GitHub CLI](https://cli.github.com) y autentícate:
```powershell
gh auth login
```

Luego ejecuta:
```powershell
.\deploy.ps1
```

El script:
1. Verifica que `.env` existe (si no, te pide la key)
2. Instala dependencias y compila
3. Crea el repo en GitHub
4. Hace commit + push
5. Te ofrece deploy a Netlify o Vercel

### Opción B: Manual paso a paso

```powershell
# Instalar y compilar
npm install
npm run build

# Inicializar git
git init
git branch -M main
git add -A
git commit -m "Initial commit"

# Crear repo en GitHub (via web o CLI)
gh repo create crypto-tracker --public --source=. --remote=origin
git push -u origin main
```

Luego conecta el repo en tu plataforma de deploy:

#### Netlify
1. Ve a [app.netlify.com](https://app.netlify.com)
2. **Add new site → Import an existing project → GitHub**
3. Selecciona tu repo `crypto-tracker`
4. En **Environment Variables**, añade:
   - `VITE_COINGECKO_API_KEY` = `tu_key_aquí`
5. Click **Deploy** — todo lo demás está en `netlify.toml`

#### Vercel
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa el repo `crypto-tracker`
3. En **Environment Variables**, añade:
   - `VITE_COINGECKO_API_KEY` = `tu_key_aquí`
4. Click **Deploy** — usa la config de `vercel.json`

> **⚠️ Importante:** Cuando deploys en Netlify/Vercel, añade `VITE_COINGECKO_API_KEY` como variable de entorno en el dashboard de la plataforma. El `.env` local no se sube.

---

## 🔧 Configuration

| Setting | Location | Default |
|---------|----------|---------|
| API Key | `.env` | — |
| Refresh interval | `src/hooks/useCryptoAPI.ts` | 90s |
| Number of coins | `src/services/coingecko.ts` | 50 |
| Default currency | `src/App.tsx` | USD |
| Default theme | `src/App.tsx` | Dark |

---

## 📋 Roadmap

- [ ] Price history charts (7d, 30d, 1y)
- [ ] Price alerts (browser notifications)
- [ ] Import/export portfolio (JSON/CSV)
- [ ] Comparative charts (2+ coins)
- [ ] Top gainers/losers
- [ ] PWA support
- [ ] i18n (EN/ES)

---

## 📄 License

MIT
