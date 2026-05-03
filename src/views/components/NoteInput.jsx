import React from 'react';
import './NoteInput.css';
import LanguageModel from '../../models/LanguageModel.js';

export default function NoteInput({ note, onNoteChange }) {
    return (
        <div className='note-input-container'>
            <span className='note-label'>{LanguageModel.translate('note')}</span>
            <div className='note-input-box'>
                <input 
                    type="text" 
                    className='note-input-field' 
                    placeholder={LanguageModel.translate('note')}
                    value={note}
                    onChange={(e) => onNoteChange(e.target.value)}
                />
            </div>
        </div>
    )
}
