import React, { useState, useMemo } from 'react';
import './ReportView.css';
import { 
  FaCamera, FaSearch, FaChevronLeft, FaChevronRight, FaChevronDown, 
  FaWallet, FaHome, FaStar, FaUtensils, FaPumpSoap, FaTshirt, 
  FaMagic, FaGlassCheers, FaPills, FaBook, FaFaucet, FaTrain, 
  FaMobileAlt, FaShoppingCart, FaFemale, FaShip, FaPiggyBank, 
  FaGift, FaMoneyBillWave, FaCoins, FaHandHoldingUsd 
} from 'react-icons/fa';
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

const ReportView = ({ expense, income, total, transactions, expenseCategories, incomeCategories, dateInfo, onPrevMonth, onNextMonth }) => {
  const [period, setPeriod] = useState('month');
  const [type, setType] = useState('expense');

  const chartData = useMemo(() => {
    const categories = type === 'expense' ? expenseCategories : incomeCategories;
    const filteredTransactions = transactions.filter(t => t.type === type);
    const totalAmount = type === 'expense' ? expense : income;

    // Lấy màu chủ đề hiện tại từ CSS variable
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#ff8c00';

    const data = categories.map((cat, index) => {
      const catTotal = filteredTransactions
        .filter(t => t.categoryId === cat.id)
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
      
      // Tạo ra các sắc độ màu khác nhau dựa trên màu chủ đề
      // Chúng ta sẽ giảm độ mờ (opacity) để tạo ra các dải màu khác nhau cho biểu đồ
      const opacities = [1, 0.8, 0.6, 0.45, 0.3];
      const shade = index < opacities.length ? opacities[index] : 0.2;
      
      // Chuyển hex sang rgba để chỉnh độ mờ
      const r = parseInt(themeColor.slice(1, 3), 16);
      const g = parseInt(themeColor.slice(3, 5), 16);
      const b = parseInt(themeColor.slice(5, 7), 16);
      const themedColor = `rgba(${r}, ${g}, ${b}, ${shade})`;

      return {
        name: LanguageModel.translateCategory(cat.name),
        value: catTotal,
        color: themedColor, // Dùng màu theo chủ đề
        iconColor: themeColor, // Màu icon dùng màu chủ đề chính
        percent: totalAmount > 0 ? (catTotal / totalAmount) * 100 : 0,
        icon: iconMap[cat.icon] || <FaStar />
      };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    return data;
  }, [type, transactions, expense, income, expenseCategories, incomeCategories]);

  return (
    <div className="report-page">
      <header className="report-header">
        <FaCamera className="header-icon" />
        <div className="period-toggle">
          <button 
            className={period === 'month' ? 'active' : ''} 
            onClick={() => setPeriod('month')}
          >
            {LanguageModel.translate('monthly')}
          </button>
          <button 
            className={period === 'year' ? 'active' : ''} 
            onClick={() => setPeriod('year')}
          >
            {LanguageModel.translate('yearly')}
          </button>
        </div>
        <FaSearch className="header-icon" />
      </header>

      <div className="date-selector">
        <FaChevronLeft className="nav-arrow" onClick={onPrevMonth} />
        <div className="date-display">
            {dateInfo.monthYear} <span className="date-range">{dateInfo.range}</span>
        </div>
        <FaChevronRight className="nav-arrow" onClick={onNextMonth} />
      </div>

      <div className="summary-boxes">
        <div className="summary-box">
          <span className="label">{LanguageModel.translate('expense')}</span>
          <span className="value expense">{CurrencyModel.formatAmount(expense)}</span>
        </div>
        <div className="summary-box">
          <span className="label">{LanguageModel.translate('income')}</span>
          <span className="value income">{CurrencyModel.formatAmount(income)}</span>
        </div>
        <div className="summary-box">
          <span className="label">{LanguageModel.translate('balance')}</span>
          <span className="value total">{CurrencyModel.formatAmount(income - expense)}</span>
        </div>
      </div>

      <div className="report-tabs">
        <button 
          className={type === 'expense' ? 'active' : ''} 
          onClick={() => setType('expense')}
        >
          {LanguageModel.translate('expense')}
        </button>
        <button 
          className={type === 'income' ? 'active' : ''} 
          onClick={() => setType('income')}
        >
          {LanguageModel.translate('income')}
        </button>
      </div>

      <div className="chart-section">
        <div className="donut-chart-container">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                animationDuration={800}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center-info">
             <div className="center-label">{LanguageModel.translate('total')}</div>
             <div className="center-value">
                {CurrencyModel.formatAmount(type === 'expense' ? expense : income)}
             </div>
          </div>
        </div>
      </div>

      <div className="category-breakdown">
        <div className="total-row">
            <span>{LanguageModel.translate('total')}</span>
            <span>{CurrencyModel.formatAmount(type === 'income' ? income : expense)}</span>
        </div>
        
        <div className="breakdown-list">
            {chartData.map((item, idx) => (
                <div key={idx} className="breakdown-item">
                    <div className="cat-icon" style={{ color: item.iconColor }}>
                        {item.icon}
                    </div>
                    <span className="cat-name">{LanguageModel.translateCategory(item.name)}</span>
                    <span className="cat-amount">{CurrencyModel.formatAmount(item.value)}</span>
                    <span className="cat-percent">{item.percent.toFixed(1)} %</span>
                    <FaChevronRight className="chevron" />
                </div>
            ))}
            {chartData.length === 0 && (
                <div className="no-data">{LanguageModel.translate('no_data')}</div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ReportView;
