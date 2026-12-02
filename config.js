/* ============================================================
   SITE SETTINGS — edit these after you deploy the worker
   ============================================================ */
window.EA_CONFIG = {
  // Your Cloudflare Worker address (from `npx wrangler deploy`), no slash at the end
  WORKER_URL: "https://courses.verbalique.com",

  // Your Paystack PUBLIC key (safe to show). NEVER put the secret key (sk_live_...) here.
  PAYSTACK_PUBLIC_KEY: "pk_live_dedcc409056ed7771da6e239323c5668c3c0ab04",

  // Turn on only after Paystack has approved USD payments for your business
  USD_ENABLED: false,

  // Meta (Facebook) Pixel ID for ad tracking. Leave "" to switch tracking off.
  META_PIXEL_ID: "987116174006028",

  BRAND: "Verbalique",
  SUPPORT_EMAIL: "verbalique@gmail.com",

  // Launch prices end at this moment (Lagos time). Must match the worker.
  DEADLINE: "2027-01-01T00:00:00+01:00",
  PRICES: {
    launch:  { course: { NGN: 2800,  USD: 2 }, bundle: { NGN: 14000, USD: 10 } },
    regular: { course: { NGN: 10000, USD: 7 }, bundle: { NGN: 50000, USD: 35 } }
  }
};
