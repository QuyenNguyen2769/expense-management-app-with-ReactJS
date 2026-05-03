import React, { useState } from 'react';
import './SettingsPageCommon.css';
import { FaChevronLeft, FaCheck } from 'react-icons/fa';
import CurrencyModel from '../../models/CurrencyModel';
import LanguageModel from '../../models/LanguageModel.js';

const CurrencySettingsPage = ({ onBack }) => {
  const [selectedCode, setSelectedCode] = useState(CurrencyModel.getCurrentCurrency().code);
  const currencies = CurrencyModel.currencies;

  const handleSelect = (code) => {
    setSelectedCode(code);
    CurrencyModel.setCurrency(code);
    // Tự động quay lại sau khi chọn hoặc để người dùng nhấn Back
    setTimeout(() => onBack(), 300);
  };

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{LanguageModel.translate('currency')}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content">
        <div className="settings-group">
          <div className="group-label">Đơn vị tiền tệ phổ biến</div>
          <div className="settings-group-inner">
            {currencies.map((curr) => (
              <div 
                key={curr.code} 
                className="settings-row clickable" 
                onClick={() => handleSelect(curr.code)}
              >
                <div className="row-left">
                  <span className="currency-symbol-box">{curr.symbol}</span>
                  <span className="label">{curr.name} ({curr.code})</span>
                </div>
                <div className="row-right">
                  {selectedCode === curr.code && <FaCheck className="check-icon" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencySettingsPage;
