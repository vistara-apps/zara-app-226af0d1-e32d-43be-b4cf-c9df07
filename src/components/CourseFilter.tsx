import React from 'react'

type Level = 'All' | 'Beginner' | 'Intermediate' | 'Advanced'

interface CourseFilterProps {
  selectedLevel: Level
  onLevelChange: (level: Level) => void
}

const CourseFilter: React.FC<CourseFilterProps> = ({ selectedLevel, onLevelChange }) => {
  const levels: Level[] = ['All', 'Beginner', 'Intermediate', 'Advanced']
  
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {levels.map(level => (
        <button
          key={level}
          onClick={() => onLevelChange(level)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
            selectedLevel === level
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {level}
        </button>
      ))}
    </div>
  )
}

export default CourseFilter

