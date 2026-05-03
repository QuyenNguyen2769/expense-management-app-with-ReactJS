import React from 'react';
import TransactionToggle from '../components/TransactionToggle';
import DateSelector from '../components/DateSelector';
import NoteInput from '../components/NoteInput';
import AmountInput from '../components/AmountInput';
import CategorySelector from '../components/CategorySelector';
import SaveButton from '../components/SaveButton';

// Đã gom các props vào đúng ngoặc nhọn
export default function InputView({
  transactionType,
  handleTypeChange,
  dateDisplay,
  onPrevDay,
  onNextDay,
  currentDate,
  onSelectDate,
  note,
  onNoteChange,
  amount,
  onAmountChange,
  categoryId,
  onCategorySelect,
  onSaveTransaction
}) {
    return (
        <div className='input-form-card'>
            {/* Nút thu/chi */}
            <TransactionToggle 
                activeType={transactionType}
                onTypeChange={handleTypeChange}
            />    
            
            {/* nút chọn ngày tháng */}
            <DateSelector 
                dateDisplay={dateDisplay}
                onPrevDay={onPrevDay}
                onNextDay={onNextDay}
                currentDate={currentDate}
                onSelectDate={onSelectDate}
            />
            
            <div className="input-divider" style={{ borderBottom: '1px solid #eee', width: '90%', margin: '0 auto' }}></div>
            
            {/* Phần ghi chú */}
            <NoteInput 
                note={note}
                onNoteChange={onNoteChange}
            />

            <div className="input-divider" style={{ borderBottom: '1px solid #eee', width: '90%', margin: '0 auto' }}></div>
            
            {/* Phần Tiền chi / Tiền thu */}
            <AmountInput 
                amount={amount}
                onAmountChange={onAmountChange}
                transactionType={transactionType}
            />
            
            <div className="input-divider" style={{ borderBottom: '1px solid #eee', width: '90%', margin: '0 auto' }}></div>
            
            {/* Phần Danh mục */}
            <CategorySelector 
                categoryId={categoryId}
                onCategorySelect={onCategorySelect}
                transactionType={transactionType}
            />

            {/* Nút Lưu giao dịch */}
            <SaveButton 
                transactionType={transactionType}
                onSave={onSaveTransaction}
            />
    </div>
  );
}