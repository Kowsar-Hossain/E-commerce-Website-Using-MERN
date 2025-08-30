# MERN eCommerce (Boilerplate)

A minimal, runnable MERN eCommerce app with:
- Products list, product details
- Cart (localStorage)
- Auth endpoints (register/login) in API
- Orders API (create + list my orders)
- Admin-only product CRUD endpoints

## Prereqs
- Node.js 18+
- MongoDB running locally (or Atlas). Default URI: `mongodb://127.0.0.1:27017/mern_ecommerce`

## Setup

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed   # creates admin user and sample products
npm run dev
```
Your API will be at `http://localhost:5000`

### 2) Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the printed localhost URL (typically `http://localhost:5173`).

### Admin Login
- Email: `admin@example.com`
- Password: `admin123` (change in `.env` before seeding)

> You can CRUD products at `/api/products` with Bearer token from admin login (use a REST client like Thunder Client or Postman).

## Notes
- Edit `frontend/vite.config.js` proxy or set `VITE_API_URL` env if you change backend port.
- This is a simple starter; add real checkout, auth UIs, and role-based UI as needed.