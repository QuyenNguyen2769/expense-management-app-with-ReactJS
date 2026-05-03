import React, { useMemo } from 'react';
import './ReportView.css';
import { FaChevronLeft } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';
import CurrencyModel from '../../models/CurrencyModel.js';

const FullPeriodReportView = ({ transactions, initialBalance = 0, onBack }) => {
  const isVi = LanguageModel.getCurrentLanguage() === 'vi';

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'income') income += amt;
      else expense += amt;
    });
    return { income, expense, total: income - expense };
  }, [transactions]);

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{isVi ? 'Báo cáo toàn kỳ' : 'Full Period Report'}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content">
        <div className="summary-card-group">
            <div className="summary-card-row">
                <span>{isVi ? 'Thu nhập' : 'Income'}</span>
                <span className="val">{CurrencyModel.formatAmount(stats.income)}</span>
            </div>
            <div className="summary-card-row">
                <span>{isVi ? 'Chi tiêu' : 'Expense'}</span>
                <span className="val">{CurrencyModel.formatAmount(stats.expense)}</span>
            </div>
            <div className="summary-card-row border-top">
                <span>{isVi ? 'Tổng' : 'Total'}</span>
                <span className="val">{CurrencyModel.formatAmount(stats.total)}</span>
            </div>
        </div>

        <div className="summary-card-group" style={{ marginTop: '20px' }}>
            <div className="summary-card-row">
                <span>{isVi ? 'Số dư ban đầu' : 'Initial Balance'}</span>
                <span className="val">{CurrencyModel.formatAmount(initialBalance)}</span>
            </div>
            <div className="summary-card-row border-top">
                <span>{isVi ? 'Tổng' : 'Grand Total'}</span>
                <span className="val font-bold">{CurrencyModel.formatAmount(stats.total + initialBalance)}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FullPeriodReportView;
