import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'clearbillofsale',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['clearbillofsale.com', 'www.clearbillofsale.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: '0ab1db46-e49b-4aed-bd63-75323096e31c',
        name: 'clearbillofsale-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      CREEM_WEBHOOK_SECRET: bindings.secret(),
    },
  },
});
