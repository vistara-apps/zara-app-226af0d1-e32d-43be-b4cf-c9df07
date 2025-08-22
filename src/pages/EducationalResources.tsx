import React, { useState } from 'react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { useToast } from '../context/ToastContext'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'

interface Course {
  id: string
  title: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  price: number
  duration: string
  lessons: number
  image: string
}

const courses: Course[] = [
  {
    id: 'intro-perp-trading',
    title: 'Introduction to Perpetual Trading',
    description: 'Learn the fundamentals of perpetual contract trading, including funding rates, leverage, and risk management strategies.',
    level: 'Beginner',
    price: 0.01,
    duration: '2 hours',
    lessons: 8,
    image: 'https://via.placeholder.com/300x200?text=Intro+Course'
  },
  {
    id: 'advanced-strategies',
    title: 'Advanced Trading Strategies',
    description: 'Deep dive into complex trading techniques including hedging, arbitrage, and algorithmic trading for perpetual contracts.',
    level: 'Advanced',
    price: 0.05,
    duration: '4 hours',
    lessons: 12,
    image: 'https://via.placeholder.com/300x200?text=Advanced+Course'
  },
  {
    id: 'technical-analysis',
    title: 'Technical Analysis for Crypto',
    description: 'Master chart patterns, indicators, and technical analysis methods specifically tailored for cryptocurrency markets.',
    level: 'Intermediate',
    price: 0.03,
    duration: '3 hours',
    lessons: 10,
    image: 'https://via.placeholder.com/300x200?text=Technical+Analysis'
  },
  {
    id: 'risk-management',
    title: 'Risk Management Essentials',
    description: 'Learn how to protect your capital with proper position sizing, stop-loss strategies, and portfolio management.',
    level: 'Beginner',
    price: 0.02,
    duration: '2.5 hours',
    lessons: 6,
    image: 'https://via.placeholder.com/300x200?text=Risk+Management'
  }
]

const EducationalResources: React.FC = () => {
  const [unlockedCourses, setUnlockedCourses] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState<Record<string, boolean>>({})
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const { createSession } = usePaymentContext()
  const { showToast } = useToast()

  const handleUnlockCourse = async (course: Course) => {
    try {
      setIsLoading({ ...isLoading, [course.id]: true })
      await createSession()
      setUnlockedCourses([...unlockedCourses, course.id])
      showToast('success', `Successfully unlocked "${course.title}"`)
    } catch (error) {
      console.error('Failed to unlock course', error)
      showToast('error', 'Failed to unlock course. Please try again.')
    } finally {
      setIsLoading({ ...isLoading, [course.id]: false })
    }
  }

  const getLevelVariant = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'success'
      case 'Intermediate':
        return 'warning'
      case 'Advanced':
        return 'error'
      default:
        return 'default'
    }
  }

  const filteredCourses = activeFilter === 'all' 
    ? courses 
    : courses.filter(course => course.level.toLowerCase() === activeFilter.toLowerCase())

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Educational Resources</h1>
          <p className="text-xl max-w-2xl">
            Enhance your trading skills with our comprehensive courses designed for traders of all levels.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-gray-50 py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            <Button 
              variant={activeFilter === 'all' ? 'primary' : 'outline'} 
              size="sm"
              onClick={() => setActiveFilter('all')}
            >
              All Courses
            </Button>
            <Button 
              variant={activeFilter === 'beginner' ? 'primary' : 'outline'} 
              size="sm"
              onClick={() => setActiveFilter('beginner')}
            >
              Beginner
            </Button>
            <Button 
              variant={activeFilter === 'intermediate' ? 'primary' : 'outline'} 
              size="sm"
              onClick={() => setActiveFilter('intermediate')}
            >
              Intermediate
            </Button>
            <Button 
              variant={activeFilter === 'advanced' ? 'primary' : 'outline'} 
              size="sm"
              onClick={() => setActiveFilter('advanced')}
            >
              Advanced
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <Card 
                key={course.id} 
                variant="elevated"
                padding="none"
                className="transition-transform hover:shadow-lg hover:-translate-y-1"
              >
                <div className="relative">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge 
                    variant={getLevelVariant(course.level)} 
                    className="absolute top-4 right-4"
                  >
                    {course.level}
                  </Badge>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2">{course.title}</h2>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                      </svg>
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path>
                      </svg>
                      {course.lessons} lessons
                    </div>
                    <div className="font-medium text-primary">
                      ${course.price}
                    </div>
                  </div>
                  
                  {unlockedCourses.includes(course.id) ? (
                    <Button 
                      variant="secondary" 
                      className="w-full"
                      leftIcon={
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
                        </svg>
                      }
                    >
                      Start Course
                    </Button>
                  ) : (
                    <Button 
                      variant="primary" 
                      className="w-full"
                      onClick={() => handleUnlockCourse(course)}
                      isLoading={isLoading[course.id]}
                      leftIcon={
                        !isLoading[course.id] && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path>
                          </svg>
                        )
                      }
                    >
                      Unlock for ${course.price}
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="max-w-3xl mx-auto">
            <Card className="mb-4">
              <h3 className="text-xl font-bold mb-2">How do I access my courses after purchase?</h3>
              <p className="text-gray-600">
                After unlocking a course, it will be immediately available in your account. You can access it anytime by clicking the "Start Course" button.
              </p>
            </Card>
            
            <Card className="mb-4">
              <h3 className="text-xl font-bold mb-2">Are the courses self-paced?</h3>
              <p className="text-gray-600">
                Yes, all courses are self-paced. You can learn at your own speed and revisit the material as many times as you need.
              </p>
            </Card>
            
            <Card className="mb-4">
              <h3 className="text-xl font-bold mb-2">Do you offer refunds?</h3>
              <p className="text-gray-600">
                We offer a 7-day money-back guarantee if you're not satisfied with the course content. Please contact our support team for assistance.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EducationalResources
