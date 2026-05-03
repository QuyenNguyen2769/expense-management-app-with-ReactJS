import React from 'react';
import './ReportSummary.css';

export default function ReportSummary({ expense, income, total }) {
    
    const formatCurrency = (val) => {
        return new Intl.NumberFormat('vi-VN').format(Math.abs(val)) + 'đ';
    };

    const expenseStr = `-${formatCurrency(expense || 0)}`;
    const incomeStr = `+${formatCurrency(income || 0)}`;
    const totalColor = total > 0 ? 'income-color' : (total < 0 ? 'expense-color' : '');
    const totalStr = total > 0 ? `+${formatCurrency(total)}` : (total < 0 ? `-${formatCurrency(total)}` : `+0đ`);

    return (
        <div className="report-summary-container">
            <div className="summary-row border-bottom">
                <div className="summary-col border-right">
                    <span className="summary-label">Chi tiêu</span>
                    <span className="summary-val expense-color">{expenseStr}</span>
                </div>
                <div className="summary-col">
                    <span className="summary-label">Thu nhập</span>
                    <span className="summary-val income-color">{incomeStr}</span>
                </div>
            </div>
            <div className="summary-row">
                <div className="summary-col full-width">
                    <span className="summary-label">Thu chi</span>
                    <span className={`summary-val ${totalColor}`}>{totalStr}</span>
                </div>
            </div>
        </div>
    );
}
