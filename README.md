# Customer Usage Invoicer (Node.js)

Console application that reads a JSON array of customer usage entries and prints per-customer invoices. Invalid or incomplete entries are skipped with a warning.

## Pricing Rules

- **API Calls**
  - First 10,000 calls: **$0.01** each
  - Above 10,000 calls: **$0.008** each
- **Storage**: **$0.25** per GB
- **Compute Time**: **$0.05** per minute

All pricing values live in `src/constants/pricing.js`.

## Input Format

The app expects a JSON file containing an **array** of entries like:

```json
[
  {
    "CustomerId": "CUST001",
    "API_Calls": 9500,
    "Storage_GB": 40,
    "Compute_Minutes": 100
  }
]
```

### Validation behavior

Each entry must include all required fields with the correct types:

- `CustomerId` (string)
- `API_Calls` (number)
- `Storage_GB` (number)
- `Compute_Minutes` (number)

If any field is missing/malformed (or a numeric value is negative), the entry is skipped and a warning is printed, e.g.:

`Skipped invalid entry: Missing or invalid fields for CustomerId: CUST_BAD2`

## Run

From the project root:

```bash
npm start
```

### Bonus: pass a JSON file path via CLI

```bash
node src/index.js usage-data.json
node src/index.js /absolute/path/to/usage-data.json
```

If no argument is provided, it defaults to `usage-data.json`.

## Tests

Light unit tests cover invoice calculation logic (tiered API pricing and totals) using Node’s built-in test runner.

```bash
npm test
```

## Project Structure

```text
.
├─ src/
│  ├─ constants/
│  │  └─ pricing.js
│  ├─ services/
│  │  ├─ InputLoader.js
│  │  ├─ InvoiceCalculator.js
│  │  └─ InvoicePrinter.js
│  └─ index.js
├─ test/
│  └─ InvoiceCalculator.test.js
├─ usage-data.json
└─ package.json
```

