const path = require("path");

const { InputLoader } = require("./services/InputLoader");
const { InvoiceCalculator } = require("./services/InvoiceCalculator");
const { InvoicePrinter } = require("./services/InvoicePrinter");

function main() {
  const inputArg = process.argv[2] || "usage-data.json";
  const inputPath = path.isAbsolute(inputArg) ? inputArg : path.join(process.cwd(), inputArg);

  const entries = InputLoader.loadValidEntries(inputPath);

  for (const entry of entries) {
    const invoice = InvoiceCalculator.calculate(entry);
    InvoicePrinter.print(invoice);
  }
}

main();

