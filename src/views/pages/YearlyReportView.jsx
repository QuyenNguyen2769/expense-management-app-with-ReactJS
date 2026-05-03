import React, { useState, useMemo } from 'react';
import './ReportView.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import LanguageModel from '../../models/LanguageModel.js';
import CurrencyModel from '../../models/CurrencyModel.js';

const YearlyReportView = ({ transactions, onBack }) => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [type, setType] = useState('expense'); // 'expense', 'income', 'total'

  const isVi = LanguageModel.getCurrentLanguage() === 'vi';

  const data = useMemo(() => {
    const monthlyData = Array.from({ length: 12 }, (_, i) => ({
      name: isVi ? `T${i + 1}` : `M${i + 1}`,
      expense: 0,
      income: 0,
      total: 0,
      monthIdx: i
    }));

    transactions.forEach(t => {
      if (!t.date) return;
      const [tYear, tMonth] = t.date.split('-');
      if (parseInt(tYear) === year) {
        const m = parseInt(tMonth) - 1;
        const amount = Number(t.amount) || 0;
        if (t.type === 'expense') monthlyData[m].expense += amount;
        else monthlyData[m].income += amount;
      }
    });

    monthlyData.forEach(m => {
      m.total = m.income - m.expense;
      m.value = type === 'expense' ? m.expense : (type === 'income' ? m.income : m.total);
    });

    return monthlyData;
  }, [transactions, year, type, isVi]);

  const stats = useMemo(() => {
    const total = data.reduce((sum, m) => sum + m.value, 0);
    const activeMonths = data.filter(m => m.value !== 0).length || 1;
    return {
        total,
        average: total / activeMonths
    };
  }, [data]);

  const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#ff8c00';

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{isVi ? 'Báo cáo trong năm' : 'Yearly Report'}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content" style={{ padding: 0 }}>
        <div className="year-selector-bar">
            <FaChevronLeft onClick={() => setYear(year - 1)} />
            <div className="year-info">
                <span className="year-val">{year}</span>
                <span className="year-range">(01/01 - 31/12)</span>
            </div>
            <FaChevronRight onClick={() => setYear(year + 1)} />
        </div>

        <div className="report-type-tabs">
            <button className={type === 'expense' ? 'active' : ''} onClick={() => setType('expense')}>
                {isVi ? 'Chi tiêu' : 'Expense'}
            </button>
            <button className={type === 'income' ? 'active' : ''} onClick={() => setType('income')}>
                {isVi ? 'Thu nhập' : 'Income'}
            </button>
            <button className={type === 'total' ? 'active' : ''} onClick={() => setType('total')}>
                {isVi ? 'Tổng' : 'Total'}
            </button>
        </div>

        <div className="report-chart-card">
              <div className="chart-header">
                <div className="chart-legend">
                  <div className="legend-item"><span className="dot expense"></span>{isVi ? 'Chi tiêu' : 'Expense'}</div>
                  <div className="legend-item"><span className="dot income"></span>{isVi ? 'Thu nhập' : 'Income'}</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" aspect={1.5}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#666'}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: '#f5f5f5'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}
                  />
                  {type === 'total' ? (
                      <Bar dataKey="total" radius={[4, 4, 0, 0]} barSize={20}>
                          {data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.total >= 0 ? 'var(--income-color)' : 'var(--expense-color)'} />
                          ))}
                      </Bar>
                  ) : (
                      <Bar dataKey="value" fill={type === 'expense' ? 'var(--expense-color)' : 'var(--income-color)'} radius={[4, 4, 0, 0]} barSize={20} />
                  )}
                </BarChart>
              </ResponsiveContainer>
        </div>

        <div className="yearly-summary-info">
            <div className="summary-row-alt">
                <span>{isVi ? 'Tổng' : 'Total'}</span>
                <span className="val blue">{CurrencyModel.formatAmount(stats.total)}</span>
            </div>
            <div className="summary-row-alt">
                <span>{isVi ? 'Trung bình' : 'Average'}</span>
                <span className="val blue">{CurrencyModel.formatAmount(stats.average)}</span>
            </div>
        </div>

        <div className="report-list-section">
            <h3 className="section-title">{isVi ? 'Chi tiết giao dịch' : 'Transaction Details'}</h3>
            {transactions.filter(t => t.date.startsWith(year)).length === 0 ? (
            <div className="no-data-msg">{isVi ? 'Không có dữ liệu' : 'No data'}</div>
            ) : (
            <div className="report-list-container">
                {transactions
                    .filter(t => t.date.startsWith(year))
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .map(t => (
                    <div key={t.id} className="report-list-item">
                        <div className="item-info">
                            <div className="item-date">{t.date}</div>
                            <div className="item-note">{t.note || (isVi ? 'Ghi chú trống' : 'No note')}</div>
                        </div>
                        <div className={`item-amount ${t.type}`}>
                            {t.type === 'income' ? '+' : '-'}{CurrencyModel.formatAmount(t.amount)}
                        </div>
                    </div>
                    ))}
            </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default YearlyReportView;
