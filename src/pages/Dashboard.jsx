import { Link } from 'react-router-dom'
import { BookOpen, Users, Calendar, Award, TrendingUp, Clock } from 'lucide-react'

function Dashboard() {
  const stats = [
    { label: 'Enrolled Courses', value: '5', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Total Credits', value: '18', icon: Award, color: 'bg-green-500' },
    { label: 'GPA', value: '3.8', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Upcoming Exams', value: '3', icon: Calendar, color: 'bg-orange-500' },
  ]

  const recentCourses = [
    {
      id: 1,
      code: 'CS101',
      name: 'Introduction to Computer Science',
      instructor: 'Dr. Smith',
      schedule: 'Mon, Wed, Fri 10:00 AM',
      credits: 3,
    },
    {
      id: 2,
      code: 'MATH201',
      name: 'Calculus II',
      instructor: 'Dr. Johnson',
      schedule: 'Tue, Thu 2:00 PM',
      credits: 4,
    },
    {
      id: 3,
      code: 'ENG102',
      name: 'Advanced Writing',
      instructor: 'Prof. Williams',
      schedule: 'Mon, Wed 1:00 PM',
      credits: 3,
    },
  ]

  const upcomingEvents = [
    { title: 'Midterm Exam - CS101', date: 'Oct 15, 2024', time: '10:00 AM' },
    { title: 'Assignment Due - MATH201', date: 'Oct 18, 2024', time: '11:59 PM' },
    { title: 'Project Presentation - ENG102', date: 'Oct 20, 2024', time: '2:00 PM' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your academic progress.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Courses */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
            <Link to="/registration" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="block p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-gray-900">{course.code}</span>
                      <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                        {course.credits} Credits
                      </span>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{course.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {course.schedule}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{event.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{event.date}</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

