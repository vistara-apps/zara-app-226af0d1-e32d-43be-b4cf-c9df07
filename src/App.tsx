import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import EducationalResources from './pages/EducationalResources'
import useTheme from './hooks/useTheme'

const App: React.FC = () => {
  // Initialize theme
  const { theme } = useTheme()
  
  // Apply theme class to document on initial load
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])
  
  return (
    <div className="min-h-screen bg-background dark:bg-background-dark dark:text-text-dark transition-colors duration-200">
      <Navbar />
      <main className="pt-16 md:pt-20"> {/* Add padding to account for fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<EducationalResources />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
