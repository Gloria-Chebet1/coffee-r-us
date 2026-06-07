import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import Shop from '../components/Shop'

vi.mock('../hooks/useCoffee', () => ({
  default: () => ({
    coffees: [
      { id: 1, name: 'Vanilla Bean', description: 'Medium Roast', origin: 'Colombia', price: 10.00 },
      { id: 2, name: 'House Blend', description: 'Dark Roast', origin: 'Vietnam', price: 12.00 }
    ],
    loading: false,
    error: null,
    updateCoffee: vi.fn(),
    deleteCoffee: vi.fn()
  })
}))

describe('Shop', () => {
  it('renders coffee cards', () => {
    render(<Shop />)
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('House Blend')).toBeInTheDocument()
  })

  it('filters coffees on search', async () => {
    render(<Shop />)
    const searchBar = screen.getByPlaceholderText('Search...')
    await userEvent.type(searchBar, 'Vanilla')
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.queryByText('House Blend')).not.toBeInTheDocument()
  })
})