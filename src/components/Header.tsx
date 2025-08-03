import React, { useState } from 'react'
import { Menu, X, Leaf, Wallet } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              EcoCred
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              How It Works
            </a>
            <a href="#ecopets" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              EcoPets
            </a>
            <a href="#technology" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Technology
            </a>
          </nav>

          {/* Connect Wallet Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <Wallet className="w-4 h-4" />
              <span className="font-medium">Connect Wallet</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-emerald-100">
            <nav className="flex flex-col space-y-4">
              <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                How It Works
              </a>
              <a href="#ecopets" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                EcoPets
              </a>
              <a href="#technology" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Technology
              </a>
              <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-2 rounded-full mt-4">
                <Wallet className="w-4 h-4" />
                <span className="font-medium">Connect Wallet</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
