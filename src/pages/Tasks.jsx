import React, { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import TaskItem from '../components/TaskItem'

export default function Tasks() {
  const { state, dispatch } = useAppContext()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [newTask, setNewTask] = useState({
    eventId: 1,
    name: '',
    description: '',
    dueDate: '',
    assignee: '',
    status: 'pending'
  })
  
  const filteredTasks = state.tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || task.status === filterStatus
    return matchesSearch && matchesFilter
  })
  
  const pendingTasks = filteredTasks.filter(task => task.status === 'pending')
  const completedTasks = filteredTasks.filter(task => task.status === 'completed')
  
  const handleCreateTask = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_TASK',
      payload: newTask
    })
    setNewTask({
      eventId: 1,
      name: '',
      description: '',
      dueDate: '',
      assignee: '',
      status: 'pending'
    })
    setShowCreateForm(false)
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Task Management</h2>
          <p className="text-gray-600 mt-1">Organize and track event tasks with Kanban boards</p>
        </div>
        
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Task
        </button>
      </div>
      
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input w-full sm:w-auto"
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      
      {/* Create Task Form */}
      {showCreateForm && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Task</h3>
          
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Name
                </label>
                <input
                  type="text"
                  required
                  value={newTask.name}
                  onChange={(e) => setNewTask({...newTask, name: e.target.value})}
                  className="input w-full"
                  placeholder="Enter task name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignee
                </label>
                <input
                  type="text"
                  required
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  className="input w-full"
                  placeholder="Assign to..."
                />
              </div>
              
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  required
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="input w-full"
                  rows={3}
                  placeholder="Task description..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  required
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                  className="input w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event
                </label>
                <select
                  value={newTask.eventId}
                  onChange={(e) => setNewTask({...newTask, eventId: parseInt(e.target.value)})}
                  className="input w-full"
                >
                  {state.events.map(event => (
                    <option key={event.id} value={event.id}>
                      {event.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                Create Task
              </button>
              <button 
                type="button" 
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      {/* Task Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-semibold text-warning">{pendingTasks.length}</div>
          <div className="text-sm text-gray-600 mt-1">Pending Tasks</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-success">{completedTasks.length}</div>
          <div className="text-sm text-gray-600 mt-1">Completed Tasks</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-primary">
            {state.tasks.length > 0 
              ? Math.round((completedTasks.length / state.tasks.length) * 100)
              : 0
            }%
          </div>
          <div className="text-sm text-gray-600 mt-1">Completion Rate</div>
        </div>
      </div>
      
      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Tasks Column */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Pending Tasks</h3>
            <span className="bg-warning bg-opacity-10 text-warning px-2 py-1 rounded-full text-sm font-medium">
              {pendingTasks.length}
            </span>
          </div>
          
          <div className="space-y-4">
            {pendingTasks.length > 0 ? (
              pendingTasks.map(task => (
                <TaskItem key={task.id} task={task} variant="pending" />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No pending tasks</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Completed Tasks Column */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Completed Tasks</h3>
            <span className="bg-success bg-opacity-10 text-success px-2 py-1 rounded-full text-sm font-medium">
              {completedTasks.length}
            </span>
          </div>
          
          <div className="space-y-4">
            {completedTasks.length > 0 ? (
              completedTasks.map(task => (
                <TaskItem key={task.id} task={task} variant="completed" />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No completed tasks</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}