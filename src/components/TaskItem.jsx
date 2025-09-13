import React from 'react'
import { Calendar, User, Check, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { useAppContext } from '../context/AppContext'

export default function TaskItem({ task, variant = 'pending' }) {
  const { dispatch } = useAppContext()
  const isCompleted = task.status === 'completed' || variant === 'completed'
  
  const handleStatusChange = () => {
    dispatch({
      type: 'UPDATE_TASK_STATUS',
      payload: {
        id: task.id,
        status: isCompleted ? 'pending' : 'completed'
      }
    })
  }
  
  return (
    <div className={`card hover:shadow-md transition-all ${
      isCompleted ? 'bg-gray-50 opacity-75' : ''
    }`}>
      <div className="flex items-start space-x-4">
        <button
          onClick={handleStatusChange}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompleted
              ? 'bg-success border-success text-white'
              : 'border-gray-300 hover:border-primary'
          }`}
        >
          {isCompleted && <Check className="h-3 w-3" />}
        </button>
        
        <div className="flex-1 min-w-0">
          <h3 className={`text-base font-medium ${
            isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
          }`}>
            {task.name}
          </h3>
          
          <p className={`text-sm mt-1 ${
            isCompleted ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {task.description}
          </p>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mt-3 space-y-2 sm:space-y-0">
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-2" />
              Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <User className="h-4 w-4 mr-2" />
              {task.assignee}
            </div>
            
            <div className="flex items-center">
              {isCompleted ? (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success bg-opacity-10 text-success">
                  <Check className="h-3 w-3 mr-1" />
                  Completed
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning bg-opacity-10 text-warning">
                  <Clock className="h-3 w-3 mr-1" />
                  Pending
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}