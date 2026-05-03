import React, { useState } from 'react';
import './BudgetSettings.css';
import { FaTimes, FaChevronLeft, FaChevronRight, FaStar, FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, FaPills, FaBook, FaFaucet, FaTrain, FaMobileAlt, FaHome, FaShoppingCart, FaFemale, FaShip } from 'react-icons/fa';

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

const BudgetSettingsPage = ({ budgetData, categories, onBack, onSave }) => {
  const [totalBudget, setTotalBudget] = useState(budgetData.total || '');
  const [categoryBudgets, setCategoryBudgets] = useState(budgetData.categories || {});

  const handleCategoryBudgetChange = (catId, value) => {
    setCategoryBudgets(prev => ({
      ...prev,
      [catId]: value
    }));
  };

  const handleSave = () => {
    onSave(totalBudget, categoryBudgets);
  };

  return (
    <div className="budget-settings-page">
      <header className="settings-header">
        <FaTimes className="close-icon" onClick={onBack} />
        <span className="title">Cài đặt Ngân sách</span>
        <button className="save-btn" onClick={handleSave}>Lưu</button>
      </header>

      <div className="date-selector">
        <FaChevronLeft />
        <div className="date-display">05/2026 <span className="date-range">(01/05 - 31/05)</span></div>
        <FaChevronRight />
      </div>

      <div className="settings-content">
        <div className="total-budget-section">
          <div className="budget-input-row">
            <span className="label">Tổng ngân sách</span>
            <div className="input-wrapper">
              <input 
                type="number" 
                placeholder="Chưa đặt" 
                value={totalBudget}
                onChange={(e) => setTotalBudget(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="category-budgets-section">
          <div className="section-info">Tổng ngân sách theo hạng mục: 0đ</div>
          
          <div className="budget-inputs-list">
            {categories.map(cat => (
              <div key={cat.id} className="budget-input-row">
                <div className="row-left">
                  <div className="cat-icon" style={{ color: cat.color }}>
                    {iconMap[cat.icon] || <FaStar />}
                  </div>
                  <span className="cat-name">{cat.name}</span>
                </div>
                <div className="input-wrapper">
                  <input 
                    type="number" 
                    placeholder="Chưa đặt" 
                    value={categoryBudgets[cat.id] || ''}
                    onChange={(e) => handleCategoryBudgetChange(cat.id, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetSettingsPage;
