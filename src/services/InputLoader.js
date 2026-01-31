const fs = require("fs");

class InputLoader {
  /**
   * @param {string} jsonFilePath
   * @returns {Array<{CustomerId: string, API_Calls: number, Storage_GB: number, Compute_Minutes: number}>}
   */
  static loadValidEntries(jsonFilePath) {
    const raw = fs.readFileSync(jsonFilePath, "utf8");

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      throw new Error(
        `Failed to parse JSON from file: ${jsonFilePath}. ${err && err.message ? err.message : String(err)}`
      );
    }

    if (!Array.isArray(parsed)) {
      throw new Error(`Invalid input format: expected a JSON array in ${jsonFilePath}`);
    }

    /** @type {Array<{CustomerId: string, API_Calls: number, Storage_GB: number, Compute_Minutes: number}>} */
    const valid = [];

    for (const entry of parsed) {
      const customerId =
        entry && typeof entry.CustomerId === "string" && entry.CustomerId.trim().length > 0
          ? entry.CustomerId
          : "UNKNOWN";

      if (!InputLoader.#isValidEntry(entry)) {
        console.warn(`Skipped invalid entry: Missing or invalid fields for CustomerId: ${customerId}`);
        continue;
      }

      valid.push(entry);
    }

    return valid;
  }

  static #isValidEntry(entry) {
    if (!entry || typeof entry !== "object") return false;

    const hasCustomerId = typeof entry.CustomerId === "string" && entry.CustomerId.trim().length > 0;
    const hasApiCalls = typeof entry.API_Calls === "number" && Number.isFinite(entry.API_Calls);
    const hasStorage = typeof entry.Storage_GB === "number" && Number.isFinite(entry.Storage_GB);
    const hasCompute = typeof entry.Compute_Minutes === "number" && Number.isFinite(entry.Compute_Minutes);

    if (!hasCustomerId || !hasApiCalls || !hasStorage || !hasCompute) return false;
    if (entry.API_Calls < 0 || entry.Storage_GB < 0 || entry.Compute_Minutes < 0) return false;

    return true;
  }
}

module.exports = { InputLoader };

