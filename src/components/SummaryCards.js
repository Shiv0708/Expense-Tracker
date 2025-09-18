import React from 'react'
import { DollarSign, Target, TrendingUp, Tags } from 'lucide-react'

const SummaryCards = ({ expenses, isDarkMode }) => {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalTransactions = expenses.length
  const averageExpense = totalTransactions > 0 ? totalExpenses / totalTransactions : 0
  
  // Get current month expenses
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  const monthlyExpenses = expenses
    .filter(expense => {
      const expenseDate = new Date(expense.date)
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear
    })
    .reduce((sum, expense) => sum + expense.amount, 0)
  
  // Get unique categories
  const uniqueCategories = new Set(expenses.map(expense => expense.category))
  const categoryCount = uniqueCategories.size

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const cards = [
    {
      title: 'Total Expenses',
      amount: formatCurrency(totalExpenses),
      subtitle: `${totalTransactions} transactions`,
      icon: DollarSign,
      color: 'blue',
      bgColor: isDarkMode ? 'bg-blue-900' : 'bg-blue-50',
      iconColor: isDarkMode ? 'text-blue-400' : 'text-blue-600',
      iconBg: isDarkMode ? 'bg-blue-800' : 'bg-blue-100',
      textColor: isDarkMode ? 'text-white' : 'text-gray-900',
      subtitleColor: isDarkMode ? 'text-blue-200' : 'text-gray-500'
    },
    {
      title: 'This Month',
      amount: formatCurrency(monthlyExpenses),
      subtitle: '0.0% vs last month',
      icon: Target,
      color: 'green',
      bgColor: isDarkMode ? 'bg-green-900' : 'bg-green-50',
      iconColor: isDarkMode ? 'text-green-400' : 'text-green-600',
      iconBg: isDarkMode ? 'bg-green-800' : 'bg-green-100',
      textColor: isDarkMode ? 'text-white' : 'text-gray-900',
      subtitleColor: isDarkMode ? 'text-green-200' : 'text-gray-500'
    },
    {
      title: 'Average per Transaction',
      amount: formatCurrency(averageExpense),
      subtitle: 'Based on all expenses',
      icon: TrendingUp,
      color: 'white',
      bgColor: isDarkMode ? 'bg-gray-800' : 'bg-white',
      iconColor: isDarkMode ? 'text-gray-400' : 'text-gray-600',
      iconBg: isDarkMode ? 'bg-gray-700' : 'bg-gray-100',
      textColor: isDarkMode ? 'text-white' : 'text-gray-900',
      subtitleColor: isDarkMode ? 'text-gray-300' : 'text-gray-500'
    },
    {
      title: 'Categories',
      amount: categoryCount.toString(),
      subtitle: 'Active categories',
      icon: Tags,
      color: 'white',
      bgColor: isDarkMode ? 'bg-gray-800' : 'bg-white',
      iconColor: isDarkMode ? 'text-gray-400' : 'text-gray-600',
      iconBg: isDarkMode ? 'bg-gray-700' : 'bg-gray-100',
      textColor: isDarkMode ? 'text-white' : 'text-gray-900',
      subtitleColor: isDarkMode ? 'text-gray-300' : 'text-gray-500'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const IconComponent = card.icon
        return (
          <div
            key={index}
            className={`${card.bgColor} rounded-xl p-6 shadow-sm border transition-colors duration-300 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'} animate-slide-up hover:shadow-lg hover:-translate-y-1 hover:scale-[1.03] cursor-pointer`}
            style={{ animationDelay: `${index * 0.1}s`, transition: 'box-shadow 0.2s, transform 0.2s' }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className={`text-sm font-medium mb-1 transition-colors duration-300 ${card.subtitleColor}`}>{card.title}</h3>
                <p className={`text-2xl font-bold mb-1 transition-colors duration-300 ${card.textColor}`}>{card.amount}</p>
                <p className={`text-sm transition-colors duration-300 ${card.subtitleColor}`}>{card.subtitle}</p>
              </div>
              <div className={`${card.iconBg} p-3 rounded-lg transition-colors duration-300`}>
                <IconComponent className={`h-6 w-6 ${card.iconColor}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SummaryCards
