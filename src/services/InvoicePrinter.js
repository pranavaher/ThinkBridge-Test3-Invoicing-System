class InvoicePrinter {
  /**
   * @param {{
   *  customerId: string,
   *  apiCalls: number,
   *  storageGb: number,
   *  computeMinutes: number,
   *  costs: { api: number, storage: number, compute: number, total: number }
   * }} invoice
   */
  static print(invoice) {
    const divider = "-----------------------------";
    console.log("");
    console.log(`Invoice for Customer: ${invoice.customerId}`);
    console.log(divider);
    console.log(`API Calls: ${invoice.apiCalls} calls -> ${InvoicePrinter.#formatUsd(invoice.costs.api)}`);
    console.log(`Storage: ${invoice.storageGb} GB -> ${InvoicePrinter.#formatUsd(invoice.costs.storage)}`);
    console.log(`Compute Time: ${invoice.computeMinutes} minutes -> ${InvoicePrinter.#formatUsd(invoice.costs.compute)}`);
    console.log(divider);
    console.log(`Total Due: ${InvoicePrinter.#formatUsd(invoice.costs.total)}`);
    console.log("");
  }

  static #formatUsd(amount) {
    return `$${amount.toFixed(2)}`;
  }
}

module.exports = { InvoicePrinter };

