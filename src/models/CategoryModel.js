class CategoryModel {
  constructor() {
    this.expenseCategories = [
      { id: '1', name: 'Ăn uống', icon: 'FaUtensils', color: '#ffb74d' },
      { id: '2', name: 'Chi tiêu hàng ngày', icon: 'FaPumpSoap', color: '#81c784' },
      { id: '3', name: 'Quần áo', icon: 'FaTshirt', color: '#64b5f6' },
      { id: '4', name: 'Mỹ phẩm', icon: 'FaMagic', color: '#f06292' },
      { id: '5', name: 'Phí giao lưu', icon: 'FaGlassCheers', color: '#ffd54f' },
      { id: '6', name: 'Y tế', icon: 'FaPills', color: '#81c784' },
      { id: '7', name: 'Giáo dục', icon: 'FaBook', color: '#e57373' },
      { id: '8', name: 'Tiền điện', icon: 'FaFaucet', color: '#4fc3f7' },
      { id: '9', name: 'Đi lại', icon: 'FaTrain', color: '#8d6e63' },
      { id: '10', name: 'Phí liên lạc', icon: 'FaMobileAlt', color: '#90a4ae' },
      { id: '11', name: 'Tiền nhà', icon: 'FaHome', color: '#ffb74d' },
      { id: '12', name: 'mua đồ dùng', icon: 'FaShoppingCart', color: '#ffd54f' },
      { id: '13', name: 'Túi vợ', icon: 'FaFemale', color: '#f06292' },
      { id: '14', name: 'nguy hiểm', icon: 'FaShip', color: '#e57373' },
      { id: '15', name: 'thuê phòng học', icon: 'FaStar', color: '#ffd54f' },
    ];

    this.incomeCategories = [
      { id: 'inc_1', name: 'Tiền lương', icon: 'FaWallet', color: '#81c784' },
      { id: 'inc_2', name: 'Tiền phụ cấp', icon: 'FaPiggyBank', color: '#ffb74d' },
      { id: 'inc_3', name: 'Tiền thưởng', icon: 'FaGift', color: '#f06292' },
      { id: 'inc_4', name: 'Thu nhập phụ', icon: 'FaMoneyBillWave', color: '#64b5f6' },
      { id: 'inc_5', name: 'Đầu tư', icon: 'FaCoins', color: '#4db6ac' },
      { id: 'inc_6', name: 'Thu nhập tạm thời', icon: 'FaHandHoldingUsd', color: '#ba68c8' },
      { id: 'inc_7', name: 'tiền chung', icon: 'FaHome', color: '#e57373' },
    ];
  }

  getCategories(type) {
    return type === 'income' ? [...this.incomeCategories] : [...this.expenseCategories];
  }

  addCategory(type, category) {
    if (type === 'income') {
      this.incomeCategories.push(category);
    } else {
      this.expenseCategories.push(category);
    }
  }

  updateCategory(type, id, updatedData) {
    const list = type === 'income' ? this.incomeCategories : this.expenseCategories;
    const index = list.findIndex(c => c.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...updatedData };
    }
  }

  deleteCategory(type, id) {
    if (type === 'income') {
      this.incomeCategories = this.incomeCategories.filter(c => c.id !== id);
    } else {
      this.expenseCategories = this.expenseCategories.filter(c => c.id !== id);
    }
  }

  reorderCategories(type, newOrder) {
      if (type === 'income') {
          this.incomeCategories = newOrder;
      } else {
          this.expenseCategories = newOrder;
      }
  }
}

export default new CategoryModel();
