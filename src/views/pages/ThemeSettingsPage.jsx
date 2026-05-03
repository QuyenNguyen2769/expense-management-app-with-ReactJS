import React, { useState } from 'react';
import './ThemeSettingsPage.css';
import { FaChevronLeft, FaChevronRight, FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, FaTrain, FaPills, FaBook, FaFaucet, FaMobileAlt, FaHome } from 'react-icons/fa';
import ThemeModel from '../../models/ThemeModel';

const ThemeSettingsPage = ({ onBack }) => {
  const themes = ThemeModel.getThemes();
  const currentTheme = ThemeModel.getCurrentTheme();
  
  const [previewThemeIdx, setPreviewThemeIdx] = useState(
    themes.findIndex(t => t.id === currentTheme.id)
  );

  const selectedTheme = themes[previewThemeIdx];

  const handleNextTheme = () => {
    setPreviewThemeIdx((prev) => (prev + 1) % themes.length);
  };

  const handlePrevTheme = () => {
    setPreviewThemeIdx((prev) => (prev - 1 + themes.length) % themes.length);
  };

  const handleApply = () => {
    ThemeModel.setTheme(selectedTheme.id);
    onBack();
  };

  return (
    <div className="theme-settings-page">
      <header className="theme-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>Khác</span>
        </div>
        <div className="header-title">Thiết lập màu chủ đề</div>
        <div className="header-right"></div>
      </header>

      {/* Theme Selector Carousel */}
      <div className="theme-carousel">
        <FaChevronLeft className="carousel-arrow" onClick={handlePrevTheme} />
        <div className="theme-name">{selectedTheme.name}</div>
        <FaChevronRight className="carousel-arrow" onClick={handleNextTheme} />
      </div>

      <div className="preview-container">
        <div className="preview-mockup">
          {/* Toggle Mockup */}
          <div className="mock-toggle">
            <div className="mock-btn active" style={{ backgroundColor: selectedTheme.color }}>Expense</div>
            <div className="mock-btn" style={{ color: selectedTheme.color }}>Income</div>
          </div>

          {/* Date Mockup */}
          <div className="mock-row">
            <span className="mock-label">Date</span>
            <div className="mock-value-box" style={{ backgroundColor: selectedTheme.lightColor }}>
              <FaChevronLeft style={{ fontSize: 12 }} />
              <span>27.12 2050 (Tue)</span>
              <FaChevronRight style={{ fontSize: 12 }} />
            </div>
          </div>

          {/* Note Mockup */}
          <div className="mock-row">
            <span className="mock-label">Note</span>
            <div className="mock-input-placeholder">Enter value</div>
          </div>

          {/* Amount Mockup */}
          <div className="mock-row">
            <span className="mock-label">Expense</span>
            <div className="mock-value-box highlight" style={{ backgroundColor: selectedTheme.lightColor }}>
              <span className="mock-amount">0.00</span>
            </div>
            <span className="mock-currency">$</span>
          </div>

          <div className="mock-section-title">Category</div>
          
          {/* Category Grid Mockup */}
          <div className="mock-category-grid">
            <div className="mock-cat-item active">
               <div className="mock-cat-icon"><FaUtensils /></div>
               <span>Food</span>
            </div>
            <div className="mock-cat-item">
               <div className="mock-cat-icon" style={{ color: '#2ecc71' }}><FaPumpSoap /></div>
               <span>Houseware</span>
            </div>
            <div className="mock-cat-item">
               <div className="mock-cat-icon" style={{ color: '#3498db' }}><FaTshirt /></div>
               <span>Clothes</span>
            </div>
            <div className="mock-cat-item">
               <div className="mock-cat-icon" style={{ color: '#e67e22' }}><FaTrain /></div>
               <span>Transport</span>
            </div>
            <div className="mock-cat-item">
               <div className="mock-cat-icon" style={{ color: '#e91e63' }}><FaMagic /></div>
               <span>Cosmetic</span>
            </div>
            <div className="mock-cat-item">
               <div className="mock-cat-icon" style={{ color: '#f1c40f' }}><FaGlassCheers /></div>
               <span>Exchange</span>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mock-pagination">
            {themes.map((theme, index) => (
              <div 
                key={theme.id} 
                className={`dot ${index === previewThemeIdx ? 'active' : ''}`} 
                style={{ backgroundColor: index === previewThemeIdx ? selectedTheme.color : '#eee' }}
              ></div>
            ))}
          </div>

          {/* Apply Button */}
          <button 
            className="apply-btn" 
            style={{ backgroundColor: selectedTheme.color }}
            onClick={handleApply}
          >
            Hoàn thành thiết lập
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThemeSettingsPage;
