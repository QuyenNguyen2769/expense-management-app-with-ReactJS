import React from 'react'
import './TransactionToggle.css'
import LanguageModel from '../../models/LanguageModel.js'

export default function TransactionToggle({activeType, onTypeChange}) {
    return (
    <div className='transaction-toggle-container'>
        {/* chuyển đổi màu khi chọn loại giao dịch */}
        <button className={`toggle-btn 
        ${activeType === 'expense' ? 'active' : ''}`} 
        onClick={() => onTypeChange('expense')}>{LanguageModel.translate('expense')}</button>
        <button className={`toggle-btn 
        ${activeType === 'income' ? 'active' : ''}`} 
        onClick={() => onTypeChange('income')}>{LanguageModel.translate('income')}</button>
    </div>
  )
}
