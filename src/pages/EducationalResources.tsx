import React, { useState } from 'react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import CourseCard from '../components/CourseCard'
import CourseFilter from '../components/CourseFilter'
import Toast from '../components/Toast'

interface Course {
  id: string
  title: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  price: number
}

const courses: Course[] = [
  {
    id: 'intro-perp-trading',
    title: 'Introduction to Perpetual Trading',
    description: 'Learn the basics of perpetual contract trading and understand how funding rates work in this comprehensive beginner guide.',
    level: 'Beginner',
    price: 0.01
  },
  {
    id: 'advanced-strategies',
    title: 'Advanced Trading Strategies',
    description: 'Deep dive into complex trading techniques including hedging, arbitrage, and advanced order types for experienced traders.',
    level: 'Advanced',
    price: 0.05
  },
  {
    id: 'risk-management',
    title: 'Risk Management Essentials',
    description: 'Learn how to protect your capital with proper position sizing, stop-loss strategies, and portfolio diversification techniques.',
    level: 'Beginner',
    price: 0.02
  },
  {
    id: 'technical-analysis',
    title: 'Technical Analysis for Perpetuals',
    description: 'Master chart patterns, indicators, and technical analysis methods specifically optimized for perpetual markets.',
    level: 'Intermediate',
    price: 0.03
  },
  {
    id: 'ai-trading-bots',
    title: 'Building AI Trading Bots',
    description: 'Learn to develop and deploy automated trading systems using machine learning algorithms and technical indicators.',
    level: 'Advanced',
    price: 0.08
  },
  {
    id: 'market-psychology',
    title: 'Trading Psychology',
    description: 'Understand market sentiment, overcome emotional trading, and develop a disciplined trading mindset for consistent results.',
    level: 'Intermediate',
    price: 0.025
  }
]

type Level = 'All' | 'Beginner' | 'Intermediate' | 'Advanced'
type ToastData = { message: string; type: 'success' | 'error' | 'info' } | null

const EducationalResources: React.FC = () => {
  const [unlockedCourses, setUnlockedCourses] = useState<string[]>([])
  const [selectedLevel, setSelectedLevel] = useState<Level>('All')
  const [loadingCourseId, setLoadingCourseId] = useState<string | null>(null)
  const [toast, setToast] = useState<ToastData>(null)
  const { createSession } = usePaymentContext()

  const handleUnlockCourse = async (course: Course) => {
    setLoadingCourseId(course.id)
    
    try {
      await createSession()
      setUnlockedCourses([...unlockedCourses, course.id])
      setToast({
        message: `Successfully unlocked "${course.title}"!`,
        type: 'success'
      })
    } catch (error) {
      console.error('Failed to unlock course', error)
      setToast({
        message: 'Failed to unlock course. Please try again.',
        type: 'error'
      })
    } finally {
      setLoadingCourseId(null)
    }
  }
  
  const filteredCourses = selectedLevel === 'All' 
    ? courses 
    : courses.filter(course => course.level === selectedLevel)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Educational Resources</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enhance your trading skills with our expert-created courses and resources.
          </p>
        </div>
        
        {/* Filter Controls */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Filter by Level:</h2>
          <CourseFilter 
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
          />
        </div>
        
        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map(course => (
              <CourseCard 
                key={course.id}
                course={course}
                isUnlocked={unlockedCourses.includes(course.id)}
                onUnlock={handleUnlockCourse}
                isLoading={loadingCourseId === course.id}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
            <p className="text-gray-500">Try selecting a different filter option.</p>
          </div>
        )}
        
        {/* Coming Soon Section */}
        <div className="mt-16 bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">More Courses Coming Soon</h2>
          <p className="text-gray-600 mb-6">
            We're constantly developing new educational content to help you improve your trading skills.
          </p>
          <button className="bg-primary/10 text-primary hover:bg-primary/20 font-semibold py-2 px-6 rounded-lg transition-colors duration-200">
            Get Notified
          </button>
        </div>
      </div>
      
      {/* Toast Notification */}
      <Toast 
        message={toast?.message || ''}
        type={toast?.type || 'info'}
        isVisible={toast !== null}
        onClose={() => setToast(null)}
      />
    </div>
  )
}

export default EducationalResources
