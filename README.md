# CodeAlpha E‑Commerce Store

A full‑stack **MERN** e‑commerce web application with modern UI, JWT authentication, and MongoDB Atlas integration.

---

## ✨ Features
- **User authentication** (register / login) with JWT stored in `localStorage`.
- **Protected API routes** – orders are linked to the authenticated user.
- **Product catalog** fetched from MongoDB; supports category filtering.
- **Shopping cart** managed via React Context, persisted across sessions.
- **Checkout flow** – creates orders, updates user `lastPurchase`.
- **Responsive, premium UI** – glassmorphism, smooth micro‑animations, dark‑mode ready.
- **Environment variables** stored in `.env` (backend) and `.env.example` for easy setup.

---

## 🛠️ Tech Stack
| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS (custom design), Lucide icons |
| Backend | Node.js, Express, Mongoose, JWT, bcrypt |
| Database | MongoDB Atlas |
| Dev Tools | Nodemon, dotenv, eslint |

---

## 📂 Project Structure
```
CodeAlpha_Ecommerce_Store/
├─ backend/                 # Express API
│   ├─ models/               # Mongoose schemas (User, Product, Order)
│   ├─ routes/               # Auth routes (register, login, me)
│   ├─ middleware/           # JWT protect middleware
│   ├─ config/db.js          # MongoDB connection
│   ├─ server.js             # Entry point (API routes)
│   └─ .env                  # Secrets (JWT_SECRET, DB_URI)
├─ frontend/                # React app (Vite)
│   ├─ src/
│   │   ├─ components/       # UI components (Navbar, ProductCard, ...)
│   │   ├─ context/          # AuthContext & CartContext
│   │   ├─ pages/            # Home, Products, Cart, Checkout, Login
│   │   ├─ config.js         # API_URL export
│   │   └─ main.jsx
│   ├─ public/               # Static assets (logo, images)
│   └─ vite.config.js
├─ .gitignore               # Node/Vite ignores
└─ README.md                # <-- **You are reading it**
```

---

## 🚀 Getting Started
### Prerequisites
- **Node.js** (v20 or later) and **npm**
- A **MongoDB Atlas** cluster (or local MongoDB instance)
- **Git** installed

### 1️⃣ Clone the repo
```bash
git clone https://github.com/varadm1286-collab/CodeAlpha_Ecommerce_Store.git
cd CodeAlpha_Ecommerce_Store
```

### 2️⃣ Backend Setup
```bash
cd backend
# Install dependencies
npm install

# Create .env (copy from .env.example if present)
# Example content:
# DB_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority
# JWT_SECRET=yourSuperSecretKey

# Run the server (development mode)
npm run dev
```
The API will be available at `http://localhost:5000`.

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install

# Start the dev server
npm run dev
```
Visit `http://localhost:5173` in your browser.

---

## 🔐 Authentication Flow
1. **Register** – `POST /api/auth/register` with `{ name, email, password }`. Returns a JWT and user object.
2. **Login** – `POST /api/auth/login` with `{ email, password }`. Returns JWT and user.
3. **Protected routes** – `Authorization: Bearer <token>` header required for:
   - `POST /api/orders` (creates an order linked to the user)
   - `GET /api/orders` (returns the user’s order history)
   - `GET /api/auth/me` (fetches current user profile)

The JWT is stored in `localStorage` via `AuthContext` and automatically attached to requests by the frontend.

---

## 📡 API Endpoints Overview
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|----------|
| POST   | `/api/auth/register` | Register a new user | No |
| POST   | `/api/auth/login` | Login and receive JWT | No |
| GET    | `/api/auth/me` | Get current user info | Yes |
| GET    | `/api/products` | List all products (optional `category` query) | No |
| GET    | `/api/products/:id` | Get product details by numeric ID | No |
| GET    | `/api/categories` | List unique categories | No |
| POST   | `/api/orders` | Create order (includes shipping, items, total) | Yes |
| GET    | `/api/orders` | List orders for logged‑in user | Yes |

---

## 🎨 UI / Design Notes
- **Premium dark‑mode‑compatible palette** with custom HSL colors.
- **Micro‑animations**: hover effects, button transitions, loading spinners.
- **Responsive layouts** using Tailwind’s utility classes.
- **Reusable components** (`Navbar`, `ProductCard`, `CartContext`, `AuthContext`).

---

## 🧪 Testing
> (Optional – not yet automated)
- Verify registration & login via Postman or the UI.
- Ensure protected routes reject requests without a valid JWT.
- Check that orders appear under the user’s profile after checkout.

---

## 📦 Deployment Tips
- **Backend**: Deploy to Render, Railway, or any Node host. Set environment variables (`DB_URI`, `JWT_SECRET`).
- **Frontend**: Build with `npm run build` and serve static files via Vercel, Netlify, or any static host.
- Remember to enable CORS for your frontend domain.

---

## 🤝 Contributing
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome‑feature`).
3. Commit your changes and push.
4. Open a Pull Request.

All contributions are welcome!

---

## 📜 License
MIT © 2026 Varad M.
