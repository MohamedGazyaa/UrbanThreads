import { useState, useRef, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'

function RedeemPoints({ onRedeem }) {
  const loyalty = useSelector((state) => state.auth.loyalty)
  const availablePoints = loyalty?.availablePointsBalance ?? 0

  const [enabled, setEnabled] = useState(false)
  const [points, setPoints] = useState('')
  const [error, setError] = useState('')
  const [tooltipVisible, setTooltipVisible] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (enabled) inputRef.current?.focus()
    else {
      setPoints('')
      setError('')
      onRedeem?.(0)
    }
  }, [enabled])

  function handleChange(e) {
    const val = e.target.value
    setPoints(val)

    const num = Number(val)
    if (val === '' || isNaN(num)) {
      setError('Please enter a valid number.')
      onRedeem?.(0)
    } else if (num < 0) {
      setError('Points cannot be negative.')
      onRedeem?.(0)
    } else if (num > availablePoints) {
      setError(`Cannot exceed your balance of ${availablePoints} pts.`)
      onRedeem?.(0)
    } else {
      setError('')
      onRedeem?.(num)
    }
  }

  return (
    <div className="border rounded-lg p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-800">Redeem Points</span>

          {/* Tooltip */}
          <div className="relative flex items-center">
            <button
              type="button"
              aria-label="About redeeming points"
              onMouseEnter={() => setTooltipVisible(true)}
              onMouseLeave={() => setTooltipVisible(false)}
              onFocus={() => setTooltipVisible(true)}
              onBlur={() => setTooltipVisible(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <FontAwesomeIcon icon={faCircleInfo} className="text-sm" />
            </button>
            {tooltipVisible && (
              <div
                role="tooltip"
                className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-56 rounded-lg bg-gray-800 text-white text-xs px-3 py-2 shadow-lg"
              >
                Use your Gameball points to get a discount. Each point has a monetary value applied at checkout.
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800" />
              </div>
            )}
          </div>

          <span className="text-xs text-gray-400">({availablePoints} pts available)</span>
        </div>

        {/* Toggle */}
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled((v) => !v)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
            enabled ? 'bg-gray-900' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
              enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {enabled && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="number"
              min={0}
              max={availablePoints}
              value={points}
              onChange={handleChange}
              placeholder={`0 – ${availablePoints}`}
              aria-label="Points to redeem"
              className="w-full border rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-sm text-gray-500 shrink-0">pts</span>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
      )}
    </div>
  )
}

export default RedeemPoints
