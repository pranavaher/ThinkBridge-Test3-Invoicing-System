/**
 * Pricing constants (USD).
 * Keep all pricing values centralized for maintainability.
 */

const PRICING = {
  API_CALLS: {
    TIER_1_LIMIT: 10_000,
    TIER_1_RATE: 0.01,
    TIER_2_RATE: 0.008
  },
  STORAGE_PER_GB: 0.25,
  COMPUTE_PER_MINUTE: 0.05
};

module.exports = { PRICING };

