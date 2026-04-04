import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { submitOrder } from '../features/order/orderSlice'

const API_URL = import.meta.env.VITE_API_URL

export default function OrderSummary() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const order = useSelector((state) => state.order.current)
  const token = useSelector((state) => state.auth.token)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [cashbackPreview, setCashbackPreview] = useState(null)

  useEffect(() => {
    if (!order) return

    fetch(`${API_URL}/api/orders/cashback-preview`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        customerId: order.customerId,
        email: order.email,
        mobile: order.mobile,
        totalPaid: order.totalPaid,
        totalPrice: order.totalPrice,
        totalDiscount: order.totalDiscount,
        totalShipping: 0,
        lineItems: order.lineItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          title: item.name,
        })),
      }),
    })
      .then((res) => res.json())
      .then((data) => setCashbackPreview(data))
      .catch(() => {})
  }, [order?.orderId])

  if (!order) return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] gap-4">
      <p className="text-gray-500 text-sm font-medium">No order to display.</p>
      <Link to="/cart" className="px-5 py-2 border border-gray-800 rounded-lg text-sm hover:bg-gray-900 hover:text-white transition-colors">
        Back to Cart
      </Link>
    </main>
  )

  async function handlePlaceOrder() {
    setLoading(true)
    setError(null)
    try {
      await dispatch(submitOrder()).unwrap()
      navigate('/cart')
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Order Summary</h1>
      <p className="text-sm text-gray-400 mb-8">Order #{order.orderId}</p>

      {/* Line Items */}
      <div className="flex flex-col gap-3 mb-8">
        {order.lineItems.map((item) => (
          <div key={item.productId} className="flex items-center justify-between text-sm">
            <div className="flex flex-col">
              <span className="font-medium text-gray-800">{item.name}</span>
              <span className="text-gray-400">Qty {item.quantity} × ${item.price.toFixed(2)}</span>
            </div>
            <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t pt-5 flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>${order.totalPrice.toFixed(2)}</span>
        </div>

        {order.totalDiscount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Points discount</span>
            <span className="text-green-600">-${order.totalDiscount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-base font-semibold text-gray-900 border-t pt-3 mt-1">
          <span>Total</span>
          <span>${order.totalPaid.toFixed(2)}</span>
        </div>

        {cashbackPreview && (
          <div className="flex items-center justify-between text-sm mt-2 bg-gray-50 rounded-lg px-3 py-2">
            <span className="text-gray-600">Points you'll earn</span>
            <span className="font-semibold text-gray-900">
              {cashbackPreview.totalPoints ?? '—'} pts
            </span>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-500">{error}</p>
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-end mt-8">
        <button
          onClick={async () => {
            const holdRef = order.redemption?.pointsHoldReference
            if (holdRef) {
              await fetch(`${API_URL}/api/checkout/hold-points/${holdRef}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
              }).catch(() => {})
            }
            navigate('/cart')
          }}
          className="px-5 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back to Cart
        </button>
        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="px-5 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Placing Order…' : 'Place Order'}
        </button>
      </div>
    </main>
  )
}
