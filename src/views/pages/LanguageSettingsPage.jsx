import React, { useState } from 'react';
import './SettingsPageCommon.css';
import { FaChevronLeft, FaCheck } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel';

const LanguageSettingsPage = ({ onBack }) => {
  const languages = [
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ];

  const [selectedLang, setSelectedLang] = useState(LanguageModel.getCurrentLanguage());

  const handleSelect = (code) => {
    setSelectedLang(code);
    LanguageModel.setLanguage(code);
    setTimeout(() => onBack(), 300);
  };

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{LanguageModel.translate('language')}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content">
        <div className="settings-group">
          <div className="group-label">{LanguageModel.translate('language')}</div>
          <div className="settings-group-inner">
            {languages.map((lang) => (
              <div 
                key={lang.code} 
                className="settings-row clickable" 
                onClick={() => handleSelect(lang.code)}
              >
                <div className="row-left">
                  <span className="lang-flag">{lang.flag}</span>
                  <span className="label">{lang.name}</span>
                </div>
                <div className="row-right">
                  {selectedLang === lang.code && <FaCheck className="check-icon" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSettingsPage;
