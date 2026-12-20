
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import BrowseItems from '../components/BrowseItems'

vi.mock('../features/itemSlice', () => ({
  readItemThunk: () => ({ type: 'items/read' })
}))

vi.mock('../features/categorySlice', () => ({
  readCategoriesThunk: () => ({ type: 'categories/read' })
}))

const mockItems = [
  {
    _id: '1',
    itemName: 'Black Wallet',
    description: 'A black leather wallet',
    category: 'Accessories',
    type: 'Found',
    location: 'Library',
    date: '2026-12-20',
    isResolved: false
  },
  {
    _id: '2',
    itemName: 'Lost Laptop',
    description: 'Silver laptop',
    category: 'Electronics',
    type: 'Lost',
    location: 'Lab',
    date: '2026-12-19',
    isResolved: false
  }
]

const mockCategories = [
  {
    _id: '1',
    categoryName: 'Accessories',
    isActive: true
  },
  {
    _id: '2',
    categoryName: 'Electronics',
    isActive: true
  }
]

function renderBrowseItems() {
  const store = configureStore({
    reducer: {
      item: (state = {
        items: mockItems,
        isLoading: false
      }) => state,

      category: (state = {
        categories: mockCategories
      }) => state
    }
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <BrowseItems />
      </MemoryRouter>
    </Provider>
  )
}

describe('BrowseItems Component', () => {

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should display the Browse Items heading', () => {
    renderBrowseItems()

    expect(
      screen.getByRole('heading', { name: 'Browse Items' })
    ).toBeInTheDocument()
  })

  it('should display available items', () => {
    renderBrowseItems()

    expect(screen.getByText('Black Wallet')).toBeInTheDocument()
    expect(screen.getByText('Lost Laptop')).toBeInTheDocument()
  })

  it('should filter items by search keyword', () => {
    renderBrowseItems()

    const searchInput = screen.getByPlaceholderText(
      'Search item, keyword or location...'
    )

    fireEvent.change(searchInput, {
      target: { value: 'wallet' }
    })

    fireEvent.click(
      screen.getByRole('button', { name: /Apply Filters/i })
    )

    expect(screen.getByText('Black Wallet')).toBeInTheDocument()
    expect(screen.queryByText('Lost Laptop')).not.toBeInTheDocument()
  })

  it('should clear search filters', () => {
    renderBrowseItems()

    const searchInput = screen.getByPlaceholderText(
      'Search item, keyword or location...'
    )

    fireEvent.change(searchInput, {
      target: { value: 'wallet' }
    })

    fireEvent.click(
      screen.getByRole('button', { name: /Apply Filters/i })
    )

    fireEvent.click(
      screen.getByRole('button', { name: /Clear Filters/i })
    )

    expect(screen.getByText('Black Wallet')).toBeInTheDocument()
    expect(screen.getByText('Lost Laptop')).toBeInTheDocument()
  })

})
