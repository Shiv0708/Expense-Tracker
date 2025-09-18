import React, { useState, useEffect } from 'react'
import './modal-blur.css'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Login from './components/Login'
import Signup from './components/Signup'
import SummaryCards from './components/SummaryCards'
import SpendingOverview from './components/SpendingOverview'
import RecentExpenses from './components/RecentExpenses'
import AddExpenseModal from './components/AddExpenseModal'

function App() {
  const [expenses, setExpenses] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filteredCategory, setFilteredCategory] = useState('all')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [authMode, setAuthMode] = useState(null) // 'login' | 'signup' | null
  const [currentUser, setCurrentUser] = useState(null)

  // Load expenses and dark mode from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses')
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode) {
      setIsDarkMode(JSON.parse(savedDarkMode))
    }
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }
  }, [])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  // Save dark mode to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode))
  }, [isDarkMode])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setExpenses(prev => [newExpense, ...prev])
  }

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id))
  }

  const filteredExpenses = filteredCategory === 'all' 
    ? expenses 
    : expenses.filter(expense => expense.category === filteredCategory)

  // CSV Export Logic
  const handleExportCSV = () => {
    if (!expenses.length) return;
    const headers = ['Title', 'Amount', 'Category', 'Date', 'Description'];
    const rows = expenses.map(exp => [
      `"${exp.title}"`,
      exp.amount,
      exp.category,
      exp.date,
      `"${exp.description || ''}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} ${(isModalOpen || authMode) ? 'modal-blur' : ''}`}
    >
      <Header 
        onAddExpense={() => setIsModalOpen(true)} 
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onExportCSV={handleExportCSV}
        currentUser={currentUser}
        onLogin={() => setAuthMode('login')}
        onSignup={() => setAuthMode('signup')}
        onLogout={() => {
          localStorage.removeItem('currentUser');
          setCurrentUser(null);
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <SummaryCards expenses={expenses} isDarkMode={isDarkMode} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <SpendingOverview expenses={expenses} isDarkMode={isDarkMode} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <RecentExpenses 
              expenses={filteredExpenses}
              onDeleteExpense={deleteExpense}
              onFilterChange={setFilteredCategory}
              selectedFilter={filteredCategory}
              isDarkMode={isDarkMode}
            />
          </motion.div>
        </motion.div>
      </motion.div>
      <AddExpenseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddExpense={addExpense}
        isDarkMode={isDarkMode}
      />
      {authMode === 'login' && (
        <Login 
          onLogin={user => { setCurrentUser(user); setAuthMode(null); }}
          switchToSignup={() => setAuthMode('signup')}
          onBack={() => setAuthMode(null)}
        />
      )}
      {authMode === 'signup' && (
        <Signup 
          onSignup={user => { setCurrentUser(user); setAuthMode(null); }}
          switchToLogin={() => setAuthMode('login')}
          onBack={() => setAuthMode(null)}
        />
      )}
    </motion.div>
  )
}

export default App