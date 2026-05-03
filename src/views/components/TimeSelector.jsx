import React from 'react';
import './TimeSelector.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function TimeSelector({ currentDate, reportType, onPrev, onNext }) {
    
    const renderTimeDisplay = () => {
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        
        if (reportType === 'month') {
            const lastDay = new Date(year, currentDate.getMonth() + 1, 0).getDate();
            return (
                <div className="time-display-wrapper">
                    <span className="time-main">{month}/{year}</span>
                    <span className="time-sub">(01/{month} - {lastDay}/{month})</span>
                </div>
            );
        } else {
            return (
                <div className="time-display-wrapper">
                    <span className="time-main">{year}</span>
                    <span className="time-sub">(01/01 - 31/12)</span>
                </div>
            );
        }
    };

    return (
        <div className="time-selector-container">
            <button className="nav-arrow" onClick={onPrev}>
                <FaChevronLeft />
            </button>
            <div className="time-display">
                {renderTimeDisplay()}
            </div>
            <button className="nav-arrow" onClick={onNext}>
                <FaChevronRight />
            </button>
        </div>
    );
}
