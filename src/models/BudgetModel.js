class BudgetModel {
  constructor() {
    this.budgets = JSON.parse(localStorage.getItem('budgets')) || {
      total: 0,
      categories: {} // { categoryId: amount }
    };
  }

  getBudgets() {
    return { ...this.budgets };
  }

  saveBudget(total, categoryBudgets) {
    this.budgets = {
      total: Number(total),
      categories: categoryBudgets || {}
    };
    localStorage.setItem('budgets', JSON.stringify(this.budgets));
  }

  getCategoryBudget(categoryId) {
    return this.budgets.categories[categoryId] || 0;
  }

  getTotalBudget() {
    return this.budgets.total || 0;
  }
}

export default new BudgetModel();
