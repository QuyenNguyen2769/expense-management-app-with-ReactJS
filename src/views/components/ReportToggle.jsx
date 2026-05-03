import React from 'react';
import './ReportToggle.css';

export default function ReportToggle({ reportType, onTypeChange }) {
    return (
        <div className='report-toggle-container'>
            <button 
                className={`toggle-btn ${reportType === 'month' ? 'active' : ''}`} 
                onClick={() => onTypeChange('month')}
            >
                Hàng Tháng
            </button>
            <button 
                className={`toggle-btn ${reportType === 'year' ? 'active' : ''}`} 
                onClick={() => onTypeChange('year')}
            >
                Hàng Năm
            </button>
        </div>
    );
}
