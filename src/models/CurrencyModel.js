class CurrencyModel {
  static currencies = [
    { code: 'VND', symbol: 'đ', name: 'Việt Nam Đồng', position: 'suffix' },
    { code: 'USD', symbol: '$', name: 'US Dollar', position: 'prefix' }
  ];

  static getCurrentCurrency() {
    const saved = localStorage.getItem('app_currency');
    if (saved) {
      return JSON.parse(saved);
    }
    return this.currencies[0]; // Mặc định là VND
  }

  static setCurrency(currencyCode) {
    const currency = this.currencies.find(c => c.code === currencyCode);
    if (currency) {
      localStorage.setItem('app_currency', JSON.stringify(currency));
      // Dispatch event để các component cập nhật lại
      window.dispatchEvent(new Event('currencyChange'));
    }
  }

  static formatAmount(amount) {
    const currency = this.getCurrentCurrency();
    const formatted = new Intl.NumberFormat(currency.code === 'VND' ? 'vi-VN' : 'en-US').format(amount);
    
    if (currency.position === 'prefix') {
      return `${currency.symbol}${formatted}`;
    }
    return `${formatted}${currency.symbol}`;
  }
}

export default CurrencyModel;
