const { PRICING } = require("../constants/pricing");

class InvoiceCalculator {
  /**
   * @param {{CustomerId: string, API_Calls: number, Storage_GB: number, Compute_Minutes: number}} entry
   */
  static calculate(entry) {
    const apiCost = InvoiceCalculator.#calculateApiCost(entry.API_Calls);
    const storageCost = entry.Storage_GB * PRICING.STORAGE_PER_GB;
    const computeCost = entry.Compute_Minutes * PRICING.COMPUTE_PER_MINUTE;

    const total = apiCost + storageCost + computeCost;

    return {
      customerId: entry.CustomerId,
      apiCalls: entry.API_Calls,
      storageGb: entry.Storage_GB,
      computeMinutes: entry.Compute_Minutes,
      costs: {
        api: apiCost,
        storage: storageCost,
        compute: computeCost,
        total
      }
    };
  }

  static #calculateApiCost(apiCalls) {
    const tier1 = Math.min(apiCalls, PRICING.API_CALLS.TIER_1_LIMIT);
    const tier2 = Math.max(apiCalls - PRICING.API_CALLS.TIER_1_LIMIT, 0);

    return tier1 * PRICING.API_CALLS.TIER_1_RATE + tier2 * PRICING.API_CALLS.TIER_2_RATE;
  }
}

module.exports = { InvoiceCalculator };

