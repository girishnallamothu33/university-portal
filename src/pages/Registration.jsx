import { useState } from 'react'
import { Search, BookOpen, Clock, Users, Plus, Check } from 'lucide-react'

function Registration() {
  const [searchTerm, setSearchTerm] = useState('')
  const [enrolledCourses, setEnrolledCourses] = useState([1, 2, 3])

  const availableCourses = [
    {
      id: 1,
      code: 'CS101',
      name: 'Introduction to Computer Science',
      instructor: 'Dr. Smith',
      schedule: 'Mon, Wed, Fri 10:00 AM',
      credits: 3,
      capacity: 50,
      enrolled: 45,
      department: 'Computer Science',
    },
    {
      id: 2,
      code: 'MATH201',
      name: 'Calculus II',
      instructor: 'Dr. Johnson',
      schedule: 'Tue, Thu 2:00 PM',
      credits: 4,
      capacity: 40,
      enrolled: 38,
      department: 'Mathematics',
    },
    {
      id: 3,
      code: 'ENG102',
      name: 'Advanced Writing',
      instructor: 'Prof. Williams',
      schedule: 'Mon, Wed 1:00 PM',
      credits: 3,
      capacity: 30,
      enrolled: 28,
      department: 'English',
    },
    {
      id: 4,
      code: 'PHYS301',
      name: 'Physics for Engineers',
      instructor: 'Dr. Brown',
      schedule: 'Tue, Thu 10:00 AM',
      credits: 4,
      capacity: 35,
      enrolled: 32,
      department: 'Physics',
    },
    {
      id: 5,
      code: 'CHEM201',
      name: 'Organic Chemistry',
      instructor: 'Dr. Davis',
      schedule: 'Mon, Wed, Fri 2:00 PM',
      credits: 4,
      capacity: 25,
      enrolled: 24,
      department: 'Chemistry',
    },
    {
      id: 6,
      code: 'HIST101',
      name: 'World History',
      instructor: 'Prof. Wilson',
      schedule: 'Tue, Thu 1:00 PM',
      credits: 3,
      capacity: 45,
      enrolled: 40,
      department: 'History',
    },
  ]

  const filteredCourses = availableCourses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId])
    }
  }

  const handleDrop = (courseId) => {
    setEnrolledCourses(enrolledCourses.filter((id) => id !== courseId))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Registration</h1>
        <p className="text-gray-600">Browse and enroll in available courses for the upcoming semester.</p>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses by name, code, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCourses.map((course) => {
          const isEnrolled = enrolledCourses.includes(course.id)
          const isFull = course.enrolled >= course.capacity

          return (
            <div key={course.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xl font-bold text-gray-900">{course.code}</span>
                    <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs font-medium">
                      {course.credits} Credits
                    </span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                      {course.department}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  {course.schedule}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    {course.enrolled} / {course.capacity} enrolled
                  </div>
                  {isFull && (
                    <span className="text-red-600 text-xs font-medium">Course Full</span>
                  )}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      isFull ? 'bg-red-500' : 'bg-primary-600'
                    }`}
                    style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>

              <button
                onClick={() => (isEnrolled ? handleDrop(course.id) : handleEnroll(course.id))}
                disabled={isFull && !isEnrolled}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                  isEnrolled
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : isFull
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isEnrolled ? (
                  <span className="flex items-center justify-center">
                    <Check className="h-4 w-4 mr-2" />
                    Enrolled
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <Plus className="h-4 w-4 mr-2" />
                    Enroll Now
                  </span>
                )}
              </button>
            </div>
          )
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="card text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No courses found matching your search.</p>
        </div>
      )}
    </div>
  )
}

export default Registration

