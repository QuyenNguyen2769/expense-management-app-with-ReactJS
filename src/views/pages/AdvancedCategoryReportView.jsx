import React, { useState, useMemo } from 'react';
import './ReportView.css';
import { FaChevronLeft, FaChevronRight, FaChevronDown, FaStar, FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, FaPills, FaBook, FaFaucet, FaTrain, FaMobileAlt, FaHome, FaShoppingCart, FaFemale, FaShip, FaWallet, FaPiggyBank, FaGift, FaMoneyBillWave, FaCoins, FaHandHoldingUsd } from 'react-icons/fa';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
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
  FaWallet: <FaWallet />,
  FaPiggyBank: <FaPiggyBank />,
  FaGift: <FaGift />,
  FaMoneyBillWave: <FaMoneyBillWave />,
  FaCoins: <FaCoins />,
  FaHandHoldingUsd: <FaHandHoldingUsd />,
};

const AdvancedCategoryReportView = ({ title, transactions, expenseCategories, incomeCategories, onBack, showYearSelector = false }) => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [type, setType] = useState('expense');
  const isVi = LanguageModel.getCurrentLanguage() === 'vi';

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
        if (!t.date) return false;
        if (showYearSelector) {
            const [tYear] = t.date.split('-');
            return parseInt(tYear) === year && t.type === type;
        }
        return t.type === type;
    });
  }, [transactions, year, type, showYearSelector]);

  const chartData = useMemo(() => {
    const categories = type === 'expense' ? expenseCategories : incomeCategories;
    const totalAmount = filteredTransactions.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#ff8c00';

    const data = categories.map((cat, index) => {
      const catTotal = filteredTransactions
        .filter(t => t.categoryId === cat.id)
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
      
      const opacities = [1, 0.8, 0.6, 0.45, 0.3];
      const shade = index < opacities.length ? opacities[index] : 0.2;
      
      const r = parseInt(themeColor.slice(1, 3), 16);
      const g = parseInt(themeColor.slice(3, 5), 16);
      const b = parseInt(themeColor.slice(5, 7), 16);
      const themedColor = `rgba(${r}, ${g}, ${b}, ${shade})`;

      return {
        name: LanguageModel.translateCategory(cat.name),
        value: catTotal,
        color: themedColor,
        iconColor: themeColor,
        percent: totalAmount > 0 ? (catTotal / totalAmount) * 100 : 0,
        icon: iconMap[cat.icon] || <FaStar />
      };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    return data;
  }, [type, filteredTransactions, expenseCategories, incomeCategories]);

  const totalAmount = filteredTransactions.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{title}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content" style={{ padding: 0 }}>
        {showYearSelector && (
            <div className="year-selector-bar">
                <FaChevronLeft onClick={() => setYear(year - 1)} />
                <div className="year-info">
                    <span className="year-val">{year}</span>
                    <span className="year-range">(01/01 - 31/12)</span>
                </div>
                <FaChevronRight onClick={() => setYear(year + 1)} />
            </div>
        )}

        <div className="report-tabs" style={{ marginTop: showYearSelector ? 0 : 10 }}>
          <button className={type === 'expense' ? 'active' : ''} onClick={() => setType('expense')}>
            {isVi ? 'Chi tiêu' : 'Expense'}
          </button>
          <button className={type === 'income' ? 'active' : ''} onClick={() => setType('income')}>
            {isVi ? 'Thu nhập' : 'Income'}
          </button>
        </div>

        <div className="donut-chart-section">
          <div className="donut-wrapper">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center-info">
               <div className="center-label">{LanguageModel.translate('total')}</div>
               <div className="center-value">{CurrencyModel.formatAmount(totalAmount)}</div>
            </div>
          </div>
        </div>

        <div className="category-breakdown">
          <div className="total-row">
              <span>{LanguageModel.translate('total')}</span>
              <span>{CurrencyModel.formatAmount(totalAmount)}</span>
          </div>
          
          <div className="breakdown-list">
              {chartData.map((item, idx) => (
                  <div key={idx} className="breakdown-item">
                      <div className="cat-icon" style={{ color: item.iconColor }}>
                          {item.icon}
                      </div>
                      <span className="cat-name">{item.name}</span>
                      <span className="cat-amount">{CurrencyModel.formatAmount(item.value)}</span>
                      <span className="cat-percent">{item.percent.toFixed(1)} %</span>
                      <FaChevronRight className="chevron" />
                  </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedCategoryReportView;
