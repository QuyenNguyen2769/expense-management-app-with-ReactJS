import React from 'react';
import './CalendarView.css';
import { FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';
import CurrencyModel from '../../models/CurrencyModel.js';

const CalendarView = ({ dateDisplay, currentDate, onPrevMonth, onNextMonth, onSelectDate, monthlyData, transactions }) => {
  const isEn = LanguageModel.getCurrentLanguage() === 'en';
  const daysOfWeek = isEn ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Adjust for Monday start
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const prevMonthLastDay = new Date(year, month, 0).getDate();
  
  const calendarDays = [];
  
  // Previous month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({ day: prevMonthLastDay - i, currentMonth: false });
  }
  
  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({ day: i, currentMonth: true });
  }
  
  // Next month padding
  const totalSlots = 42; // 6 weeks
  const nextMonthPadding = totalSlots - calendarDays.length;
  for (let i = 1; i <= nextMonthPadding; i++) {
    calendarDays.push({ day: i, currentMonth: false });
  }

  return (
    <div className="calendar-page">
      <header className="calendar-header">
        <div style={{ width: 40 }}></div>
        <span className="title">{LanguageModel.translate('tab_calendar')}</span>
        <FaSearch className="header-icon" />
      </header>

      <div className="date-selector">
        <FaChevronLeft onClick={onPrevMonth} />
        <div className="date-display">{dateDisplay}</div>
        <FaChevronRight onClick={onNextMonth} />
      </div>

      <div className="calendar-grid">
        <div className="weekdays">
          {daysOfWeek.map((day, idx) => (
            <div key={day} className={`weekday ${idx >= 5 ? 'weekend' : ''} ${idx === 6 ? 'sunday' : ''}`}>
              {day}
            </div>
          ))}
        </div>
        <div className="days">
          {calendarDays.map((dateObj, idx) => {
            const isToday = dateObj.day === new Date().getDate() && dateObj.currentMonth && month === new Date().getMonth() && year === new Date().getFullYear();
            const isSunday = idx % 7 === 6;
            const isSaturday = idx % 7 === 5;
            
            return (
              <div 
                key={idx} 
                className={`day-cell ${!dateObj.currentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                onClick={() => dateObj.currentMonth && onSelectDate(new Date(year, month, dateObj.day))}
              >
                <span className={`day-num ${isSunday ? 'sunday' : ''} ${isSaturday ? 'saturday' : ''}`}>
                    {dateObj.day}
                </span>
                {/* Potential for expense/income dots or numbers */}
              </div>
            );
          })}
        </div>
      </div>

      <div className="calendar-footer">
        <div className="summary-item">
          <span className="summary-label">{LanguageModel.translate('income')}</span>
          <span className="summary-value income">{CurrencyModel.formatAmount(monthlyData.income)}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">{LanguageModel.translate('expense')}</span>
          <span className="summary-value expense">{CurrencyModel.formatAmount(monthlyData.expense)}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">{LanguageModel.translate('total')}</span>
          <span className="summary-value total">
              {CurrencyModel.formatAmount(monthlyData.total)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
