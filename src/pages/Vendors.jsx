import React, { useState } from 'react'
import { Plus, Search, Star } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import VendorProfile from '../components/VendorProfile'

export default function Vendors() {
  const { state, dispatch } = useAppContext()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newVendor, setNewVendor] = useState({
    name: '',
    contact: '',
    serviceType: '',
    rating: 5.0,
    contract: 'Active'
  })
  
  const filteredVendors = state.vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.serviceType.toLowerCase().includes(searchTerm.toLowerCase())
  )
  
  const handleCreateVendor = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_VENDOR',
      payload: newVendor
    })
    setNewVendor({
      name: '',
      contact: '',
      serviceType: '',
      rating: 5.0,
      contract: 'Active'
    })
    setShowCreateForm(false)
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Vendor Management</h2>
          <p className="text-gray-600 mt-1">Manage your trusted event vendors</p>
        </div>
        
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Vendor
        </button>
      </div>
      
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search vendors by name or service type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input pl-10 w-full"
        />
      </div>
      
      {/* Create Vendor Form */}
      {showCreateForm && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Vendor</h3>
          
          <form onSubmit={handleCreateVendor} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vendor Name
                </label>
                <input
                  type="text"
                  required
                  value={newVendor.name}
                  onChange={(e) => setNewVendor({...newVendor, name: e.target.value})}
                  className="input w-full"
                  placeholder="Enter vendor name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email
                </label>
                <input
                  type="email"
                  required
                  value={newVendor.contact}
                  onChange={(e) => setNewVendor({...newVendor, contact: e.target.value})}
                  className="input w-full"
                  placeholder="vendor@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type
                </label>
                <select
                  required
                  value={newVendor.serviceType}
                  onChange={(e) => setNewVendor({...newVendor, serviceType: e.target.value})}
                  className="input w-full"
                >
                  <option value="">Select service type</option>
                  <option value="Catering">Catering</option>
                  <option value="Photography">Photography</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Decoration">Decoration</option>
                  <option value="Audio/Visual">Audio/Visual</option>
                  <option value="Security">Security</option>
                  <option value="Transportation">Transportation</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Initial Rating
                </label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  value={newVendor.rating}
                  onChange={(e) => setNewVendor({...newVendor, rating: parseFloat(e.target.value)})}
                  className="input w-full"
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                Add Vendor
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
      
      {/* Vendor Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-semibold text-primary">{state.vendors.length}</div>
          <div className="text-sm text-gray-600 mt-1">Total Vendors</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center">
            <Star className="h-5 w-5 text-accent mr-1" />
            <span className="text-2xl font-semibold text-accent">
              {state.vendors.length > 0 
                ? (state.vendors.reduce((sum, v) => sum + v.rating, 0) / state.vendors.length).toFixed(1)
                : '0.0'
              }
            </span>
          </div>
          <div className="text-sm text-gray-600 mt-1">Average Rating</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-secondary">
            {state.vendors.filter(v => v.contract === 'Active').length}
          </div>
          <div className="text-sm text-gray-600 mt-1">Active Contracts</div>
        </div>
      </div>
      
      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.length > 0 ? (
          filteredVendors.map(vendor => (
            <VendorProfile key={vendor.id} vendor={vendor} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-500">
              <p className="text-lg">No vendors found</p>
              <p className="mt-2">Add your first vendor to get started</p>
            </div>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="btn-primary mt-4"
            >
              Add Vendor
            </button>
          </div>
        )}
      </div>
    </div>
  )
}