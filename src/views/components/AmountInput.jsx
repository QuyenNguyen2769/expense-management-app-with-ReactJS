import React from 'react';
import './AmountInput.css';
import LanguageModel from '../../models/LanguageModel.js';
import CurrencyModel from '../../models/CurrencyModel.js';

export default function AmountInput({ amount, onAmountChange, transactionType }) {
    const labelText = transactionType === 'income' ? LanguageModel.translate('income') : LanguageModel.translate('expense');
    const currency = CurrencyModel.getCurrentCurrency();
    const isVND = currency.code === 'VND';

    return (
        <div className='amount-input-container'>
            <span className='amount-label'>{labelText}</span>
            <div className='amount-input-box'>
                <input 
                    type="number" 
                    className='amount-input-field' 
                    placeholder="0"
                    value={amount}
                    onChange={(e) => onAmountChange(e.target.value)}
                    onWheel={(e) => e.target.blur()}
                />
            </div>
            <span className='amount-currency'>
                {isVND ? '.000 đ' : currency.symbol}
            </span>
        </div>
    )
}
