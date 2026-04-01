import { useEffect } from 'react';

export default function FeedbackModal({ type, message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold ${isSuccess ? 'bg-green-500' : 'bg-red-500'}`}
        >
          {isSuccess ? '✓' : '✕'}
        </div>
        <p className="text-center text-sm text-gray-700">{message}</p>
        <button
          onClick={onClose}
          className="w-full rounded-lg bg-gray-900 py-2 text-sm font-medium text-white hover:bg-gray-700 transition-colors"
        >
          {isSuccess ? 'Continue' : 'Try again'}
        </button>
      </div>
    </div>
  );
}
