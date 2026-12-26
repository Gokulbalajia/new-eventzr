// Runtime frontend configuration for Eventz R.
// Never hardcode localhost URLs here for production deployments.
// Leave API_BASE_URL empty to use same-origin /api/* routes when a Vercel serverless backend is deployed.
// Set CONTACT_ENDPOINT to a Formspree/Web3Forms URL or your deployed backend endpoint (e.g. "https://api.example.com/contact").
window.EVENTZR_CONFIG = Object.assign(
  {
    API_BASE_URL: "",
    CONTACT_ENDPOINT: ""
  },
  window.EVENTZR_CONFIG || {}
);
