import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { clearCart } from '../Cart/cartSlice'

const API_URL = import.meta.env.VITE_API_URL

export const placeOrderThunk = createAsyncThunk(
  'order/place',
  async ({ cart, auth, totalDiscount, pointsHoldReference }) => {
    const { user, token } = auth
    const totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const totalPaid = Math.max(0, totalPrice - totalDiscount)

    let pointsToEarn = null
    try {
      const res = await fetch(`${API_URL}/api/orders/cashback-preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          customerId: user.id,
          email: user.email,
          mobile: user.mobile ?? null,
          totalPaid,
          totalPrice,
          totalDiscount,
        }),
      })
      if (res.ok) {
        const data = await res.json()
        pointsToEarn = data.totalPoints ?? null
      }
    } catch {
      // non-critical, proceed without it
    }

    const order = {
      orderId: crypto.randomUUID(),
      orderDate: new Date().toISOString(),
      customerId: user.id,
      email: user.email,
      mobile: user.mobile ?? null,
      totalPrice,
      totalDiscount,
      totalPaid,
      pointsToEarn,
      lineItems: cart.items.map((item) => ({
        productId: item.id,
        name: item.title,
        quantity: item.quantity,
        price: item.price,
      })),
      redemption: {
        pointsHoldReference: pointsHoldReference ?? null,
      },
    }

    return order
  }
)

export const submitOrder = createAsyncThunk(
  'order/submit',
  async (_, { getState, dispatch, rejectWithValue }) => {
    const { order, auth } = getState()
    const o = order.current
    const response = await fetch(`${API_URL}/api/orders/place`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${auth.token}`,
      },
      body: JSON.stringify({
        customerId: o.customerId,
        orderId: o.orderId,
        orderDate: o.orderDate,
        totalPaid: o.totalPaid,
        email: o.email,
        mobile: o.mobile,
        totalPrice: o.totalPrice,
        totalDiscount: o.totalDiscount,
        lineItems: o.lineItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          title: item.name,
        })),
        redemption: o.redemption,
      }),
    })
    const data = await response.json()
    if (!response.ok) return rejectWithValue(data.error)
    dispatch(clearCart())
    return data
  }
)

const ORDER_KEY = 'order_state'

function loadOrders() {
  try {
    const saved = localStorage.getItem(ORDER_KEY)
    return saved ? JSON.parse(saved) : { current: null, history: [] }
  } catch {
    return { current: null, history: [] }
  }
}

function saveOrders(state) {
  try {
    localStorage.setItem(ORDER_KEY, JSON.stringify(state))
  } catch {
    // ignore write errors
  }
}

const orderSlice = createSlice({
  name: 'order',
  initialState: loadOrders(),
  reducers: {
    clearCurrentOrder(state) {
      state.current = null
      saveOrders({ current: null, history: state.history })
    },
  },
  extraReducers: (builder) => {
    builder.addCase(placeOrderThunk.fulfilled, (state, action) => {
      state.current = action.payload
      state.history.push(action.payload)
      saveOrders({ current: state.current, history: state.history })
    })
  },
})

export const { clearCurrentOrder } = orderSlice.actions
export default orderSlice.reducer
