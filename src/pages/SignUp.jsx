import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../features/auth/authSlice';
import { isProfileComplete } from '../App';
import FeedbackModal from '../components/FeedbackModal';

export default function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: '', nickname: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [modal, setModal] = useState(null); // { type: 'success' | 'error', message }

  const isLoading = status === 'loading';

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  }

  function validate() {
    const errors = {};
    if (!form.email.trim()) errors.email = 'Email is required.';
    if (!form.nickname.trim()) errors.nickname = 'Nickname is required.';
    if (!form.password.trim()) errors.password = 'Password is required.';
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    try {
      const result = await dispatch(register(form)).unwrap();
      navigate(isProfileComplete(result.user) ? '/' : '/profile/complete', { state: { fromAuth: true } });
    } catch (err) {
      const message = typeof err === 'string' ? err : (err?.message ?? JSON.stringify(err) ?? 'Something went wrong. Please try again.');
      setModal({ type: 'error', message });
    }
  }

  function handleModalClose() {
    setModal(null);
  }

  return (
    <>
      <FeedbackModal type={modal?.type} message={modal?.message} onClose={handleModalClose} />

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Create an account</h1>
          <p className="text-sm text-gray-500 mb-6">Join UrbanThreads and start earning rewards</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`rounded-lg border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${fieldErrors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {fieldErrors.email && <p className="text-xs text-red-500">{fieldErrors.email}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="nickname" className="text-sm font-medium text-gray-700">
                Nickname
              </label>
              <input
                id="nickname"
                name="nickname"
                type="text"
                autoComplete="username"
                value={form.nickname}
                onChange={handleChange}
                placeholder="e.g. threadmaster"
                className={`rounded-lg border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${fieldErrors.nickname ? 'border-red-500' : 'border-gray-300'}`}
              />
              {fieldErrors.nickname && <p className="text-xs text-red-500">{fieldErrors.nickname}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`rounded-lg border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${fieldErrors.password ? 'border-red-500' : 'border-gray-300'}`}
              />
              {fieldErrors.password && <p className="text-xs text-red-500">{fieldErrors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-medium text-white hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-gray-900 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

