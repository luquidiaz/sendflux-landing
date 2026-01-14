# SendFlux Landing

Landing page for SendFlux - WhatsApp CRM for businesses.

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** for icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser.

### Environment Variables

Create a `.env.local` file:

```env
# Development: points to whatsapp-sender running on port 3000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Production: set your production URL
# NEXT_PUBLIC_APP_URL=https://app.sendflux.com
```

### Build

```bash
npm run build
npm start
```

## Features

- Clean, modern design inspired by Clerk
- Responsive layout
- Pricing section with 3 tiers
- Dark gradient buttons
- Configurable app URLs (dev/prod)

## Deployment

The app is ready to deploy on Vercel:

1. Set `NEXT_PUBLIC_APP_URL` environment variable
2. Deploy

## Project Structure

```
landing/
├── app/              # Next.js app directory
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── components/       # React components
│   └── Navbar.tsx    # Navigation bar
├── lib/              # Utilities
│   ├── utils.ts      # Utility functions
│   └── config.ts     # App configuration
└── public/           # Static assets
```

## License

Proprietary
