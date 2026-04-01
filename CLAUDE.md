# UrbanThreads

A React 19 + Vite 8 web application.

## Development

**Frontend** (runs on http://localhost:5173):
```bash
npm run dev
npm run build
npm run lint
```

**Backend** (runs on http://localhost:3001):
```bash
cd backend
npm run dev   # node --watch
npm start     # production
```

## Stack

- **React 19** with JSX
- **Vite 8** for bundling and HMR
- **React Router v7** for navigation
- **Redux Toolkit** + **react-redux** for state management
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin) for styling
- **ESLint** with react-hooks and react-refresh plugins

## Gameball Integration

The Secret Key **never** leaves the backend. All Gameball REST API calls go through `backend/`:
- `POST /api/customers` — create/update customer profile
- `GET  /api/customers/:id` — get customer
- `GET  /api/customers/:id/hash` — get secure hash for widget session token
- `POST /api/transactions/redeem` — redeem points
- `POST /api/transactions/cashback` — award cashback
- `POST /api/transactions/refund` — refund points
- `POST /api/payments` — track order payment
- `POST /api/payments/cashback` — calculate cashback preview

The frontend widget init (`GbSdk.init`) uses only the public `VITE_GAMEBALL_API_KEY`. For logged-in users it also fetches a session token hash from our backend first.

## Conventions

- Components go in `src/components/`
- Pages go in `src/pages/`
- Assets go in `src/assets/`
- Keep components small and focused
- Use functional components with hooks
