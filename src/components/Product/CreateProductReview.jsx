import { useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faPaperclip, faXmark } from '@fortawesome/free-solid-svg-icons'
import { writeReview } from '../../features/auth/authSlice'

function CreateProductReview({ productId, productName }) {
  const dispatch = useDispatch()
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [text, setText] = useState('')
  const [image, setImage] = useState(null)
  const fileInputRef = useRef(null)

  function handleImage(e) {
    const file = e.target.files[0]
    if (file) setImage(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!rating || !text.trim()) return
    dispatch(writeReview({
      productId,
      productName,
      rating,
      description: text.trim(),
      hasImage: image !== null,
    }))
    setRating(0)
    setHovered(0)
    setText('')
    setImage(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-4"
    >
      <h3 className="text-base font-semibold text-gray-900">Write a Review</h3>

      <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Your Rating</span>
        <div className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => {
            const value = i + 1
            return (
              <button
                key={i}
                type="button"
                aria-label={`Rate ${value} out of 5`}
                onClick={() => setRating(value)}
                onMouseEnter={() => setHovered(value)}
                onMouseLeave={() => setHovered(0)}
                className="text-xl transition-colors"
              >
                <FontAwesomeIcon
                  icon={faStar}
                  className={value <= (hovered || rating) ? 'text-yellow-400' : 'text-gray-200'}
                />
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="review-text" className="text-sm text-gray-600">
          Your Review
        </label>
        <textarea
          id="review-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your thoughts about this product..."
          rows={4}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-1 focus:ring-gray-400"
        />
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Attach Image <span className="text-gray-400">(optional)</span></span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 hover:border-gray-400 transition-colors"
          >
            <FontAwesomeIcon icon={faPaperclip} />
            {image ? image.name : 'Choose file'}
          </button>
          {image && (
            <button
              type="button"
              aria-label="Remove attachment"
              onClick={() => {
                setImage(null)
                if (fileInputRef.current) fileInputRef.current.value = ''
              }}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="hidden"
        />
      </div>

      <button
        type="submit"
        disabled={!rating || !text.trim()}
        className="self-start px-5 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Submit Review
      </button>
    </form>
  )
}

export default CreateProductReview
