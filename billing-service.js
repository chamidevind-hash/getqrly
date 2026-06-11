const { PLAN_DEFINITIONS } = require("./plans");

// Payment providers will implement this interface without changing dashboard routes.
const providers = new Map();

function registerBillingProvider(name, provider) {
  if (!name || typeof provider?.createCheckoutSession !== "function") {
    throw new TypeError("A billing provider must expose createCheckoutSession().");
  }
  providers.set(name, provider);
}

function getBillingProvider(name) {
  return providers.get(name) || null;
}

function listAvailablePlans() {
  return Object.values(PLAN_DEFINITIONS);
}

module.exports = {
  getBillingProvider,
  listAvailablePlans,
  registerBillingProvider,
};
