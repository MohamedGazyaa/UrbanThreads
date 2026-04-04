import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const PROFILE_FIELDS = ['nickname', 'firstName', 'lastName', 'email', 'gender', 'mobile', 'dateOfBirth'];

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ProfileOverview() {
  const user = useSelector((state) => state.auth.user);
  const loyalty = useSelector((state) => state.auth.loyalty);

  if (!user) return null;

  const { currentTier, nextTier, tierProgress } = loyalty ?? {};
  const tierFill = (() => {
    if (!currentTier || !nextTier) return 100;
    const from = currentTier.target ?? 0;
    const to = nextTier.target ?? 0;
    if (to <= from) return 100;
    return Math.min(100, Math.max(0, ((tierProgress - from) / (to - from)) * 100));
  })();

  const filled = PROFILE_FIELDS.filter((f) => user[f]).length;
  const percentage = Math.round((filled / PROFILE_FIELDS.length) * 100);
  const offset = CIRCUMFERENCE * (1 - percentage / 100);
  const isComplete = percentage === 100;

  return (
    <div className="flex flex-col gap-6">

      <p className="text-2xl font-semibold text-gray-900">
        {user.lastName && user.firstName
          ? `${user.lastName}, ${user.firstName}`
          : user.nickname ?? user.email}
      </p>

      <div className="rounded-xl border border-gray-200 pt-5 px-5 pb-0 flex items-center gap-5">
        {/* Circle */}
        <div className="flex flex-col items-center shrink-0 gap-1">
          <div className="relative w-20 h-20">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="50" cy="50" r={RADIUS}
                fill="none"
                stroke="#111827"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={offset}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-base font-bold text-gray-900">{percentage}%</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">completed</p>
        </div>

        {/* Status */}
        {isComplete ? (
          <p className="text-lg font-semibold text-gray-900 flex items-center justify-center gap-2 flex-1">
            <FontAwesomeIcon icon={faCircleCheck} className="text-green-500 text-xl" />
            Profile data complete
          </p>
        ) : (
          <div className="flex flex-col flex-1">
            <p className="text-base text-gray-500 text-center flex-1 flex items-center justify-center">Your profile is <span className="font-bold text-gray-900">&nbsp;incomplete</span>.</p>
            <Link to="/profile/edit" className="text-sm font-medium text-gray-900 mt-10 hover:text-gray-600 transition-colors flex items-center gap-1 self-end">
              Complete your profile
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
          </div>
        )}
      </div>

      {/* Tier section */}
      {loyalty && currentTier && (
        <div className="rounded-xl border border-gray-200 pt-5 px-5 pb-0 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">{loyalty.availablePointsBalance ?? 0}</span>
            <span className="text-sm text-gray-500">pts available</span>
          </div>

          <h2 className="text-sm font-medium text-gray-500">Loyalty Tier</h2>

          <div className="flex items-center gap-3">
            {/* Current tier */}
            <div className="flex flex-col items-center shrink-0">
              <img src={currentTier.icon} alt={currentTier.name} className="w-10 h-10 object-contain" />
              <span className="text-xs text-gray-500 mt-1">{currentTier.name}</span>
            </div>

            {/* Progress bar */}
            <div className="flex-1 h-2 bg-gray-200 rounded-full relative">
              <div
                className="h-full bg-gray-900 rounded-full transition-all duration-500"
                style={{ width: `${tierFill}%` }}
              />
            </div>

            {/* Next tier */}
            {nextTier ? (
              <div className="flex flex-col items-center shrink-0">
                <img src={nextTier.icon} alt={nextTier.name} className="w-10 h-10 object-contain opacity-40" />
                <span className="text-xs text-gray-400 mt-1">{nextTier.name}</span>
              </div>
            ) : (
              <span className="text-xs text-gray-500 shrink-0">Max tier</span>
            )}
          </div>

          {nextTier && (
            <p className="text-xs text-gray-400 text-center -mt-2">
              <span className="font-semibold text-gray-700">{nextTier.target - tierProgress}</span> points to {nextTier.name}
            </p>
          )}

          <Link to="/profile/loyalty" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors flex items-center gap-1 self-end mt-2">
            View loyalty details
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </div>
      )}

      {/* Orders section */}
      <div className="rounded-xl border border-gray-200 pt-5 px-5 pb-0 flex flex-col gap-4">
        <h2 className="text-sm font-medium text-gray-500">Orders</h2>
        <Link to="/profile/orders" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors flex items-center gap-1 self-end mt-2">
          View orders
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </div>

    </div>
  );
}


