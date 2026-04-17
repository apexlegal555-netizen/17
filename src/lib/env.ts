export const env = Object.freeze({
  baseUrl: import.meta.env.VITE_BASE_URL?.trim() || "https://valustrat.com",
  contactApiUrl: import.meta.env.VITE_CONTACT_API_URL?.trim() || "",
  ga4Id: import.meta.env.VITE_GA4_ID?.trim() || "",
  plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN?.trim() || "",
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  isTest: import.meta.env.MODE === "test",
});
