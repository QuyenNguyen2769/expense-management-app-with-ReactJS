import { useState } from 'react'
import './App.css'
import InputPresenter from './presenters/InputPresenter'
import CalendarPresenter from './presenters/CalendarPresenter'
import ReportPresenter from './presenters/ReportPresenter'
import BudgetPresenter from './presenters/BudgetPresenter'
import BottomNav from './views/components/BottomNav'
import OtherPage from './views/pages/OtherPage'
import CategoryManagementPage from './views/pages/CategoryManagementPage'
import CreateCategoryPage from './views/pages/CreateCategoryPage'
import BudgetSettingsPage from './views/pages/BudgetSettingsPage'
import HelpPage from './views/pages/HelpPage'
import BasicSettingsView from './views/pages/BasicSettingsView'
import RecurringListView from './views/pages/RecurringListView'
import RecurringEditView from './views/pages/RecurringEditView'
import InitialBalancePage from './views/pages/InitialBalancePage'
import ThemeSettingsPage from './views/pages/ThemeSettingsPage'
import AboutPage from './views/pages/AboutPage'
import LanguageSettingsPage from './views/pages/LanguageSettingsPage'
import CurrencySettingsPage from './views/pages/CurrencySettingsPage'
import YearlyReportView from './views/pages/YearlyReportView'
import FullPeriodReportView from './views/pages/FullPeriodReportView'
import AdvancedCategoryReportView from './views/pages/AdvancedCategoryReportView'
import CategoryModel from './models/CategoryModel'
import TransactionModel from './models/TransactionModel'
import BudgetModel from './models/BudgetModel'
import BalanceModel from './models/BalanceModel'
import ThemeModel from './models/ThemeModel'
import LanguageModel from './models/LanguageModel.js'
import CurrencyModel from './models/CurrencyModel'
import { useEffect } from 'react'

