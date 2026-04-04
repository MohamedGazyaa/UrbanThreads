import { useState } from 'react'
import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faMinus, faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { addToCart } from '../../features/Cart/cartSlice'
import ProductReviews from './ProductReviews'
import CreateProductReview from './CreateProductReview'
import FeedbackModal from '../FeedbackModal'

function ProductDetails({ product }) {
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [modal, setModal] = useState(null)

  const { id, image, title, description, category, price } = product

  return (
    <>
      <FeedbackModal type={modal?.type} message={modal?.message} onClose={() => setModal(null)} />
    <main
      className="relative flex flex-col items-center min-h-[calc(100vh-72px)] px-8 py-12"
      aria-label={`Product details for ${title}`}
    >
      <div className="w-full max-w-5xl">
        <Link
          to="/products"
          aria-label="Back to products list"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8"
        >
          ← Back to Products
        </Link>

        <article className="flex flex-col md:flex-row gap-14 w-full">
          <figure className="flex items-center justify-center md:w-1/2 shrink-0">
            <img
              src={image}
              alt={title}
              className="w-full max-w-sm h-96 object-contain"
            />
          </figure>

          <div className="flex flex-col gap-5 md:w-1/2 justify-center">
            <span
              className="text-xs text-gray-500 uppercase tracking-widest"
              aria-label={`Category: ${category}`}
            >
              {category}
            </span>
            <h1 className="text-3xl font-semibold text-gray-900">{title}</h1>
            <p className="text-gray-600 leading-relaxed text-base">{description}</p>
            <p
              className="text-3xl font-bold text-gray-900"
              aria-label={`Price: $${price.toFixed(2)}`}
            >
              ${price.toFixed(2)}
            </p>

            <div className="flex items-center gap-3 self-center">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 flex items-center justify-center border rounded transition-colors text-gray-700 hover:text-red-500 hover:border-red-500"
              >
                <FontAwesomeIcon icon={faMinus} className="text-xs" />
              </button>
              <span className="text-base font-medium w-6 text-center" aria-label={`Quantity: ${quantity}`}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 flex items-center justify-center border rounded transition-colors text-gray-700 hover:text-green-600 hover:border-green-600"
              >
                <FontAwesomeIcon icon={faPlus} className="text-xs" />
              </button>
            </div>

            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) dispatch(addToCart(product))
                setModal({ type: 'success', message: `${title} added to cart!` })
              }}
              aria-label={`Add ${quantity} ${title} to cart`}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors self-center"
            >
              <FontAwesomeIcon icon={faCartShopping} /> Add to Cart
            </button>
          </div>
        </article>

        <section className="mt-12 w-full flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-gray-900">Customer Reviews</h2>
          <ProductReviews productId={id} />
          <CreateProductReview productId={id} productName={title} />
        </section>
      </div>
    </main>
    </>
  )
}

export default ProductDetails
