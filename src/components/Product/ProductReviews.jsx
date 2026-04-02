import reviews from '../../data/reviews'
import ProductReviewCard from './ProductReviewCard'

function ProductReviews({ productId }) {
  const productReviews = reviews
    .filter(r => r.productId === productId)
    .slice(-3)

  if (productReviews.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      {productReviews.map(review => (
        <ProductReviewCard key={review.id} review={review} />
      ))}
    </div>
  )
}

export default ProductReviews
