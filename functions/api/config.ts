import { getSettingsMap, json, type Env } from './_auth';
import { getCachedPublicConfig, setCachedPublicConfig } from './_auth';

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const cached = getCachedPublicConfig(60_000);
  if (cached) return json(cached, 200, { 'Cache-Control': 'public, max-age=60' });
  const map = await getSettingsMap(context.env.DB);
  const payload = {
    ok: true,
    checkoutUrl: map.checkout_url || '',
    backupCheckoutUrl: map.backup_checkout_url || '',
    priceUsd: Number(map.price_usd || '14.9') || 14.9,
    crossPromo: map.cross_promo_json ? JSON.parse(map.cross_promo_json) : [],
  };
  setCachedPublicConfig(payload);
  return json(payload, 200, { 'Cache-Control': 'public, max-age=60' });
};
