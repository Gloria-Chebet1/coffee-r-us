import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import AdminPortal from '../components/AdminPortal'

vi.mock('../hooks/useCoffee', () => ({
  default: () => ({
    addCoffee: vi.fn()
  })
}))

describe('AdminPortal', () => {
  it('renders the form fields', () => {
    render(<AdminPortal />)
    expect(screen.getByText('Coffee Name')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Origin')).toBeInTheDocument()
    expect(screen.getByText('Price')).toBeInTheDocument()
    expect(screen.getByText('Submit')).toBeInTheDocument()
  })

  it('shows error when form is submitted empty', async () => {
    render(<AdminPortal />)
    await userEvent.click(screen.getByText('Submit'))
    expect(screen.getByText('All fields are required')).toBeInTheDocument()
  })
})