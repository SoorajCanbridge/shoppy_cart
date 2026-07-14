# Shoppy — Shopping Cart Module

Full-stack shopping cart application with product listing, quantity management, cart operations, REST APIs, and MongoDB persistence.

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React, Vite, React Router, Axios, CSS Modules |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Utilities | dotenv, cors, express-validator |

## Prerequisites

- Node.js 18+ and npm
- MongoDB running locally (default URI: `mongodb://127.0.0.1:27017/shopping_cart`)

## Project Setup

```bash
# Clone / open the project, then install both apps
cd backend
npm install

cd ../frontend
npm install
```

## Database Setup

1. Ensure MongoDB is running on port `27017` (install [MongoDB Community](https://www.mongodb.com/try/download/community) if needed).
2. Copy environment variables:

```bash
cd backend
cp .env.example .env
```

3. Seed sample products (16 items):

```bash
npm run seed
```

### No local MongoDB?

You can run the API with an ephemeral in-memory database (for quick demos only):

```bash
cd backend
npm run dev:memory
```

This seeds the catalog automatically and listens on port 5000.

## Running the Backend

```bash
cd backend
npm run dev
# or: npm start
```

API listens on **http://localhost:5000**

Health check: `GET http://localhost:5000/api/health`

## Running the Frontend

```bash
cd frontend
npm run dev
```

App runs on **http://localhost:5173** (Vite proxies `/api` to the backend).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get product by id |
| GET | `/api/cart` | Get cart items + totals |
| POST | `/api/cart` | Add/update item (`{ productId, quantity }`) |
| PUT | `/api/cart/:id` | Update cart item quantity (`{ quantity }`) |
| DELETE | `/api/cart/:id` | Remove cart item |

### Response shape

```json
{
  "success": true,
  "message": "optional",
  "data": {}
}
```

Errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "quantity", "message": "…" }]
}
```

### Business rules

- Quantity must be an integer ≥ 1
- Quantity cannot exceed product stock (validated on the backend)
- `POST /api/cart` sets absolute quantity for a product (upserts unique product line)
- Cart totals (`subtotal`, `totalQuantity`, `itemCount`) are computed server-side

## Folder Structure

```
assessment/
├── README.md
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── scripts/seed.js
│   └── src/
│       ├── server.js
│       ├── config/db.js
│       ├── models/
│       ├── controllers/
│       ├── services/
│       ├── routes/
│       ├── validators/
│       ├── middleware/
│       └── utils/
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        ├── components/
        │   ├── Common/
        │   ├── Product/
        │   └── Cart/
        ├── context/
        ├── hooks/
        ├── pages/
        ├── styles/
        └── utils/
```

## Scripts

**Backend**

| Script | Command |
|--------|---------|
| Start | `npm start` |
| Dev (nodemon) | `npm run dev` |
| Seed DB | `npm run seed` |
| Dev with in-memory DB | `npm run dev:memory` |

**Frontend**

| Script | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
