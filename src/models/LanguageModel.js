class LanguageModel {
  static translations = {
    vi: {
      // Categories
      cat_food: 'Ăn uống',
      cat_daily: 'Chi tiêu hàng ngày',
      cat_clothes: 'Quần áo',
      cat_cosmetic: 'Mỹ phẩm',
      cat_social: 'Phí giao lưu',
      cat_medical: 'Y tế',
      cat_edu: 'Giáo dục',
      cat_elec: 'Tiền điện',
      cat_transport: 'Đi lại',
      cat_comm: 'Phí liên lạc',
      cat_rent: 'Tiền nhà',
      cat_item: 'Mua đồ dùng',
      cat_wife: 'Túi vợ',
      cat_danger: 'Nguy hiểm',
      cat_rent_room: 'Thuê phòng học',
      cat_salary: 'Tiền lương',
      cat_bonus: 'Tiền thưởng',
      cat_extra: 'Thu nhập phụ',
      cat_other: 'Khác',

      // Common
      back: 'Quay lại',
      save: 'Lưu',
      cancel: 'Hủy',
      delete: 'Xóa',
      confirm: 'Xác nhận',
      total: 'Tổng',
      expense: 'Chi tiêu',
      income: 'Thu nhập',
      balance: 'Thu chi',
      today: 'Hôm nay',
      month: 'Tháng',
      year: 'Năm',
      not_set: 'Chưa đặt',
      over: 'Vượt',
      date: 'Ngày',
      
      // Tabs
      tab_input: 'Nhập vào',
      tab_calendar: 'Lịch',
      tab_report: 'Báo cáo',
      tab_budget: 'Ngân sách',
      tab_other: 'Khác',
      
      // Input Page
      category: 'Danh mục',
      note: 'Ghi chú',
      amount_placeholder: 'Nhập số tiền',
      save_success: 'Đã lưu giao dịch!',
      
      // Calendar & Report
      daily_total: 'Tổng trong ngày',
      no_transactions: 'Không có giao dịch',
      monthly_stat: 'Thống kê tháng',
      
      // Other Page
      basic_settings: 'Cài đặt cơ bản',
      recurring: 'Chi phí cố định và thu nhập định kì',
      change_theme: 'Thay đổi màu chủ đề',
      change_icon: 'Thay đổi biểu tượng ứng dụng',
      report_year: 'Báo cáo trong năm',
      report_cat_year: 'Báo cáo danh mục trong năm',
      help: 'Trợ giúp',
      about: 'Thông tin ứng dụng',
      language: 'Thay đổi ngôn ngữ',
      currency: 'Thay đổi tiền tệ',
      
      // Report
      monthly: 'Hàng Tháng',
      yearly: 'Hàng Năm',
      no_data: 'Không có dữ liệu trong thời gian này',
      analysis: 'Phân tích chi tiêu',
      
      // Budget
      budget_limit: 'Hạn mức ngân sách',
      remaining: 'Còn lại',
      spent: 'Đã chi',
      total_income_month: 'Tổng thu nhập tháng này',
      copy_last_month: 'Sao chép thiết lập tháng trước',
      total_budget: 'Tổng ngân sách',
      
      // Basic Settings
      management: 'QUẢN LÝ THU CHI',
      system: 'HỆ THỐNG',
      delete_all: 'Xóa tất cả dữ liệu',
      confirm_delete_title: 'Xác nhận xóa',
      confirm_delete_msg: 'Bạn có chắc chắn muốn xóa tất cả dữ liệu? Hành động này sẽ không thể hoàn tác.'
    },
    en: {
      // Categories
      cat_food: 'Dining',
      cat_daily: 'Daily Expense',
      cat_clothes: 'Clothes',
      cat_cosmetic: 'Cosmetic',
      cat_social: 'Social',
      cat_medical: 'Medical',
      cat_edu: 'Education',
      cat_elec: 'Electricity',
      cat_transport: 'Transport',
      cat_comm: 'Communication',
      cat_rent: 'Rent',
      cat_item: 'Household',
      cat_wife: 'Wife Pocket',
      cat_danger: 'Emergency',
      cat_rent_room: 'Study Room',
      cat_salary: 'Salary',
      cat_bonus: 'Bonus',
      cat_extra: 'Extra Income',
      cat_other: 'Other',

      // Common
      back: 'Back',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      confirm: 'Confirm',
      total: 'Total',
      expense: 'Expense',
      income: 'Income',
      balance: 'Balance',
      today: 'Today',
      month: 'Month',
      year: 'Year',
      not_set: 'Not set',
      over: 'Over',
      date: 'Date',
      
      // Tabs
      tab_input: 'Input',
      tab_calendar: 'Calendar',
      tab_report: 'Report',
      tab_budget: 'Budget',
      tab_other: 'Other',

      // Input Page
      category: 'Category',
      note: 'Note',
      amount_placeholder: 'Enter amount',
      save_success: 'Transaction saved!',
      
      // Calendar & Report
      daily_total: 'Daily Total',
      no_transactions: 'No transactions',
      monthly_stat: 'Monthly Statistics',
      
      // Other Page
      basic_settings: 'Basic Settings',
      recurring: 'Recurring Transactions',
      change_theme: 'Change Theme Color',
      change_icon: 'Change App Icon',
      report_year: 'Yearly Report',
      report_cat_year: 'Yearly Category Report',
      help: 'Help',
      about: 'About App',
      language: 'Change Language',
      currency: 'Change Currency',
      
      // Report
      monthly: 'Monthly',
      yearly: 'Yearly',
      no_data: 'No data for this period',
      analysis: 'Expense Analysis',

      // Budget
      budget_limit: 'Budget Limit',
      remaining: 'Remaining',
      spent: 'Spent',
      total_income_month: 'Total Income This Month',
      copy_last_month: 'Copy last month settings',
      total_budget: 'Total Budget',

      // Basic Settings
      management: 'TRANSACTION MANAGEMENT',
      system: 'SYSTEM',
      delete_all: 'Delete All Data',
      confirm_delete_title: 'Confirm Delete',
      confirm_delete_msg: 'Are you sure you want to delete all data? This action cannot be undone.'
    }
  };

  static categoryMap = {
    'Ăn uống': 'cat_food',
    'Chi tiêu hàng ngày': 'cat_daily',
    'Quần áo': 'cat_clothes',
    'Mỹ phẩm': 'cat_cosmetic',
    'Phí giao lưu': 'cat_social',
    'Y tế': 'cat_medical',
    'Giáo dục': 'cat_edu',
    'Tiền điện': 'cat_elec',
    'Đi lại': 'cat_transport',
    'Phí liên lạc': 'cat_comm',
    'Tiền nhà': 'cat_rent',
    'mua đồ dùng': 'cat_item',
    'Túi vợ': 'cat_wife',
    'nguy hiểm': 'cat_danger',
    'thuê phòng học': 'cat_rent_room',
    'Tiền lương': 'cat_salary',
    'Tiền thưởng': 'cat_bonus',
    'Thu nhập phụ': 'cat_extra',
    'Khác': 'cat_other'
  };

  static translateCategory(catName) {
    const key = this.categoryMap[catName];
    if (key) return this.translate(key);
    return catName;
  }

  static getCurrentLanguage() {
    return localStorage.getItem('app_language') || 'vi';
  }

  static setLanguage(langCode) {
    localStorage.setItem('app_language', langCode);
    window.dispatchEvent(new Event('languageChange'));
  }

  static translate(key) {
    const lang = this.getCurrentLanguage();
    // Dự phòng: Nếu không tìm thấy ngôn ngữ trong từ điển, mặc định dùng tiếng Việt
    const dictionary = this.translations[lang] || this.translations['vi'];
    return dictionary[key] || key;
  }
}

export default LanguageModel;
