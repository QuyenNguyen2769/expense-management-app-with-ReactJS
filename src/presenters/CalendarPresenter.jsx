import React, { useState, useEffect, useCallback } from 'react';
import CalendarView from '../views/pages/CalendarView';
import TransactionModel from '../models/TransactionModel';
import LanguageModel from '../models/LanguageModel.js';

export default function CalendarPresenter({ currentDate, onPrevMonth, onNextMonth, onSelectDate }) {
    const [monthlyData, setMonthlyData] = useState({ income: 0, expense: 0, total: 0 });
    const [calendarTransactions, setCalendarTransactions] = useState([]);

    const fetchMonthlyData = useCallback(async () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        const transactions = await TransactionModel.getTransactionsByMonth(year, month);
        
        let income = 0;
        let expense = 0;

        transactions.forEach(t => {
            const amount = Number(t.amount) || 0;
            if (t.type === 'income') income += amount;
            else if (t.type === 'expense') expense += amount;
        });

        setMonthlyData({
            income,
            expense,
            total: income - expense
        });
        setCalendarTransactions(transactions);
    }, [currentDate]);

    useEffect(() => {
        fetchMonthlyData();
    }, [fetchMonthlyData]);

    const formatDatetoString = (dateObj) => {
        const lang = LanguageModel.getCurrentLanguage();
        const month = dateObj.getMonth() + 1;
        const year = dateObj.getFullYear();
        
        const firstDay = new Date(year, dateObj.getMonth(), 1);
        const lastDay = new Date(year, dateObj.getMonth() + 1, 0);

        if (lang === 'en') {
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            return `${months[dateObj.getMonth()]} ${year} (${String(firstDay.getDate()).padStart(2,'0')}/${String(month).padStart(2,'0')} - ${String(lastDay.getDate()).padStart(2,'0')}/${String(month).padStart(2,'0')})`;
        } else {
            const mStr = String(month).padStart(2, '0');
            return `${mStr}/${year} (${String(firstDay.getDate()).padStart(2,'0')}/${mStr} - ${String(lastDay.getDate()).padStart(2,'0')}/${mStr})`;
        }
    }

    return (
        <CalendarView 
            dateDisplay={formatDatetoString(currentDate)}
            currentDate={currentDate}
            onPrevMonth={onPrevMonth}
            onNextMonth={onNextMonth}
            onSelectDate={onSelectDate}
            monthlyData={monthlyData}
            transactions={calendarTransactions}
        />
    );
}
