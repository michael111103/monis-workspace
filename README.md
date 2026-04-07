# Monis Workspace Designer 🏝️

Interactive workspace configurator for [monis.rent](https://monis.rent) — built for the Desent Developer Challenge.

## Features

- 🖥️ **Live visual preview** — workspace SVG updates in real-time as you pick items
- 🪑 **4 desks, 4 chairs** to choose from
- ⚡ **12 accessories** — monitors, lamps, plants, keyboards, coffee machines & more
- 💰 **Rental calculator** — adjustable duration with live pricing
- ✅ **Checkout flow** — summary view + confirmation

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (custom theme)
- **TypeScript**
- **Vercel** (deployment)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   ├── page.tsx         # Main builder page
│   └── globals.css      # Global styles + Tailwind
├── components/
│   ├── WorkspacePreview.tsx  # Live SVG workspace
│   ├── SelectCard.tsx        # Desk/chair card
│   ├── AccessoryChip.tsx     # Accessory toggle
│   └── CheckoutView.tsx      # Summary + checkout
└── lib/
    └── data.ts          # Products data
```
