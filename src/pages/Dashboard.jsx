import React from 'react'
import { Calendar, Users, MapPin, CheckSquare, TrendingUp, DollarSign } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import EventCard from '../components/EventCard'
import TaskItem from '../components/TaskItem'

export default function Dashboard() {
  const { state } = useAppContext()
  
  const upcomingEvents = state.events.filter(event => event.status === 'upcoming')
  const recentTasks = state.tasks.slice(0, 3)
  const totalBudget = state.events.reduce((sum, event) => sum + event.budget, 0)
  const totalAttendees = state.events.reduce((sum, event) => sum + event.attendeeCount, 0)
  
  const stats = [
    {
      name: 'Active Events',
      value: upcomingEvents.length,
      icon: Calendar,
      color: 'text-primary',
      bgColor: 'bg-primary bg-opacity-10'
    },
    {
      name: 'Total Attendees',
      value: totalAttendees.toLocaleString(),
      icon: Users,
      color: 'text-secondary',
      bgColor: 'bg-secondary bg-opacity-10'
    },
    {
      name: 'Active Vendors',
      value: state.vendors.length,
      icon: Users,
      color: 'text-accent',
      bgColor: 'bg-accent bg-opacity-10'
    },
    {
      name: 'Total Budget',
      value: `$${totalBudget.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-success',
      bgColor: 'bg-success bg-opacity-10'
    }
  ]
  
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-primary rounded-lg p-6 text-white">
        <h2 className="text-2xl font-semibold mb-2">Welcome to EventFlow</h2>
        <p className="text-white text-opacity-90">
          Effortless event planning, from concept to completion. Manage your events with confidence.
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} variant="upcoming" />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No upcoming events</p>
                <button className="btn-primary mt-3">Create Event</button>
              </div>
            )}
          </div>
        </div>
        
        {/* Recent Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Tasks</h3>
            <CheckSquare className="h-5 w-5 text-secondary" />
          </div>
          
          <div className="space-y-4">
            {recentTasks.length > 0 ? (
              recentTasks.map(task => (
                <TaskItem key={task.id} task={task} />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No tasks yet</p>
                <button className="btn-secondary mt-3">Add Task</button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button className="card hover:shadow-md transition-shadow text-left">
          <div className="flex items-center">
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-gray-900">New Event</h4>
              <p className="text-sm text-gray-600">Create a new event</p>
            </div>
          </div>
        </button>
        
        <button className="card hover:shadow-md transition-shadow text-left">
          <div className="flex items-center">
            <div className="p-3 bg-secondary bg-opacity-10 rounded-lg">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-gray-900">Add Vendor</h4>
              <p className="text-sm text-gray-600">Register new vendor</p>
            </div>
          </div>
        </button>
        
        <button className="card hover:shadow-md transition-shadow text-left">
          <div className="flex items-center">
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
              <MapPin className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-gray-900">Book Venue</h4>
              <p className="text-sm text-gray-600">Find and book venue</p>
            </div>
          </div>
        </button>
        
        <button className="card hover:shadow-md transition-shadow text-left">
          <div className="flex items-center">
            <div className="p-3 bg-success bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-gray-900">Analytics</h4>
              <p className="text-sm text-gray-600">View insights</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}