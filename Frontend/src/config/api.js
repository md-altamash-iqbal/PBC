const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const productionApiUrl = "https://pbc-backend-pp79.onrender.com";
const localApiUrl = "http://localhost:8080";

// Browser-local addresses cannot reach the public backend in production.
const isLocalUrl = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$)/i;
const defaultApiUrl = import.meta.env.PROD ? productionApiUrl : localApiUrl;
const useConfiguredUrl = configuredApiUrl && !(import.meta.env.PROD && isLocalUrl.test(configuredApiUrl));

export const API_BASE_URL = (useConfiguredUrl ? configuredApiUrl : defaultApiUrl).replace(/\/+$/, "");
