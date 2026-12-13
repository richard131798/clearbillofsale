# ClearBillOfSale

Generate 2026 50-state Vehicle, Boat, Trailer & Property Bill of Sale PDFs locally in your browser with VIN checksum, 49 CFR Odometer & Notary block.

**Live Web App:** [https://clearbillofsale.com/](https://clearbillofsale.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Multilingual Coverage**: Includes localized routes (`/es/`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://clearbillofsale.com/
