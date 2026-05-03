import React, {useState} from "react";
import InputView from "../views/pages/InputView";
import TransactionModel from "../models/TransactionModel";
import LanguageModel from "../models/LanguageModel.js";

export default function InputPresenter({ currentDate, onPrevDay, onNextDay, onSelectDate }) {
    const [type,setType] = useState('expense');
    
    //hàm xử lý khi người dùng bấm nút
    const onTypeChange = (newType) =>{
        setType(newType); 
        setCategoryId(newType === 'expense' ? '1' : 'inc_1');
    }

    //hàm hỗ trợ dịch ngày
    const formatDatetoString = (dateObj) => {
        const lang = LanguageModel.getCurrentLanguage();
        const day = String(dateObj.getDate()).padStart(2,'0'); 
        const month = String(dateObj.getMonth() + 1).padStart(2,'0'); 
        const year = dateObj.getFullYear();
        
        if (lang === 'en') {
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            return `${months[dateObj.getMonth()]} ${day}, ${year} (${daysOfWeek[dateObj.getDay()]})`;
        } else {
            const daysOfWeek = ['CN', 'Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
            const dayOfWeek = daysOfWeek[dateObj.getDay()];
            return `${day}/${month}/${year} (${dayOfWeek})`;
        }
    }

    const [note, setNote] = useState('');
    const handleNoteChange = (newNote) => {
        setNote(newNote);
    }

    const [amount, setAmount] = useState('');
    const handleAmountChange = (newAmount) => {
        setAmount(newAmount);
    }

    const [categoryId, setCategoryId] = useState('1');
    const handleCategorySelect = (id) => {
        setCategoryId(id);
    }

    const handleSaveTransaction = async () => {
        if (!amount) {
            alert(LanguageModel.translate('amount_placeholder'));
            return;
        }

        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${String(currentDate.getDate()).padStart(2,'0')}`;

        // Chuyển đổi an toàn: loại bỏ mọi ký tự lạ, giữ lại số
        const numericAmount = Number(amount.toString().replace(/[^0-9]/g, '')) || 0;
        
        console.log('Saving transaction:', { date: dateStr, amount: numericAmount, type });

        await TransactionModel.saveTransaction({
            id: Date.now().toString(),
            date: dateStr,
            type: type,
            amount: numericAmount,
            note: note,
            categoryId: categoryId
        });

        alert(LanguageModel.translate('save_success'));
        // Xóa form sau khi lưu
        setAmount('');
        setNote('');
    };

    return (
        <div>
            <InputView
                transactionType={type}
                handleTypeChange={onTypeChange}
                dateDisplay={formatDatetoString(currentDate)}
                onPrevDay={onPrevDay}
                onNextDay={onNextDay}
                currentDate={currentDate}
                onSelectDate={onSelectDate}
                note={note}
                onNoteChange={handleNoteChange}
                amount={amount}
                onAmountChange={handleAmountChange}
                categoryId={categoryId}
                onCategorySelect={handleCategorySelect}
                onSaveTransaction={handleSaveTransaction}
            />
        </div>
    );
}