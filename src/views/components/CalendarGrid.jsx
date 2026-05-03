import React from 'react';
import './CalendarGrid.css';

export default function CalendarGrid({ currentDate, onSelectDate }) {
    const realToday = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Số ngày trong tháng hiện tại
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Chuyển Chủ nhật (0) thành index 6, Thứ hai (1) thành index 0...
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const allDays = [];
    
    // Điền ngày tháng trước
    for (let i = startOffset - 1; i >= 0; i--) {
        allDays.push({
            day: daysInPrevMonth - i,
            isCurrentMonth: false,
            isSelected: false,
            isRealToday: false,
        });
    }
    
    // Điền ngày tháng này
    for (let i = 1; i <= daysInMonth; i++) {
        allDays.push({
            day: i,
            isCurrentMonth: true,
            isSelected: i === currentDate.getDate(),
            isRealToday: year === realToday.getFullYear() && month === realToday.getMonth() && i === realToday.getDate()
        });
    }
    
    // Điền ngày tháng sau để đủ lưới lưới 35 hoặc 42 ô
    const totalCells = allDays.length;
    const remainingCells = (totalCells > 35 ? 42 : 35) - totalCells;
    for (let i = 1; i <= remainingCells; i++) {
        allDays.push({
            day: i,
            isCurrentMonth: false,
            isSelected: false,
            isRealToday: false
        });
    }
    
    const dayHeaders = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    
    return (
        <div className="calendar-grid-container">
            <div className="calendar-header-row">
                {dayHeaders.map((dh, idx) => (
                    <div key={idx} className={`header-cell ${idx === 5 ? 'saturday' : ''} ${idx === 6 ? 'sunday' : ''}`}>
                        {dh}
                    </div>
                ))}
            </div>
            <div className="calendar-body">
                {allDays.map((d, idx) => {
                    const colIdx = idx % 7;
                    const isSat = colIdx === 5;
                    const isSun = colIdx === 6;
                    
                    let classes = "day-cell";
                    if (!d.isCurrentMonth) classes += " muted";
                    if (d.isCurrentMonth && isSat) classes += " saturday-text";
                    if (d.isCurrentMonth && isSun) classes += " sunday-text";
                    if (d.isRealToday) classes += " real-today";
                    if (d.isSelected) classes += " selected";
                    
                    const handleClick = () => {
                        if (onSelectDate) {
                            let targetMonth = month;
                            let targetYear = year;
                            if (!d.isCurrentMonth) {
                                if (idx < 15 && d.day > 15) {
                                    targetMonth = month - 1;
                                } else if (idx > 15 && d.day < 15) {
                                    targetMonth = month + 1;
                                }
                            }
                            onSelectDate(new Date(targetYear, targetMonth, d.day));
                        }
                    };

                    return (
                        <div key={idx} className={classes} onClick={handleClick} style={{ cursor: onSelectDate ? 'pointer' : 'default' }}>
                            <span className="day-number">{d.day}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
