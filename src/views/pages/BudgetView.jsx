import React, { useState } from 'react';
import './BudgetView.css';
import { FaCamera, FaSlidersH, FaChevronLeft, FaChevronRight, FaStar, FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, FaPills, FaBook, FaFaucet, FaTrain, FaMobileAlt, FaHome, FaShoppingCart, FaFemale, FaShip } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';
import CurrencyModel from '../../models/CurrencyModel.js';

const iconMap = {
  FaUtensils: <FaUtensils />,
  FaPumpSoap: <FaPumpSoap />,
  FaTshirt: <FaTshirt />,
  FaMagic: <FaMagic />,
  FaGlassCheers: <FaGlassCheers />,
  FaPills: <FaPills />,
  FaBook: <FaBook />,
  FaFaucet: <FaFaucet />,
  FaTrain: <FaTrain />,
  FaMobileAlt: <FaMobileAlt />,
  FaHome: <FaHome />,
  FaShoppingCart: <FaShoppingCart />,
  FaFemale: <FaFemale />,
  FaShip: <FaShip />,
  FaStar: <FaStar />,
};

const BudgetView = ({ budgetData, spentData, totalIncome, categories, dateInfo, onPrevMonth, onNextMonth, onUpdateBudget, onNavigate, onEditCategory, onCopyLastMonth }) => {
  // Helper to format currency
  const formatCurrency = (val) => {
    if (val === 0 || !val) return LanguageModel.translate('not_set') || 'Chưa đặt';
    return CurrencyModel.formatAmount(val);
  };

  const renderBudgetRow = (title, icon, budget, spent, color, onClick) => {
    let percentage = 0;
    let barColor = color;

    if (budget > 0) {
        percentage = Math.min((spent / budget) * 100, 100);
        if (spent > budget) barColor = '#ff6b6b';
    } else if (spent > 0) {
        percentage = 100;
        barColor = '#ff6b6b';
    }

    const remaining = budget - spent;
    
    let infoText = '';
    if (budget > 0) {
        infoText = remaining >= 0 ? `${LanguageModel.translate('remaining')}: ${CurrencyModel.formatAmount(remaining)}` : `${LanguageModel.translate('over') || 'Vượt'}: ${CurrencyModel.formatAmount(Math.abs(remaining))}`;
    } else {
        infoText = spent > 0 ? `${LanguageModel.translate('spent')}: ${CurrencyModel.formatAmount(spent)}` : `${LanguageModel.translate('remaining')}: ${CurrencyModel.formatAmount(0)}`;
    }

    return (
      <div className="budget-row clickable" key={title} onClick={onClick}>
        <div className="budget-row-main">
          {icon && (
            <div className="cat-icon" style={{ color: color }}>
              {icon}
            </div>
          )}
          <div className="cat-info">
            <div className="cat-header">
              <span className="cat-name">{title}</span>
              <span className="cat-budget-text">{formatCurrency(budget)}</span>
            </div>
            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${percentage}%`, backgroundColor: barColor }}
              ></div>
            </div>
            <div className="cat-footer">
               <span className="remaining-text">{infoText}</span>
               <span className="spent-text">-{CurrencyModel.formatAmount(spent)}</span>
            </div>
          </div>
          <FaChevronRight className="row-chevron" />
        </div>
      </div>
    );
  };

  return (
    <div className="budget-page">
      <header className="budget-header">
        <FaCamera className="header-icon" />
        <span className="title">{LanguageModel.translate('tab_budget')}</span>
        <FaSlidersH className="header-icon" onClick={() => onNavigate('budget_settings')} />
      </header>

      <div className="date-selector">
        <FaChevronLeft className="nav-arrow" onClick={onPrevMonth} />
        <div className="date-display">
            {dateInfo.monthYear} <span className="date-range">{dateInfo.range}</span>
        </div>
        <FaChevronRight className="nav-arrow" onClick={onNextMonth} />
      </div>

      <div className="budget-summary-card">
         <div className="summary-item">
            <span className="summary-label">{LanguageModel.translate('total_income_month') || 'Tổng thu nhập tháng này'}</span>
            <span className="summary-value income">+{CurrencyModel.formatAmount(totalIncome)}</span>
         </div>
         <button className="copy-last-month-btn" onClick={onCopyLastMonth}>
            {LanguageModel.translate('copy_last_month') || 'Sao chép thiết lập tháng trước'}
         </button>
      </div>

      <div className="budget-list">
        {renderBudgetRow(
          LanguageModel.translate('total_budget') || "Tổng ngân sách", 
          null, 
          budgetData.total, 
          spentData.total, 
          "#ddd",
          () => onEditCategory({ id: 'total', name: LanguageModel.translate('total_budget') || 'Tổng ngân sách' })
        )}

        <div className="budget-divider"></div>

        {categories.map(cat => (
          renderBudgetRow(
            LanguageModel.translateCategory(cat.name),
            iconMap[cat.icon] || <FaStar />,
            budgetData.categories[cat.id] || 0,
            spentData.categories[cat.id] || 0,
            cat.color,
            () => onEditCategory(cat)
          )
        ))}
      </div>
    </div>
  );
};

export default BudgetView;
