import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Users, BookOpen, Calendar, FileText, Award } from 'lucide-react'

function CourseDetails() {
  const { id } = useParams()

  // Mock course data - in real app, this would come from API
  const course = {
    id: parseInt(id),
    code: id === '1' ? 'CS101' : id === '2' ? 'MATH201' : 'ENG102',
    name: id === '1' 
      ? 'Introduction to Computer Science' 
      : id === '2' 
      ? 'Calculus II' 
      : 'Advanced Writing',
    instructor: id === '1' ? 'Dr. Smith' : id === '2' ? 'Dr. Johnson' : 'Prof. Williams',
    credits: id === '2' ? 4 : 3,
    schedule: id === '1' 
      ? 'Mon, Wed, Fri 10:00 AM - 11:30 AM' 
      : id === '2' 
      ? 'Tue, Thu 2:00 PM - 4:00 PM' 
      : 'Mon, Wed 1:00 PM - 2:30 PM',
    location: 'Building A, Room 201',
    description: id === '1'
      ? 'An introduction to fundamental concepts of computer science including programming, data structures, algorithms, and software engineering principles. Students will learn to think computationally and solve problems using programming languages.'
      : id === '2'
      ? 'Continuation of Calculus I. Topics include integration techniques, applications of integration, sequences and series, and differential equations. Emphasis on problem-solving and mathematical reasoning.'
      : 'Advanced composition course focusing on academic writing, research methods, and critical analysis. Students will develop skills in argumentation, documentation, and professional communication.',
    prerequisites: id === '1' ? 'None' : id === '2' ? 'MATH101' : 'ENG101',
    enrollment: 45,
    capacity: 50,
    grade: id === '1' ? 'A-' : id === '2' ? 'B+' : 'A',
  }

  const assignments = [
    { id: 1, title: 'Programming Assignment 1', dueDate: 'Oct 10, 2024', status: 'Submitted', score: 95 },
    { id: 2, title: 'Midterm Exam', dueDate: 'Oct 15, 2024', status: 'Upcoming', score: null },
    { id: 3, title: 'Final Project', dueDate: 'Dec 10, 2024', status: 'In Progress', score: null },
  ]

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard"
        className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>

      <div className="card">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl font-bold text-gray-900">{course.code}</span>
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                {course.credits} Credits
              </span>
              {course.grade && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Grade: {course.grade}
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.name}</h1>
            <p className="text-gray-600 text-lg">{course.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Instructor</p>
                <p className="font-medium text-gray-900">{course.instructor}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Schedule</p>
                <p className="font-medium text-gray-900">{course.schedule}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <BookOpen className="h-5 w-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Location</p>
                <p className="font-medium text-gray-900">{course.location}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <FileText className="h-5 w-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Prerequisites</p>
                <p className="font-medium text-gray-900">{course.prerequisites}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Enrollment</p>
                <p className="font-medium text-gray-900">
                  {course.enrollment} / {course.capacity} students
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${(course.enrollment / course.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assignments Section */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Assignments & Exams</h2>
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-1">{assignment.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Due: {assignment.dueDate}
                  </div>
                  {assignment.score && (
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      Score: {assignment.score}%
                    </div>
                  )}
                </div>
              </div>
              <div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    assignment.status === 'Submitted'
                      ? 'bg-green-100 text-green-700'
                      : assignment.status === 'Upcoming'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {assignment.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CourseDetails

