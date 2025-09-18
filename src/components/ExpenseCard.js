import React from 'react'
import { Trash2, Eye, EyeOff, Calendar, Tag } from 'lucide-react'

const ExpenseCard = ({ expense, onDelete, showNotes, onToggleNotes, index, isDarkMode }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getCategoryIcon = (category) => {
    const icons = {
      transportation: '🚗',
      food: '🍽️',
      shopping: '🛍️',
      entertainment: '🎬',
      bills: '💡',
      healthcare: '🏥',
      education: '📚',
      travel: '✈️',
      other: '📦'
    }
    return icons[category] || '📦'
  }

  const getCategoryColor = (category) => {
    const colors = {
      transportation: 'bg-blue-100 text-blue-800',
      food: 'bg-green-100 text-green-800',
      shopping: 'bg-purple-100 text-purple-800',
      entertainment: 'bg-pink-100 text-pink-800',
      bills: 'bg-yellow-100 text-yellow-800',
      healthcare: 'bg-red-100 text-red-800',
      education: 'bg-indigo-100 text-indigo-800',
      travel: 'bg-cyan-100 text-cyan-800',
      other: 'bg-gray-100 text-gray-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div 
      className={`card-flip rounded-lg border p-4 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 animate-slide-up ${showNotes ? 'flipped' : ''} ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} cursor-pointer`}
      style={{ animationDelay: `${index * 0.1}s`, transition: 'box-shadow 0.2s, transform 0.2s' }}
    >
      <div className="card-flip-inner">
        {/* Front of card */}
        <div className="card-flip-front">
          <div className="flex flex-row items-center justify-between w-full gap-4">
            {/* Icon & Details */}
            <div className="flex flex-row items-center gap-4 min-w-0">
              <div className="text-2xl flex-shrink-0">{getCategoryIcon(expense.category)}</div>
              <div className="flex flex-col min-w-0">
                <h3 className={`font-semibold truncate transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{expense.title}</h3>
                <div className={`flex items-center gap-2 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}> 
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense.category)}`}>{expense.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(expense.date)}</span>
                  </span>
                </div>
              </div>
            </div>
            {/* Amount & Actions */}
            <div className="flex flex-row items-center gap-3 flex-shrink-0">
              <span className={`text-lg font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{formatCurrency(expense.amount)}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={onToggleNotes}
                  className={`p-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
                  title={showNotes ? 'Hide notes' : 'Show notes'}
                >
                  {showNotes ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => onDelete(expense.id)}
                  className="p-1 text-red-400 hover:text-red-600 transition-colors duration-300"
                  title="Delete expense"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Back of card - Notes */}
  <div className={`card-flip-back mt-4 p-4 rounded-lg shadow-sm border flex flex-col gap-2 transition-colors duration-300 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`} style={{ zIndex: 1, position: 'relative' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Tag className={`h-4 w-4 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              <span className={`text-sm font-medium transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</span>
            </div>
            <button
              onClick={onToggleNotes}
              className={`p-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
              title="Hide notes"
            >
              <EyeOff className="h-4 w-4" />
            </button>
          </div>
          <div className={`rounded-lg p-3 min-h-[60px] transition-colors duration-300 ${isDarkMode ? 'bg-gray-100' : 'bg-gray-50'}`}> 
            {expense.description ? (
              <p className={`text-sm leading-relaxed transition-colors duration-300 ${isDarkMode ? 'text-gray-700' : 'text-gray-700'}`}>{expense.description}</p>
            ) : (
              <p className={`text-sm italic transition-colors duration-300 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>No notes added for this expense.</p>
            )}
          </div>
          <div className={`flex items-center justify-between text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}> 
            <span>Added on {formatDate(expense.createdAt)}</span>
            <span>{formatCurrency(expense.amount)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpenseCard
