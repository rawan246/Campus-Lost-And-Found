
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import Dashboard from '../components/Dashboard'

vi.mock('../features/itemSlice', () => ({
  readItemThunk: () => ({ type: 'items/read' }),
  deleteItemThunk: {
    pending: { match: () => false },
    fulfilled: { match: () => false },
    rejected: { match: () => false }
  }
}))

const mockItems = [
  {
    _id: '1',
    email: 'student@test.com',
    itemName: 'Black Wallet',
    category: 'Accessories',
    type: 'Found',
    location: 'Library',
    date: '2026-12-20',
    isResolved: false
  },
  {
    _id: '2',
    email: 'student@test.com',
    itemName: 'Lost Laptop',
    category: 'Electronics',
    type: 'Lost',
    location: 'Lab',
    date: '2026-12-19',
    isResolved: true
  },
  {
    _id: '3',
    email: 'another@test.com',
    itemName: 'Other Student Bag',
    category: 'Accessories',
    type: 'Lost',
    location: 'Library',
    date: '2026-12-18',
    isResolved: false
  }
]

function renderDashboard(user = {
  username: 'Test Student',
  email: 'student@test.com'
}) {
  const store = configureStore({
    reducer: {
      user: (state = { user }) => state,
      item: (state = {
        items: mockItems,
        isLoading: false
      }) => state
    }
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    </Provider>
  )
}

describe('Dashboard Component', () => {

  it('should display the student welcome message', () => {
    renderDashboard()

    expect(
      screen.getByText('Welcome, Test Student!')
    ).toBeInTheDocument()
  })

  it('should display the correct dashboard statistics', () => {
    renderDashboard()

    expect(screen.getByText('Active Reports').nextElementSibling)
      .toHaveTextContent('1')

    expect(screen.getByText('Lost Items').nextElementSibling)
      .toHaveTextContent('1')

    expect(screen.getByText('Report Submitted').nextElementSibling)
      .toHaveTextContent('2')
  })

  it('should display only the logged-in student items', () => {
    renderDashboard()

    expect(screen.getByText('Black Wallet')).toBeInTheDocument()
    expect(screen.getByText('Lost Laptop')).toBeInTheDocument()

    expect(
      screen.queryByText('Other Student Bag')
    ).not.toBeInTheDocument()
  })

  it('should display login alert when user is not logged in', () => {
    renderDashboard(null)

    expect(
      screen.getByText('Please login to view your dashboard.')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Login' })
    ).toBeInTheDocument()
  })

})
