import React from 'react';
import './OtherPage.css';
import { 
  FaChevronRight, FaCog, FaSyncAlt, FaPalette, 
  FaChartBar, FaChartPie, FaQuestionCircle, FaInfoCircle, 
  FaGlobe, FaDollarSign
} from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';

const OtherPage = ({ onNavigate }) => {
  const isVi = LanguageModel.getCurrentLanguage() === 'vi';
  const showComingSoon = (feature) => {
    alert(`Tính năng "${feature}" đang được phát triển và sẽ sớm ra mắt!`);
  };

  const renderSection = (items) => (
    <div className="settings-group">
      {items.map((item, idx) => (
        <div 
          key={idx} 
          className="settings-row clickable" 
          onClick={() => item.action ? item.action() : showComingSoon(item.label)}
        >
          <div className="row-left">
            <div className="icon" style={{ color: item.color || '#ff8c00' }}>
              {item.icon}
            </div>
            <span className="label">{item.label}</span>
          </div>
          <div className="row-right">
             {item.badge && <span className="badge">{item.badge}</span>}
             {item.check && <span className="check-mark">✓</span>}
             <FaChevronRight className="chevron" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="other-page">
      <header className="other-header">
        <span className="title">{LanguageModel.translate('tab_other')}</span>
        <button className="help-btn" onClick={() => onNavigate('help')}>{LanguageModel.translate('help')}</button>
      </header>

      <div className="other-content">
        {renderSection([
          { label: LanguageModel.translate('basic_settings'), icon: <FaCog />, color: 'var(--primary-color)', action: () => onNavigate('basic_settings') }
        ])}

        {renderSection([
          { label: LanguageModel.translate('recurring'), icon: <FaSyncAlt />, color: 'var(--primary-color)', action: () => onNavigate('recurring_list') }
        ])}

        {renderSection([
          { label: LanguageModel.translate('change_theme'), icon: <FaPalette />, color: 'var(--primary-color)', action: () => onNavigate('theme_settings') }
        ])}

        {renderSection([
          { label: LanguageModel.translate('report_year'), icon: <FaChartBar />, color: 'var(--primary-color)', action: () => onNavigate('yearly_report') },
          { label: isVi ? 'Báo cáo toàn kỳ' : 'Full Period Report', icon: <FaSyncAlt />, color: 'var(--primary-color)', action: () => onNavigate('full_period_report') }
        ])}

        {renderSection([
          { label: LanguageModel.translate('help'), icon: <FaQuestionCircle />, color: 'var(--primary-color)', action: () => onNavigate('help') },
          { label: LanguageModel.translate('about'), icon: <FaInfoCircle />, color: 'var(--primary-color)', action: () => onNavigate('about') },
          { label: LanguageModel.translate('language'), icon: <FaGlobe />, color: 'var(--primary-color)', action: () => onNavigate('language_settings') },
          { label: LanguageModel.translate('currency'), icon: <FaDollarSign />, color: 'var(--primary-color)', action: () => onNavigate('currency_settings') }
        ])}

        <div className="version-info">
            ©Sổ thu chi MoneyNote ver5.1.1
        </div>
      </div>
    </div>
  );
};

export default OtherPage;
