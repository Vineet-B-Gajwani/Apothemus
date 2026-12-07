# Apothemus

A full-stack stock trading and market analytics platform featuring a public marketing & authentication portal, an interactive trading dashboard with real-time market streaming, and a Node.js/Express/MongoDB backend.

---

## Architecture Overview

Apothemus is organized as a three-part monorepo:

| Directory | Description | Default Port |
| --- | --- | --- |
| [`frontend/`](./frontend) | Public landing pages, product showcase, pricing, support, signup, and login portal (React + Bootstrap) | `3000` |
| [`dashboard/`](./dashboard) | Authenticated trading terminal with holdings, positions, orders, watchlist, charts, and live stock stream (React + MUI + Chart.js + Socket.IO) | `3001` |
| [`backend/`](./backend) | REST API, JWT authentication, MongoDB persistence, and real-time Finnhub WebSocket relay (Express + Mongoose + Socket.IO) | `3002` |

---

## Key Features

### Authentication & Onboarding
- **Multi-step Signup** (`frontend`): Captures user profile, credentials, and KYC details (`mobile`, `pan`, `dob`), hashes passwords with `bcryptjs`, and issues a 7-day JWT.
- **Cross-Origin Session Handoff**: Successful login/signup on `localhost:3000` redirects to the trading dashboard (`localhost:3001?token=...`), which verifies the token against `GET /api/auth/verify` and protects dashboard routes via `ProtectedRoute`.

### Trading Dashboard (`dashboard`)
- **Summary & Portfolio Overview**: Displays available equity margin, holdings summary, and P&L metrics.
- **Watchlist & Order Placement**: Interactive watchlist with Chart.js doughnut distribution chart and a draggable `BuyActionWindow` that submits buy orders to `POST /newOrder`.
- **Holdings & Positions**: Tabular portfolio views backed by MongoDB (`/allHoldings`, `/allPositions`) alongside a Chart.js vertical bar visualization (`VerticalGraph`).
- **Real-Time Stock Ticker (`LiveStocks`)**: Connects to the backend via `socket.io-client` to display live Finnhub trade updates (`AAPL`, `MSFT`, `NVDA`, `TSLA`, `AMZN`).

### Backend API & Live Data (`backend`)
- **Authentication (`/api/auth`)**:
  - `POST /api/auth/signup` — Register a new account and return JWT + user profile.
  - `POST /api/auth/login` — Authenticate via email or username and password.
  - `GET /api/auth/verify` — Verify Bearer JWT and return current user details.
- **Market Data (`/api/stocks`)**:
  - `GET /api/stocks/quote/:symbol` — Fetch latest stock quote from Finnhub REST API.
  - **Finnhub WebSocket Relay**: Streams live trades for `AAPL`, `MSFT`, `NVDA`, `TSLA`, and `AMZN` and broadcasts `stockUpdate` events over Socket.IO.
- **Portfolio & Orders**:
  - `GET /allHoldings` — Retrieve all holdings from MongoDB.
  - `GET /allPositions` — Retrieve all positions from MongoDB.
  - `POST /newOrder` — Persist a new order (`name`, `qty`, `price`, `mode`).
  - `GET /addHoldings` & `GET /addPositions` — Seed sample holdings and positions data into MongoDB.

---

## Tech Stack

- **Frontend (`frontend/`)**: React 19, React Router 7, Bootstrap 5, Axios
- **Dashboard (`dashboard/`)**: React 18, React Router 6, Material UI (`@mui/material`, `@mui/icons-material`), Chart.js (`react-chartjs-2`), Socket.IO Client, Axios
- **Backend (`backend/`)**: Node.js, Express 5, Mongoose 9 (MongoDB), JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, Socket.IO, `ws` (Finnhub WebSocket), Axios, `dotenv`

---

## Project Structure

```text
Apothemus/
├── backend/
│   ├── index.js                 # Express server, MongoDB connection, Socket.IO & portfolio routes
│   ├── middleware/
│   │   └── auth.js              # JWT Bearer token verification middleware
│   ├── model/                   # Mongoose models (User, Holdings, Orders, Positions)
│   ├── routes/
│   │   ├── auth.js              # Signup, login, and token verification routes
│   │   └── stock.js             # Finnhub quote proxy route
│   ├── schema/                  # Mongoose schemas
│   └── services/
│       └── finnhub.js           # Finnhub WebSocket client & Socket.IO broadcaster
├── dashboard/
│   ├── public/                  # Static assets
│   └── src/
│       ├── index.js             # Router & AuthProvider setup
│       ├── data/data.js         # Sample watchlist/positions data
│       └── components/          # Dashboard, WatchList, Holdings, Positions, Orders, LiveStocks, etc.
├── frontend/
│   ├── public/                  # Media assets, Font Awesome, manifest
│   └── src/
│       ├── index.js             # Public routes (Home, About, Products, Pricing, Support, Login, Signup)
│       └── landing page/        # Page sections & auth views
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`
- A [MongoDB](https://www.mongodb.com/) database URI
- A [Finnhub](https://finnhub.io/) API key (for live quotes and WebSocket trade streams)

### 1. Clone the Repository

```bash
git clone https://github.com/Vineet-B-Gajwani/Apothemus.git
cd Apothemus
```

### 2. Configure Environment Variables

Create the following `.env` files (excluded from version control via `.gitignore`):

**`backend/.env`**
```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
FINNHUB_API_KEY=your_finnhub_api_key
PORT=3002
```

**`frontend/.env`**
```env
PORT=3000
```

**`dashboard/.env`**
```env
PORT=3001
```

### 3. Install Dependencies & Run Locally

Open three separate terminals from the repository root:

**Terminal 1 — Backend (`http://localhost:3002`)**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:3000`)**
```bash
cd frontend
npm install
npm start
```

**Terminal 3 — Dashboard (`http://localhost:3001`)**
```bash
cd dashboard
npm install
npm start
```

### 4. Seed Sample Portfolio Data (Optional)

Once the backend is running and connected to MongoDB, you can populate sample holdings and positions by visiting or curling:
- `http://localhost:3002/addHoldings`
- `http://localhost:3002/addPositions`

---

## Author

**Vineet Brijesh Gajwani**
- GitHub: [@Vineet-B-Gajwani](https://github.com/Vineet-B-Gajwani)
