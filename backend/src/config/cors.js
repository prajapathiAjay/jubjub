import "dotenv/config";

// Frontend address(es) allowed to call the API and open sockets, from FRONTEND_URI.
// Several can be given comma-separated: FRONTEND_URI=https://a.onrender.com,https://b.com
// The first one is also used to build links in emails (e.g. password reset).
export const frontendUrls = (process.env.FRONTEND_URI || "")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const isProduction = process.env.NODE_ENV === "production";

// Deployed (NODE_ENV=production): only the addresses from the env.
// Local development: also any localhost port, so the Vite dev server just works.
export const allowedOrigins = isProduction
  ? frontendUrls
  : [...frontendUrls, /^http:\/\/(localhost|127\.0\.0\.1):\d+$/];

if (isProduction && frontendUrls.length === 0) {
  console.warn("FRONTEND_URI is not set - every browser request will be blocked by CORS");
}
