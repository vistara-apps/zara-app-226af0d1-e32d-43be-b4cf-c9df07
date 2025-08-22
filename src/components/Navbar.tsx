import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import ThemeToggle from './ThemeToggle'

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])
  
  // Check if a link is active
  const isActive = (path: string) => location.pathname === path
  
  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-primary/95 shadow-md backdrop-blur-sm dark:bg-gray-900/95' : 'bg-primary dark:bg-gray-900'
      } text-white py-3 px-4 md:px-6`}
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo and Desktop Navigation */}
        <div className="flex items-center">
          <Link 
            to="/" 
            className="text-2xl font-bold flex items-center mr-8"
            aria-label="PerpetualTrade Home"
          >
            <span className="bg-white dark:bg-gray-800 text-primary dark:text-primary-300 rounded-md p-1 mr-2">PT</span>
            <span className="hidden sm:inline">PerpetualTrade</span>
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`transition-colors duration-200 hover:text-white/80 ${
                isActive('/') ? 'font-semibold border-b-2 border-white dark:border-primary-300' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/education" 
              className={`transition-colors duration-200 hover:text-white/80 ${
                isActive('/education') ? 'font-semibold border-b-2 border-white dark:border-primary-300' : ''
              }`}
            >
              Education
            </Link>
          </div>
        </div>
        
        {/* Connect Button, Theme Toggle, and Mobile Menu Toggle */}
        <div className="flex items-center">
          {/* Theme Toggle */}
          <div className="mr-4">
            <ThemeToggle />
          </div>
          
          {/* Connect Button */}
          <div className="mr-2 md:mr-0">
            <ConnectButton />
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="ml-4 p-1 rounded-md md:hidden focus:outline-none focus:ring-2 focus:ring-white/50 dark:focus:ring-gray-400/50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      <div 
        className={`absolute top-full left-0 right-0 bg-primary/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg transition-all duration-300 overflow-hidden md:hidden ${
          isMenuOpen ? 'max-h-screen py-4' : 'max-h-0'
        }`}
      >
        <div className="container mx-auto px-4 flex flex-col space-y-4">
          <Link 
            to="/" 
            className={`py-2 px-4 rounded-md transition-colors ${
              isActive('/') ? 'bg-white/10 dark:bg-gray-700/50 font-semibold' : 'hover:bg-white/5 dark:hover:bg-gray-700/30'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/education" 
            className={`py-2 px-4 rounded-md transition-colors ${
              isActive('/education') ? 'bg-white/10 dark:bg-gray-700/50 font-semibold' : 'hover:bg-white/5 dark:hover:bg-gray-700/30'
            }`}
          >
            Education
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
