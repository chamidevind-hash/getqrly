const PLAN_DEFINITIONS = Object.freeze({
  free: Object.freeze({
    id: "free",
    name: "Free",
    maxDynamicQr: 3,
    analytics: "basic",
    features: ["3 dynamic QR codes", "Basic analytics", "PNG and SVG downloads"],
  }),
  pro: Object.freeze({
    id: "pro",
    name: "Pro",
    maxDynamicQr: 100,
    analytics: "full",
    features: ["100 dynamic QR codes", "Full analytics", "Scan history and charts"],
  }),
  business: Object.freeze({
    id: "business",
    name: "Business",
    maxDynamicQr: null,
    analytics: "full",
    features: ["Unlimited dynamic QR codes", "Full analytics", "Built for larger teams"],
  }),
});

function getPlan(planId) {
  return PLAN_DEFINITIONS[planId] || PLAN_DEFINITIONS.free;
}

function getEffectiveSubscription(user, now = new Date()) {
  const requestedPlan = getPlan(user?.plan);
  const expiry = user?.plan_expiry ? Date.parse(user.plan_expiry) : null;
  const expired = requestedPlan.id !== "free"
    && expiry !== null
    && (!Number.isFinite(expiry) || expiry <= now.getTime());
  const plan = expired ? PLAN_DEFINITIONS.free : requestedPlan;
  const storedLimit = Number.isInteger(user?.max_dynamic_qr) ? user.max_dynamic_qr : null;
  const maxDynamicQr = plan.id === requestedPlan.id && storedLimit !== null
    ? (storedLimit < 0 ? null : storedLimit)
    : plan.maxDynamicQr;

  return {
    ...plan,
    expired,
    planExpiry: user?.plan_expiry || null,
    maxDynamicQr,
    hasFullAnalytics: plan.analytics === "full",
  };
}

function canCreateDynamicQr(subscription, currentCount) {
  return subscription.maxDynamicQr === null || currentCount < subscription.maxDynamicQr;
}

module.exports = {
  PLAN_DEFINITIONS,
  canCreateDynamicQr,
  getEffectiveSubscription,
  getPlan,
};
