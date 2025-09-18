import React from 'react'
import { PiggyBank, Plus, Download, Sun, Moon } from 'lucide-react'

const Header = ({ onAddExpense, isDarkMode, onToggleDarkMode, onExportCSV, currentUser, onLogin, onSignup, onLogout }) => {

  return (
    <header className={`shadow-sm border-b transition-colors duration-300 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg transition-colors duration-300 ${isDarkMode ? 'bg-primary-900' : 'bg-primary-100'}`}>
                <PiggyBank className={`h-8 w-8 transition-colors duration-300 ${isDarkMode ? 'text-primary-400' : 'text-primary-600'}`} />
              </div>
              <div>
                <h1 className={`text-3xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Expense Tracker</h1>
                <p className={`transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Take control of your finances with AI-powered insights</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onExportCSV}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-300 ${
                isDarkMode 
                  ? 'text-gray-300 bg-gray-700 hover:bg-gray-600' 
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={onAddExpense}
              className="flex items-center space-x-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-300"
            >
              <Plus className="h-4 w-4" />
              <span>Add Expense</span>
            </button>
            <button 
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isDarkMode 
                  ? 'text-yellow-400 hover:text-yellow-300 hover:bg-gray-700' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser.email}</span>
                <button
                  onClick={onLogout}
                  className={`px-3 py-1 rounded-lg transition-colors duration-300 ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >Logout</button>
              </div>
            ) : (
              <>
                <button
                  onClick={onLogin}
                  className={`px-3 py-1 rounded-lg transition-colors duration-300 ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >Login</button>
                <button
                  onClick={onSignup}
                  className={`px-3 py-1 rounded-lg transition-colors duration-300 ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >Sign Up</button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
