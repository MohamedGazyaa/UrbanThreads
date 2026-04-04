import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { placeOrderThunk } from '../order/orderSlice'

const API_URL = import.meta.env.VITE_API_URL

const loadCart = () => {
  try {
    const saved = localStorage.getItem('cart')
    return saved ? { items: JSON.parse(saved) } : { items: [] }
  } catch {
    return { items: [] }
  }
}

export const saveCart = (items) => {
  try {
    localStorage.setItem('cart', JSON.stringify(items))
  } catch {
    // ignore write errors
  }
}

// Handles checkout: holds points with Gameball if any were redeemed, then places the order.
// Payload: { redeemedPoints, totalDiscount }
export const checkout = createAsyncThunk(
  'cart/checkout',
  async ({ redeemedPoints, totalDiscount }, { getState, dispatch, rejectWithValue }) => {
    const { cart, auth } = getState()
    const { user, token } = auth

    let pointsHoldReference = null

    if (redeemedPoints > 0) {
      const response = await fetch(`${API_URL}/api/checkout/hold-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customerId: user.id,
          transactionTime: new Date().toISOString(),
          email: user.email,
          mobile: user.mobile ?? null,
          pointsToHold: redeemedPoints,
        }),
      })

      const data = await response.json()
      if (!response.ok) return rejectWithValue(data.error)
      pointsHoldReference = data.holdReference
    }

    await dispatch(placeOrderThunk({ cart, auth, totalDiscount, pointsHoldReference }))
  }
)

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadCart(),
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find((item) => item.id === action.payload.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    removeFromCart(state, action) {
      const existing = state.items.find((item) => item.id === action.payload)
      if (!existing) return
      if (existing.quantity > 1) {
        existing.quantity -= 1
      } else {
        state.items = state.items.filter((item) => item.id !== action.payload)
      }
    },
    deleteFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, deleteFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
