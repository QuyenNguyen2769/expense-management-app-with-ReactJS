import React from 'react';
import './SaveButton.css';
import LanguageModel from '../../models/LanguageModel.js';

export default function SaveButton({ onSave, transactionType }) {
    const label = transactionType === 'expense' ? LanguageModel.translate('save') + ' ' + LanguageModel.translate('expense') : LanguageModel.translate('save') + ' ' + LanguageModel.translate('income');
    
    return (
        <div className="save-button-container">
            <button className="save-button-pill" onClick={onSave}>
                {label}
            </button>
        </div>
    );
}
