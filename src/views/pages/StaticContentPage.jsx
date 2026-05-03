import React from 'react';
import './SettingsPageCommon.css';
import { FaChevronLeft } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';

const StaticContentPage = ({ title, content, onBack }) => {
  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('back')}</span>
        </div>
        <div className="header-title">{title}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content">
        <div className="static-text-content">
            {content.split('\n').map((line, index) => (
                <p key={index} style={{ marginBottom: line.trim() === '' ? '15px' : '8px', padding: '0 15px' }}>
                    {line}
                </p>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StaticContentPage;
