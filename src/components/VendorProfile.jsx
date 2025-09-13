import React from 'react'
import { Star, Mail, FileText } from 'lucide-react'

export default function VendorProfile({ vendor, variant = 'full' }) {
  const isCompact = variant === 'compact'
  
  return (
    <div className={`card ${isCompact ? 'p-4' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`font-semibold text-gray-900 ${isCompact ? 'text-base' : 'text-lg'}`}>
            {vendor.name}
          </h3>
          
          <p className={`text-gray-600 ${isCompact ? 'text-sm' : 'text-base'} mt-1`}>
            {vendor.serviceType}
          </p>
          
          {!isCompact && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="h-4 w-4 mr-2" />
                {vendor.contact}
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <FileText className="h-4 w-4 mr-2" />
                Contract: {vendor.contract}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center ml-4">
          <Star className="h-4 w-4 text-accent mr-1" />
          <span className={`font-medium ${isCompact ? 'text-sm' : 'text-base'}`}>
            {vendor.rating}
          </span>
        </div>
      </div>
      
      {!isCompact && (
        <div className="mt-4 flex space-x-3">
          <button className="btn-primary text-sm">
            View Details
          </button>
          <button className="btn-secondary text-sm">
            Contact
          </button>
        </div>
      )}
    </div>
  )
}