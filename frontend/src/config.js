// Backend address, taken only from env (frontend/.env locally, Render's Environment when deployed).
// Vite reads these at build time, so after changing them on Render, redeploy the frontend.
const required = (name) => {
  const value = import.meta.env[name]?.trim().replace(/\/+$/, "");
  if (!value) {
    // Without this the app silently calls "undefined/..." and just shows empty screens
    console.error(`${name} is not set - the app can't reach the backend. Add it to the env and rebuild.`);
  }
  return value;
};

// e.g. https://jubjub.onrender.com
export const API_URL = required("VITE_API_URL");

// e.g. "api" -> requests go to https://jubjub.onrender.com/api/...
export const APP_NAME = required("VITE_APP_NAME");
