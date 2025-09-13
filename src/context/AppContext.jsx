import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  events: [
    {
      id: 1,
      name: "Corporate Annual Meeting",
      date: "2024-02-15",
      venueId: 1,
      attendeeCount: 150,
      budget: 25000,
      status: "upcoming"
    },
    {
      id: 2,
      name: "Product Launch Event",
      date: "2024-03-20",
      venueId: 2,
      attendeeCount: 300,
      budget: 50000,
      status: "upcoming"
    }
  ],
  vendors: [
    {
      id: 1,
      name: "Elite Catering",
      contact: "john@elitecatering.com",
      serviceType: "Catering",
      rating: 4.8,
      contract: "Active"
    },
    {
      id: 2,
      name: "Perfect Shots Photography",
      contact: "info@perfectshots.com",
      serviceType: "Photography",
      rating: 4.9,
      contract: "Active"
    }
  ],
  venues: [
    {
      id: 1,
      name: "Grand Convention Center",
      address: "123 Main St, City",
      capacity: 500,
      contact: "booking@grandcenter.com"
    },
    {
      id: 2,
      name: "Skyline Hotel Ballroom",
      address: "456 Sky Ave, Downtown",
      capacity: 200,
      contact: "events@skylinehotel.com"
    }
  ],
  attendees: [
    {
      id: 1,
      eventId: 1,
      name: "Alice Johnson",
      email: "alice@company.com",
      ticketType: "VIP",
      attendanceStatus: "confirmed"
    },
    {
      id: 2,
      eventId: 1,
      name: "Bob Smith",
      email: "bob@company.com",
      ticketType: "Standard",
      attendanceStatus: "pending"
    }
  ],
  tasks: [
    {
      id: 1,
      eventId: 1,
      name: "Book catering service",
      description: "Contact caterer and finalize menu",
      dueDate: "2024-02-10",
      assignee: "Sarah Wilson",
      status: "pending"
    },
    {
      id: 2,
      eventId: 1,
      name: "Send invitations",
      description: "Email invitations to all attendees",
      dueDate: "2024-02-05",
      assignee: "Mike Chen",
      status: "completed"
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_EVENT':
      return {
        ...state,
        events: [...state.events, { ...action.payload, id: Date.now() }]
      }
    case 'ADD_VENDOR':
      return {
        ...state,
        vendors: [...state.vendors, { ...action.payload, id: Date.now() }]
      }
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, { ...action.payload, id: Date.now() }]
      }
    case 'UPDATE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}