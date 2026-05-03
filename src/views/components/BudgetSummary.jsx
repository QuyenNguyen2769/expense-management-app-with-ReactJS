import React, { useState, useEffect } from 'react';
import './BudgetSummary.css';
import { FaPencilAlt, FaExclamationTriangle } from 'react-icons/fa';

export default function BudgetSummary({ budget, spent, onUpdateBudget }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editAmount, setEditAmount] = useState('');
    const [animatedSpent, setAnimatedSpent] = useState(0);

    // Animate the spent amount on mount or update
    useEffect(() => {
        setAnimatedSpent(0);
        const duration = 1000; // ms
        const frames = 60;
        const step = spent / frames;
        let current = 0;
        
        const interval = setInterval(() => {
            current += step;
            if (current >= spent) {
                setAnimatedSpent(spent);
                clearInterval(interval);
            } else {
                setAnimatedSpent(current);
            }
        }, duration / frames);

        return () => clearInterval(interval);
    }, [spent]);

    const formatCurrency = (amount) => {
        return Math.floor(amount).toLocaleString('vi-VN') + ' đ';
    };

    const handleEditClick = () => {
        setEditAmount(budget > 0 ? budget.toString() : '');
        setIsEditing(true);
    };

    const handleSave = () => {
        const val = parseInt(editAmount, 10);
        if (!isNaN(val) && val >= 0) {
            onUpdateBudget(val);
        }
        setIsEditing(false);
    };

    const percentage = budget > 0 ? Math.min(100, (animatedSpent / budget) * 100) : 0;
    const isWarning = percentage >= 80 && percentage < 100;
    const isDanger = percentage >= 100;
    const remaining = budget - spent;
    
    // SVG Circle setup
    const size = 200;
    const strokeWidth = 14;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    let progressColor = '#34c759'; // Green
    if (isWarning) progressColor = '#ff9500'; // Orange
    if (isDanger) progressColor = '#ff3b30'; // Red

    return (
        <div className="budget-summary-container">
            <div className="budget-card">
                <div className="budget-header">
                    <h2 className="budget-title">Ngân sách tháng này</h2>
                    <button className="edit-budget-btn" onClick={handleEditClick}>
                        <FaPencilAlt />
                    </button>
                </div>

                <div className="progress-circle-container">
                    <svg width={size} height={size}>
                        <circle
                            stroke="#f0f0f0"
                            strokeWidth={strokeWidth}
                            fill="transparent"
                            r={radius}
                            cx={size / 2}
                            cy={size / 2}
                        />
                        <circle
                            stroke={progressColor}
                            strokeWidth={strokeWidth}
                            strokeLinecap="round"
                            fill="transparent"
                            r={radius}
                            cx={size / 2}
                            cy={size / 2}
                            style={{
                                strokeDasharray: circumference,
                                strokeDashoffset: strokeDashoffset,
                                transition: 'stroke-dashoffset 0.1s linear, stroke 0.3s ease'
                            }}
                            transform={`rotate(-90 ${size/2} ${size/2})`}
                        />
                    </svg>
                    <div className="progress-info">
                        <span className="progress-label">Đã chi</span>
                        <span className="progress-amount">{formatCurrency(animatedSpent)}</span>
                    </div>
                </div>

                <div className="budget-stats">
                    <div className="stat-item">
                        <span className="stat-label">Tổng ngân sách</span>
                        <span className="stat-value">{formatCurrency(budget)}</span>
                    </div>
                    <div className="stat-item right">
                        <span className="stat-label">Còn lại</span>
                        <span className={`stat-value remaining ${isDanger ? 'danger' : isWarning ? 'warning' : ''}`}>
                            {remaining < 0 ? 'Vượt quá ' + formatCurrency(Math.abs(remaining)) : formatCurrency(remaining)}
                        </span>
                    </div>
                </div>
            </div>

            {isWarning && !isDanger && (
                <div className="budget-warning-banner">
                    <FaExclamationTriangle className="budget-warning-icon" />
                    <span className="budget-warning-text">Sắp vượt quá ngân sách! Chi tiêu đang ở mức {(percentage).toFixed(0)}%.</span>
                </div>
            )}

            {isDanger && budget > 0 && (
                <div className="budget-warning-banner danger">
                    <FaExclamationTriangle className="budget-warning-icon" />
                    <span className="budget-warning-text">Đã vượt quá ngân sách tháng này!</span>
                </div>
            )}

            {isEditing && (
                <div className="budget-modal-overlay">
                    <div className="budget-modal">
                        <h3>Thiết lập ngân sách</h3>
                        <input 
                            type="number" 
                            value={editAmount}
                            onChange={(e) => setEditAmount(e.target.value)}
                            placeholder="Nhập số tiền..."
                            autoFocus
                        />
                        <div className="budget-modal-actions">
                            <button className="budget-modal-btn cancel" onClick={() => setIsEditing(false)}>Hủy</button>
                            <button className="budget-modal-btn save" onClick={handleSave}>Lưu</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
