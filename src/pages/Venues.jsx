import React from 'react'
import { MapPin, Users, Phone } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function Venues() {
  const { state } = useAppContext()
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Venue Booking</h2>
          <p className="text-gray-600 mt-1">Find and manage event venues</p>
        </div>
        
        <button className="btn-primary mt-4 sm:mt-0">
          Book New Venue
        </button>
      </div>
      
      {/* Venue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-semibold text-primary">{state.venues.length}</div>
          <div className="text-sm text-gray-600 mt-1">Available Venues</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-secondary">
            {state.venues.reduce((sum, v) => sum + v.capacity, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Capacity</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-accent">2</div>
          <div className="text-sm text-gray-600 mt-1">Booked This Month</div>
        </div>
      </div>
      
      {/* Interactive Calendar Placeholder */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Venue Availability Calendar</h3>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <div className="text-gray-500">
            <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg">Interactive Calendar Coming Soon</p>
            <p className="mt-2">Book venues with real-time availability checks</p>
          </div>
        </div>
      </div>
      
      {/* Venues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.venues.map(venue => (
          <div key={venue.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{venue.name}</h3>
                
                <div className="mt-3 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {venue.address}
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    Capacity: {venue.capacity} people
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    {venue.contact}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex space-x-3">
              <button className="btn-primary text-sm flex-1">
                Book Venue
              </button>
              <button className="btn-secondary text-sm">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Floor Plans Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Floor Plans & Layouts</h3>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <div className="text-gray-500">
            <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg">Floor Plan Management</p>
            <p className="mt-2">Upload and manage venue floor plans for optimal event layout</p>
            <button className="btn-primary mt-4">Upload Floor Plan</button>
          </div>
        </div>
      </div>
    </div>
  )
}