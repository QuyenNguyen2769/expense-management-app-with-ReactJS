import React, { useState } from 'react';
import './InitialBalancePage.css';
import { FaTimesCircle } from 'react-icons/fa';
import CurrencyModel from '../../models/CurrencyModel';
import LanguageModel from '../../models/LanguageModel';

const InitialBalancePage = ({ initialAmount = 0, onBack, onSave }) => {
  const [amount, setAmount] = useState(initialAmount.toString());
  const isVi = LanguageModel.getCurrentLanguage() === 'vi';
  const currency = CurrencyModel.getCurrentCurrency();

  const handleSave = () => {
    const numericAmount = parseFloat(amount.replace(/,/g, '')) || 0;
    onSave(numericAmount);
    onBack();
  };

  const formatNumber = (val) => {
    if (!val) return '';
    const num = val.replace(/\D/g, '');
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    setAmount(formatNumber(rawValue));
  };

  return (
    <div className="balance-setup-page">
      <header className="balance-header">
        <div className="header-left" onClick={onBack}>{isVi ? 'Hủy' : 'Cancel'}</div>
        <div className="header-title">{isVi ? 'Số dư ban đầu' : 'Initial Balance'}</div>
        <div className="header-right" onClick={handleSave}>{isVi ? 'Lưu' : 'Save'}</div>
      </header>

      <div className="balance-content">
        <div className="balance-card">
          <label className="balance-label">
            {isVi ? 'Số dư hiện tại của bạn?' : 'Your current balance?'}
          </label>
          <div className={`amount-input-container ${currency.symbolPosition === 'prefix' ? 'has-prefix' : 'has-suffix'}`}>
            {currency.symbolPosition === 'prefix' && (
              <span className="currency-symbol">{currency.symbol}</span>
            )}
            <input 
              type="text" 
              className="large-amount-input"
              value={amount}
              onChange={handleChange}
              placeholder="0"
              autoFocus
            />
            {currency.symbolPosition === 'suffix' && (
              <span className="currency-symbol">{currency.symbol}</span>
            )}
            {amount && (
              <FaTimesCircle 
                className="clear-icon" 
                onClick={() => setAmount('')} 
              />
            )}
          </div>
        </div>

        <div className="guidance-box">
          {isVi 
            ? 'Số tiền này sẽ được dùng làm mốc bắt đầu để tính toán tổng tài sản của bạn dựa trên các giao dịch thu chi sau này.'
            : 'This amount will be used as a starting point to calculate your total assets based on subsequent income and expense transactions.'}
        </div>
      </div>
    </div>
  );
};

export default InitialBalancePage;
