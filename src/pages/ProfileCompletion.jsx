import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../features/auth/authSlice';
import FeedbackModal from '../components/FeedbackModal';

const GENDER_OPTIONS = [
  { value: '', label: 'Select gender' },
  { value: 'M', label: 'Male' },
  { value: 'F', label: 'Female' },
];

// Gameball returns dates in various formats; normalize to YYYY-MM-DD for <input type="date">
function toDateInputValue(value) {
  if (!value) return '';
  const d = new Date(value);
  if (isNaN(d)) return '';
  return d.toISOString().slice(0, 10);
}

export default function ProfileCompletion() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state: locationState } = useLocation();
  const { user, status } = useSelector((state) => state.auth);
  const showSkip = locationState?.fromAuth === true;

  const [form, setForm] = useState({
    displayName: user?.nickname ?? '',
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    gender: user?.gender ?? '',
    mobile: user?.mobile ?? '',
    dateOfBirth: toDateInputValue(user?.dateOfBirth),
  });

  const [modal, setModal] = useState(null);
  const isLoading = status === 'loading';

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await dispatch(updateProfile(form)).unwrap();
      setModal({ type: 'success', message: 'Profile updated successfully!' });
    } catch (err) {
      const message = typeof err === 'string' ? err : (err?.message ?? 'Something went wrong.');
      setModal({ type: 'error', message });
    }
  }

  return (
    <>
      <FeedbackModal type={modal?.type} message={modal?.message} onClose={() => setModal(null)} />

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Complete your profile</h1>
          <p className="text-sm text-gray-500 mb-6">Help us personalise your experience</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <Field label="Nickname (Display Name)" name="displayName" value={form.displayName} onChange={handleChange} placeholder="e.g. threadmaster" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Jane" />
              <Field label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" />
            </div>

            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />

            <Field label="Mobile Number" name="mobile" type="tel" value={form.mobile} onChange={handleChange} placeholder="+1 555 000 0000" />

            <div className="flex flex-col gap-1">
              <label htmlFor="gender" className="text-sm font-medium text-gray-700">Gender</label>
              <select
                id="gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                {GENDER_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <Field label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-medium text-white hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving…' : 'Save profile'}
            </button>
          </form>

          {showSkip && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-3 w-full text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              Skip for now
            </button>
          )}
        </div>
      </div>
    </>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
      />
    </div>
  );
}


