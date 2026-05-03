class TransactionModel {
  constructor() {
    this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
  }

  async getAll() {
    this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    return [...this.transactions];
  }

  async saveTransaction(transaction) {
    const newTransaction = {
      ...transaction,
      id: transaction.id || Date.now().toString()
    };
    this.transactions.push(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(this.transactions));
    window.dispatchEvent(new CustomEvent('transactionChanged'));
    return newTransaction;
  }

  async deleteAllData() {
    this.transactions = [];
    localStorage.removeItem('transactions');
    window.dispatchEvent(new CustomEvent('transactionChanged'));
  }

  async getTransactionsByDate(dateString) {
    return this.transactions.filter(t => t.date === dateString);
  }

  async getTransactionsByMonth(year, month) {
    const prefix = `${year}-${String(month).padStart(2, '0')}-`;
    return this.transactions.filter(t => t.date && t.date.startsWith(prefix));
  }

  async getTransactionsByYear(year) {
    const prefix = `${year}-`;
    return this.transactions.filter(t => t.date && t.date.startsWith(prefix));
  }
}

export default new TransactionModel();
