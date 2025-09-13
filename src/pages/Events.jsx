import React, { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import EventCard from '../components/EventCard'

export default function Events() {
  const { state, dispatch } = useAppContext()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newEvent, setNewEvent] = useState({
    name: '',
    date: '',
    venueId: 1,
    attendeeCount: 0,
    budget: 0,
    status: 'upcoming'
  })
  
  const filteredEvents = state.events.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  
  const handleCreateEvent = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_EVENT',
      payload: newEvent
    })
    setNewEvent({
      name: '',
      date: '',
      venueId: 1,
      attendeeCount: 0,
      budget: 0,
      status: 'upcoming'
    })
    setShowCreateForm(false)
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Events</h2>
          <p className="text-gray-600 mt-1">Manage all your events in one place</p>
        </div>
        
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Event
        </button>
      </div>
      
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        
        <button className="btn-secondary flex items-center">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </button>
      </div>
      
      {/* Create Event Form */}
      {showCreateForm && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Event</h3>
          
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Name
                </label>
                <input
                  type="text"
                  required
                  value={newEvent.name}
                  onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                  className="input w-full"
                  placeholder="Enter event name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="input w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Attendees
                </label>
                <input
                  type="number"
                  required
                  value={newEvent.attendeeCount}
                  onChange={(e) => setNewEvent({...newEvent, attendeeCount: parseInt(e.target.value)})}
                  className="input w-full"
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget ($)
                </label>
                <input
                  type="number"
                  required
                  value={newEvent.budget}
                  onChange={(e) => setNewEvent({...newEvent, budget: parseInt(e.target.value)})}
                  className="input w-full"
                  placeholder="0"
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                Create Event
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
      
      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500">
              <p className="text-lg">No events found</p>
              <p className="mt-2">Create your first event to get started</p>
            </div>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="btn-primary mt-4"
            >
              Create Event
            </button>
          </div>
        )}
      </div>
    </div>
  )
}