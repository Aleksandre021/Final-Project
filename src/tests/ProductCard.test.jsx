import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../store/cartSlice.js'
import ProductCard from '../components/ProductCard.jsx'

const testProduct = {
  id: 1,
  title: 'ტესტ პროდუქტი',
  price: 25,
  image: 'https://example.com/image.jpg'
}

function renderWithProviders(ui) {
  const store = configureStore({ reducer: { cart: cartReducer } })
  return render(
    <Provider store={store}>
      <MemoryRouter>{ui}</MemoryRouter>
    </Provider>
  )
}

describe('ProductCard', () => {
  it('renders product title and price', () => {
    renderWithProviders(<ProductCard product={testProduct} />)
    expect(screen.getByText('ტესტ პროდუქტი')).toBeInTheDocument()
    expect(screen.getByText('$25')).toBeInTheDocument()
  })

  it('renders add to cart button', () => {
    renderWithProviders(<ProductCard product={testProduct} />)
    expect(screen.getByText('კალათაში დამატება')).toBeInTheDocument()
  })
})
