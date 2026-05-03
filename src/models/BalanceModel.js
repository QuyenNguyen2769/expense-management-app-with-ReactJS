class BalanceModel {
  constructor() {
    this.initialBalance = Number(localStorage.getItem('initial_balance')) || 0;
  }

  getInitialBalance() {
    return this.initialBalance;
  }

  saveInitialBalance(amount) {
    this.initialBalance = Number(amount);
    localStorage.setItem('initial_balance', this.initialBalance.toString());
    window.dispatchEvent(new CustomEvent('balanceChanged'));
  }
}

export default new BalanceModel();
