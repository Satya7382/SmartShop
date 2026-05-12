# SmartShop 🏪

A real-time shop status and inventory visibility platform for small local vendors and nearby customers.

## Features

### For Customers
- 📍 Find nearby shops within **5 km** radius using browser geolocation
- 🟢 Check **live open/closed status** of shops
- 🛍️ View products, prices, and stock availability
- 🏷️ See active offers and discounts
- ❤️ Save favorite shops
- 🔍 Search shops by name or category

### For Vendors
- 🏪 Manage shop profile and details
- ⚡ Toggle shop **open/closed** status instantly
- 📦 Add, edit, delete products
- 📊 Update stock availability
- 🏷️ Add offers and discounts

### For Admins
- 📊 Platform-wide statistics dashboard
- ✅ Approve or reject vendor accounts
- 🗑️ Delete inappropriate shops/products
- 👥 View all customers and vendors

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vanilla CSS, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB (with in-memory fallback) |
| Authentication | JWT (JSON Web Tokens) |
| Location | Browser Geolocation API |
| Distance | Haversine Formula |

## Project Structure

```
smartshop/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route handlers
│   ├── middleware/      # Auth & error middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── utils/           # Seed scripts
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React context providers
│   │   ├── pages/       # Page components
│   │   └── services/    # API service layer
│   └── index.html
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (optional - uses in-memory DB if unavailable)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd SmaartShopp

# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
```

### Running Locally

**Start the backend:**
```bash
cd backend
npm run dev
```

**Start the frontend (new terminal):**
```bash
cd frontend
npm run dev
```

- Backend runs on: http://localhost:5000
- Frontend runs on: http://localhost:3000

### Default Admin Account
- Email: `admin@smartshop.com`
- Password: `admin123`

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get profile |

### Shops
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/shops | Get all shops |
| GET | /api/shops/nearby?lat=&lng= | Get nearby shops |
| GET | /api/shops/:id | Get shop details |
| PUT | /api/shops/:id/status | Toggle status |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products/shop/:shopId | Get products |
| POST | /api/products | Add product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/stats | Platform stats |
| PUT | /api/admin/vendors/:id/approve | Approve vendor |

## Environment Variables

Create a `.env` file in the `backend/` directory:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smartshop
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

## Deployment

- **Frontend**: Deploy to Vercel or Netlify
- **Backend**: Deploy to Render or Railway
- **Database**: Use MongoDB Atlas

## License

ISC
