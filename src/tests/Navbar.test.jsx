import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../store/cartSlice.js'
import { AuthProvider } from '../context/AuthContext.jsx'
import Navbar from '../components/Navbar.jsx'

function renderNavbar() {
  const store = configureStore({ reducer: { cart: cartReducer } })
  return render(
    <Provider store={store}>
      <AuthProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </AuthProvider>
    </Provider>
  )
}

describe('Navbar', () => {
  it('renders brand name', () => {
    renderNavbar()
    expect(screen.getByText('ShopEasy')).toBeInTheDocument()
  })

  it('renders login link when user is not authenticated', () => {
    renderNavbar()
    expect(screen.getByText('შესვლა')).toBeInTheDocument()
  })
})
