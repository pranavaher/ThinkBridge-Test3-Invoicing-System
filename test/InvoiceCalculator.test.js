const test = require("node:test");
const assert = require("node:assert/strict");

const { InvoiceCalculator } = require("../src/services/InvoiceCalculator");

function entry(overrides = {}) {
  return {
    CustomerId: "CUST_TEST",
    API_Calls: 0,
    Storage_GB: 0,
    Compute_Minutes: 0,
    ...overrides
  };
}

test("InvoiceCalculator.calculate: tier-1 API calls (<= 10,000) at $0.01", () => {
  const invoice = InvoiceCalculator.calculate(entry({ API_Calls: 9500 }));
  assert.equal(invoice.costs.api, 95);
});

test("InvoiceCalculator.calculate: tiered API calls (> 10,000) with $0.008 above threshold", () => {
  const invoice = InvoiceCalculator.calculate(entry({ API_Calls: 12000 }));
  assert.equal(invoice.costs.api, 116);
});

test("InvoiceCalculator.calculate: boundary values 10,000 and 10,001", () => {
  const atLimit = InvoiceCalculator.calculate(entry({ API_Calls: 10_000 }));
  assert.equal(atLimit.costs.api, 100);

  const aboveLimit = InvoiceCalculator.calculate(entry({ API_Calls: 10_001 }));
  assert.equal(aboveLimit.costs.api, 100 + 0.008);
});

test("InvoiceCalculator.calculate: includes storage + compute + total", () => {
  const invoice = InvoiceCalculator.calculate(
    entry({
      API_Calls: 12_000, // 116
      Storage_GB: 60.5, // 15.125
      Compute_Minutes: 240 // 12
    })
  );

  assert.equal(invoice.costs.api, 116);
  assert.equal(invoice.costs.storage, 15.125);
  assert.equal(invoice.costs.compute, 12);
  assert.equal(invoice.costs.total, 143.125);
});

