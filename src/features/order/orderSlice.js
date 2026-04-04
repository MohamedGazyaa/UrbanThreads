import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { clearCart } from '../Cart/cartSlice'

const API_URL = import.meta.env.VITE_API_URL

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

function buildOrder(cart, auth, { totalDiscount, pointsHoldReference }) {
  const { user } = auth
  const totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalPaid = Math.max(0, totalPrice - totalDiscount)

  return {
    orderId: crypto.randomUUID(),
    orderDate: new Date().toISOString(),
    customerId: user.id,
    email: user.email,
    mobile: user.mobile ?? null,
    totalPrice,
    totalDiscount,
    totalPaid,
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
}

const orderSlice = createSlice({
  name: 'order',
  initialState: loadOrders(),
  reducers: {
    placeOrder(state, action) {
      const { cart, auth, totalDiscount, pointsHoldReference } = action.payload
      const order = buildOrder(cart, auth, { totalDiscount, pointsHoldReference })
      state.current = order
      state.history.push(order)
      saveOrders({ current: state.current, history: state.history })
    },
    clearCurrentOrder(state) {
      state.current = null
      saveOrders({ current: null, history: state.history })
    },
  },
})

export const { placeOrder, clearCurrentOrder } = orderSlice.actions
export default orderSlice.reducer