function App() {
  const [activeTab, setActiveTab] = useState('input');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [lang, setLang] = useState(LanguageModel.getCurrentLanguage());
  const [, setCurrency] = useState(CurrencyModel.getCurrentCurrency());
  const [transactions, setTransactions] = useState([]);
  const [expenseCategories, setExpenseCategories] = useState([]);
  const [incomeCategories, setIncomeCategories] = useState([]);
  const [initialBalance, setInitialBalance] = useState(BalanceModel.getInitialBalance());

  useEffect(() => {
    const fetchData = async () => {
      console.log('Fetching fresh data for reports...');
      const trans = await TransactionModel.getAll();
      const expCats = await CategoryModel.getCategories('expense');
      const incCats = await CategoryModel.getCategories('income');
      
      setTransactions([...trans]); // Force new reference
      setExpenseCategories([...expCats]);
      setIncomeCategories([...incCats]);
      setInitialBalance(BalanceModel.getInitialBalance());
    };
    
    fetchData();
    
    window.addEventListener('transactionChanged', fetchData);
    window.addEventListener('categoryChanged', fetchData);
    window.addEventListener('balanceChanged', fetchData);
    
    return () => {
      window.removeEventListener('transactionChanged', fetchData);
      window.removeEventListener('categoryChanged', fetchData);
      window.removeEventListener('balanceChanged', fetchData);
    };
  }, []);

  useEffect(() => {
    // Initialize theme on app load
    const currentTheme = ThemeModel.getCurrentTheme();
    ThemeModel.applyTheme(currentTheme.color, currentTheme.lightColor);

    const handleLangChange = () => {
      setLang(LanguageModel.getCurrentLanguage());
    };
    const handleCurrencyChange = () => {
      setCurrency(CurrencyModel.getCurrentCurrency());
    };
    
    window.addEventListener('languageChange', handleLangChange);
    window.addEventListener('currencyChange', handleCurrencyChange);
    
    return () => {
      window.removeEventListener('languageChange', handleLangChange);
      window.removeEventListener('currencyChange', handleCurrencyChange);
    };
  }, []);

  const handlePrevDay = () =>{
      const newDate = new Date(currentDate);
      newDate.setDate(currentDate.getDate() - 1); 
      setCurrentDate(newDate); 
  };

  const handleNextDay = () =>{
      const newDate = new Date(currentDate);
      newDate.setDate(currentDate.getDate() + 1); 
      setCurrentDate(newDate);
  };

  const handleGoToToday = () => {
    setCurrentDate(new Date());
  };

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  return (
    <div className='mobile-frame'>
        <div className='content-area'>
            {activeTab === 'input' && (
                <InputPresenter 
                    currentDate={currentDate} 
                    onPrevDay={handlePrevDay} 
                    onNextDay={handleNextDay} 
                    onSelectDate={setCurrentDate}
                    onGoToToday={handleGoToToday}
                />
            )}
            {activeTab === 'calendar' && (
               <CalendarPresenter 
                    currentDate={currentDate} 
                    onPrevMonth={handlePrevMonth} 
                    onNextMonth={handleNextMonth} 
                    onSelectDate={setCurrentDate}
               />
            )}
            {activeTab === 'report' && (
                <ReportPresenter 
                    currentDate={currentDate}
                    onPrevMonth={handlePrevMonth}
                    onNextMonth={handleNextMonth}
                />
            )}
            {activeTab === 'budget' && (
                <BudgetPresenter 
                    currentDate={currentDate} 
                    onPrevMonth={handlePrevMonth} 
                    onNextMonth={handleNextMonth} 
                    onNavigate={setActiveTab} 
                />
            )}
            {activeTab === 'other' && (
                <OtherPage onNavigate={setActiveTab} />
            )}
            {activeTab === 'category_mgmt' && (
                <CategoryManagementPage 
                    onBack={() => setActiveTab('other')} 
                    onAddCategory={() => setActiveTab('create_category')}
                />
            )}
            {activeTab === 'create_category' && (
                <CreateCategoryPage 
                    onBack={() => setActiveTab('basic_settings')} 
                    onSave={(cat) => {
                        CategoryModel.addCategory(cat.type, {
                            id: Date.now().toString(),
                            name: cat.name,
                            icon: cat.icon,
                            color: cat.color
                        });
                        setActiveTab('basic_settings');
                    }}
                />
            )}
            {activeTab === 'budget_settings' && (
                <BudgetSettingsPage 
                    budgetData={BudgetModel.getBudgets()}
                    categories={CategoryModel.getCategories('expense')}
                    onBack={() => setActiveTab('budget')}
                    onSave={(total, catBudgets) => {
                        BudgetModel.saveBudget(total, catBudgets);
                        setActiveTab('budget');
                    }}
                />
            )}
            {activeTab === 'help' && (
                <HelpPage onBack={() => setActiveTab('other')} />
            )}
            {activeTab === 'initial_balance' && (
                <InitialBalancePage 
                    initialAmount={BalanceModel.getInitialBalance()}
                    onBack={() => setActiveTab('basic_settings')}
                    onSave={(amount) => {
                        BalanceModel.saveInitialBalance(amount);
                        setActiveTab('basic_settings');
                    }}
                />
            )}
            {activeTab === 'theme_settings' && (
                <ThemeSettingsPage onBack={() => setActiveTab('other')} />
            )}
            {activeTab === 'basic_settings' && (
                <BasicSettingsView onBack={() => setActiveTab('other')} onNavigate={setActiveTab} />
            )}
            {activeTab === 'recurring_list' && (
                <RecurringListView 
                    onBack={() => setActiveTab('basic_settings')} 
                    onAdd={() => setActiveTab('recurring_add')}
                />
            )}
            {activeTab === 'recurring_add' && (
                <RecurringEditView onBack={() => setActiveTab('recurring_list')} />
            )}
            {activeTab === 'about' && (
                <AboutPage onBack={() => setActiveTab('other')} />
            )}
            {activeTab === 'language_settings' && (
                <LanguageSettingsPage onBack={() => setActiveTab('other')} />
            )}
            {activeTab === 'currency_settings' && (
                <CurrencySettingsPage onBack={() => setActiveTab('other')} />
            )}
            {activeTab === 'yearly_report' && (
                <YearlyReportView 
                    transactions={transactions} 
                    onBack={() => setActiveTab('other')} 
                />
            )}
            {activeTab === 'full_period_report' && (
                <FullPeriodReportView 
                    transactions={transactions} 
                    initialBalance={initialBalance}
                    onBack={() => setActiveTab('other')} 
                />
            )}

        </div>
        {!['category_mgmt', 'create_category', 'budget_settings', 'help', 'basic_settings', 'recurring_list', 'recurring_add', 'initial_balance', 'theme_settings', 'about', 'language_settings', 'currency_settings', 'yearly_report', 'full_period_report'].includes(activeTab) && (
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        )}
    </div>
  )
}

export default App
