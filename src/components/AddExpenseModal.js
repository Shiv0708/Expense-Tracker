import React, { useState, useEffect } from 'react'  // ⬅️ added useEffect
import { X, Plus } from 'lucide-react'
import API from "../api" // ⬅️ added import for backend calls

const AddExpenseModal = ({ isOpen, onClose, onAddExpense, isDarkMode }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  })

  const [errors, setErrors] = useState({})
  const [categories, setCategories] = useState([]) // ⬅️ new state for dynamic categories

  // ⬅️ fetch categories from backend on mount
  useEffect(() => {
    API.get("/categories")
      .then(res => {
        if (res.data && res.data.length > 0) {
          setCategories(res.data.map(c => ({ value: c, label: c })))
        } else {
          // fallback to hardcoded
          setCategories([
            { value: 'transportation', label: 'Transportation' },
            { value: 'food', label: 'Food & Dining' },
            { value: 'shopping', label: 'Shopping' },
            { value: 'entertainment', label: 'Entertainment' },
            { value: 'bills', label: 'Bills & Utilities' },
            { value: 'healthcare', label: 'Healthcare' },
            { value: 'education', label: 'Education' },
            { value: 'travel', label: 'Travel' },
            { value: 'other', label: 'Other' }
          ])
        }
      })
      .catch(err => {
        console.error("Error fetching categories:", err)
        // fallback to hardcoded if API fails
        setCategories([
          { value: 'transportation', label: 'Transportation' },
          { value: 'food', label: 'Food & Dining' },
          { value: 'shopping', label: 'Shopping' },
          { value: 'entertainment', label: 'Entertainment' },
          { value: 'bills', label: 'Bills & Utilities' },
          { value: 'healthcare', label: 'Healthcare' },
          { value: 'education', label: 'Education' },
          { value: 'travel', label: 'Travel' },
          { value: 'other', label: 'Other' }
        ])
      })
  }, []) // runs once when modal mounts

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    }
    
    if (!formData.category) {
      newErrors.category = 'Category is required'
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onAddExpense({
        ...formData,
        amount: parseFloat(formData.amount)
      })
      
      setFormData({
        title: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
      })
      setErrors({})
      onClose()
    }
  }

  const handleClose = () => {
    setFormData({
      title: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      description: ''
    })
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-xl shadow-xl w-full max-w-md animate-slide-up transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} modal-pop`}
        style={{ backdropFilter: 'none' }}>
        <div className={`flex items-center justify-between p-6 border-b transition-colors duration-300 ${
          isDarkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h2 className={`text-xl font-semibold transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>Add New Expense</h2>
          <button
            onClick={handleClose}
            className={`p-2 transition-colors duration-300 hover:scale-110 ${
              isDarkMode 
                ? 'text-gray-400 hover:text-gray-200' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
            style={{ transition: 'transform 0.2s' }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* --- Title Input --- */}
          <div>
            <label htmlFor="title" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Uber ride"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
                errors.title ? 'border-red-500' : isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'
              }`}
              style={{ transition: 'box-shadow 0.2s' }}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>
          
          {/* --- Amount Input --- */}
          <div>
            <label htmlFor="amount" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Amount (₹)
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
                errors.amount ? 'border-red-500' : isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'
              }`}
              style={{ transition: 'box-shadow 0.2s' }}
            />
            {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
          </div>
          
          {/* --- Category Dropdown (dynamic + fallback) --- */}
          <div>
            <label htmlFor="category" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
                errors.category ? 'border-red-500' : isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'
              }`}
              style={{ transition: 'box-shadow 0.2s' }}
            >
              <option value="">Select Category</option>
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>
          
          {/* --- Date --- */}
          <div>
            <label htmlFor="date" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
                errors.date ? 'border-red-500' : isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'
              }`}
              style={{ transition: 'box-shadow 0.2s' }}
            />
            {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
          </div>
          
          {/* --- Description --- */}
          <div>
            <label htmlFor="description" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a note about this expense"
              rows="3"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
                isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'
              }`}
              style={{ transition: 'box-shadow 0.2s' }}
            />
          </div>
          
          {/* --- Buttons --- */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors duration-300 hover:scale-105 ${
                isDarkMode 
                  ? 'text-gray-300 bg-gray-700 hover:bg-gray-600' 
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
              style={{ transition: 'transform 0.2s' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 hover:scale-105"
              style={{ transition: 'transform 0.2s' }}
            >
              <Plus className="h-4 w-4" />
              <span>Add Expense</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddExpenseModal

