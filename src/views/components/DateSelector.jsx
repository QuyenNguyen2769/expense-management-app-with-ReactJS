import React from 'react'
import './DateSelector.css'
import { FaCalendarAlt } from 'react-icons/fa'
import LanguageModel from '../../models/LanguageModel.js'

export default function DateSelector({ dateDisplay, onPrevDay, onNextDay, currentDate, onSelectDate }) {
    
    // Hàm xử lý an toàn khi người dùng chọn ngày từ lịch
    const handleDateChange = (e) => {
        const val = e.target.value;
        if (!val) return;
        
        const newDate = new Date(val);
        if (!isNaN(newDate.getTime()) && typeof onSelectDate === 'function') {
            onSelectDate(newDate);
        }
    };

    // Định dạng ngày cho input type="date" (YYYY-MM-DD)
    const dateForInput = (date) => {
        if (!date) return '';
        const d = new Date(date);
        let month = '' + (d.getMonth() + 1);
        let day = '' + d.getDate();
        const year = d.getFullYear();

        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;

        return [year, month, day].join('-');
    };

    return (
        <div className='date-selector-container'>
            <span className='date-label'>{LanguageModel.translate('date') || 'Ngày'}</span>
            <div className='date-control'>
                <button className='date-btn' onClick={onPrevDay} type="button">‹</button>
                <div className='date-display-box'>
                    <FaCalendarAlt className="inner-cal-icon" />
                    <span className='date-text'>{dateDisplay}</span>
                    <input 
                        type="date" 
                        className="hidden-date-input" 
                        value={dateForInput(currentDate)}
                        onChange={handleDateChange}
                    />
                </div>
                <button className='date-btn' onClick={onNextDay} type="button">›</button>
            </div>
        </div>
    )
}
