import React from 'react';
import './BottomNav.css';
import { FaPencilAlt, FaRegCalendarAlt, FaChartPie, FaWallet, FaEllipsisH } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';

export default function BottomNav({ activeTab, onTabChange }) {
    return (
        <div className="bottom-nav-container">
            <div className="bottom-nav-tabs">
                <div 
                    className={`nav-tab ${activeTab === 'input' ? 'active' : ''}`}
                    onClick={() => onTabChange('input')}
                >
                    <FaPencilAlt className="nav-icon" />
                    <span>{LanguageModel.translate('tab_input')}</span>
                </div>
                <div 
                    className={`nav-tab ${activeTab === 'calendar' ? 'active' : ''}`}
                    onClick={() => onTabChange('calendar')}
                >
                    <FaRegCalendarAlt className="nav-icon" />
                    <span>{LanguageModel.translate('tab_calendar')}</span>
                </div>
                <div 
                    className={`nav-tab ${activeTab === 'report' ? 'active' : ''}`}
                    onClick={() => onTabChange('report')}
                >
                    <FaChartPie className="nav-icon" />
                    <span>{LanguageModel.translate('tab_report')}</span>
                </div>
                <div 
                    className={`nav-tab ${activeTab === 'budget' ? 'active' : ''}`}
                    onClick={() => onTabChange('budget')}
                >
                    <FaWallet className="nav-icon" />
                    <span>{LanguageModel.translate('tab_budget')}</span>
                </div>
                <div 
                    className={`nav-tab ${activeTab === 'other' ? 'active' : ''}`}
                    onClick={() => onTabChange('other')}
                >
                    <FaEllipsisH className="nav-icon" />
                    <span>{LanguageModel.translate('tab_other')}</span>
                </div>
            </div>
            {/* iOS Home Indicator mô phỏng */}
            <div className="ios-home-indicator"></div>
        </div>
    );
}
