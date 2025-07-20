import React, { useState } from 'react'
import { usePaymentContext } from '../hooks/usePaymentContext'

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
    description: 'Learn the basics of perpetual contract trading',
    level: 'Beginner',
    price: 0.01
  },
  {
    id: 'advanced-strategies',
    title: 'Advanced Trading Strategies',
    description: 'Deep dive into complex trading techniques',
    level: 'Advanced',
    price: 0.05
  }
]

const EducationalResources: React.FC = () => {
  const [unlockedCourses, setUnlockedCourses] = useState<string[]>([])
  const { createSession } = usePaymentContext()

  const handleUnlockCourse = async (course: Course) => {
    try {
      await createSession()
      setUnlockedCourses([...unlockedCourses, course.id])
    } catch (error) {
      console.error('Failed to unlock course', error)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Educational Resources</h1>
      <div className="grid gap-4">
        {courses.map(course => (
          <div 
            key={course.id} 
            className="border p-4 rounded-lg bg-white shadow-md"
          >
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-gray-600 mb-2">{course.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Level: {course.level}</span>
              {unlockedCourses.includes(course.id) ? (
                <button className="bg-green-500 text-white px-4 py-2 rounded">
                  Start Course
                </button>
              ) : (
                <button 
                  onClick={() => handleUnlockCourse(course)}
                  className="bg-primary text-white px-4 py-2 rounded"
                >
                  Unlock for ${course.price}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EducationalResources