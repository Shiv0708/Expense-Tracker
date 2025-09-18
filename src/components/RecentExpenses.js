import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter } from 'lucide-react'
import ExpenseCard from './ExpenseCard'

const RecentExpenses = ({ expenses, onDeleteExpense, onFilterChange, selectedFilter, isDarkMode }) => {
  const [showNotes, setShowNotes] = useState({})

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'food', label: 'Food & Dining' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'bills', label: 'Bills & Utilities' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'travel', label: 'Travel' },
    { value: 'other', label: 'Other' }
  ]

  const toggleNotes = (expenseId) => {
    setShowNotes(prev => ({
      ...prev,
      [expenseId]: !prev[expenseId]
    }))
  }

  if (expenses.length === 0) {
    return (
      <div className={`rounded-xl p-6 shadow-sm border transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-100'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-xl font-semibold transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>Recent Expenses</h2>
          <div className="flex items-center space-x-2">
            <Filter className={`h-4 w-4 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`} />
            <select
              value={selectedFilter}
              onChange={(e) => onFilterChange(e.target.value)}
              className={`text-sm border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-12">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-100'
          }`}>
            <Filter className={`h-8 w-8 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-500' : 'text-gray-400'
            }`} />
          </div>
          <p className={`text-center transition-colors duration-300 ${
            isDarkMode ? 'text-gray-300' : 'text-gray-500'
          }`}>
            {selectedFilter === 'all' 
              ? 'No expenses yet. Add your first expense to get started.' 
              : `No expenses in ${categories.find(c => c.value === selectedFilter)?.label} category.`
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`rounded-xl p-6 shadow-sm border transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-100'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-xl font-semibold transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Recent Expenses</h2>
        <div className="flex items-center space-x-2">
          <Filter className={`h-4 w-4 transition-colors duration-300 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`} />
          <select
            value={selectedFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className={`text-sm border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'border-gray-300 bg-white text-gray-900'
            }`}
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex flex-col gap-4 w-full">
        <AnimatePresence>
          {expenses.map((expense, index) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="w-full flex justify-center"
            >
              <div className="w-full max-w-2xl">
                <ExpenseCard
                  expense={expense}
                  onDelete={onDeleteExpense}
                  showNotes={showNotes[expense.id] || false}
                  onToggleNotes={() => toggleNotes(expense.id)}
                  index={index}
                  isDarkMode={isDarkMode}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default RecentExpenses
