import React from 'react'
import { Calendar, Users, DollarSign, MapPin } from 'lucide-react'
import { format } from 'date-fns'

export default function EventCard({ event, variant = 'default' }) {
  const isUpcoming = variant === 'upcoming' || event.status === 'upcoming'
  
  return (
    <div className={`card hover:shadow-lg transition-shadow cursor-pointer ${
      isUpcoming ? 'border-l-4 border-l-primary' : 'border-l-4 border-l-gray-300'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.name}</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-primary" />
              {format(new Date(event.date), 'MMM d, yyyy')}
            </div>
            
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2 text-secondary" />
              {event.attendeeCount} attendees
            </div>
            
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-accent" />
              ${event.budget.toLocaleString()}
            </div>
            
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2 text-gray-500" />
              Venue #{event.venueId}
            </div>
          </div>
        </div>
        
        <div className="mt-4 sm:mt-0 sm:ml-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            isUpcoming 
              ? 'bg-primary bg-opacity-10 text-primary' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            {isUpcoming ? 'Upcoming' : 'Past'}
          </span>
        </div>
      </div>
    </div>
  )
}