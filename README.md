# TradeSphere — Full-Stack Trading Platform

A full-stack stock trading and portfolio management platform built with **React**, **Node.js**, **Express.js**, **Material UI**, and **Chart.js**. TradeSphere pairs a public-facing onboarding site with an interactive dark-mode trading dashboard featuring real-time order execution, dynamic holdings/P&L calculations, and stock price-trend analytics.

---

## Tech Stack

- **Frontend (Landing & Onboarding — Port `3000`):** React 18, React Router v6, custom dark-mode CSS
- **Dashboard (Trading Terminal — Port `3001`):** React 18, React Router v6, Material UI (`@mui/material`), Chart.js (`react-chartjs-2`), Axios
- **Backend API (Port `3002`):** Node.js, Express.js, CORS, Body-Parser (in-memory state for zero-config local demo)

---

## Project Structure

```text
Trade-Sphere/
├── trade_sphere_report.md          # Detailed technical report
└── Zerodha/
    ├── frontend/                   # Landing page SPA (Port 3000)
    │   └── src/landing_page/       # Home, Signup, About, Products, Pricing, Support
    ├── dashboard/                  # Trading dashboard SPA (Port 3001)
    │   └── src/components/         # Home, TopBar, WatchList, Buy/Sell/Analytics modals, Holdings, Orders
    └── backend/                    # Express.js REST API (Port 3002)
        ├── index.js                # API server & in-memory order/holdings engine
        ├── model/                  # HoldingsModel, OrdersModel, PositionsModel
        └── schemas/                # HoldingsSchema, OrdersSchema, PositionsSchema
```

---

## System Architecture

```mermaid
graph TB
    subgraph "Frontend App (Port 3000)"
        F[Landing Page SPA]
    end
    subgraph "Dashboard App (Port 3001)"
        D[Trading Dashboard SPA]
    end
    subgraph "Backend API (Port 3002)"
        B[Express.js Server]
        Mem[(In-Memory State)]
    end
    F -->|"Signup (?username=Name)"| D
    D -->|"GET /allHoldings"| B
    D -->|"GET /allOrders"| B
    D -->|"GET /allPositions"| B
    D -->|"POST /newOrder (BUY/SELL)"| B
    B -->|"Updates holdings & orders"| Mem
```

---

## Application Workflows

### 1. Cross-Origin Auth Handoff (`3000` → `3001`)
Because the Landing Page (`localhost:3000`) and Trading Dashboard (`localhost:3001`) run on separate origins with isolated `localStorage`, TradeSphere passes the user's name via URL query parameters and cleans the URL on mount:

```mermaid
flowchart LR
    A["User enters name on Signup (Port 3000)"] --> B["Redirects to localhost:3001/?username=Name"]
    B --> C["Home.js reads URLSearchParams on mount"]
    C --> D["Saves username to Port 3001 localStorage"]
    D --> E["Cleans URL & renders user avatar"]
```

### 2. Buy / Sell Order Execution Flow

```mermaid
sequenceDiagram
    participant User
    participant WatchList
    participant GeneralContext
    participant ActionWindow as Buy/Sell Modal
    participant Backend as Express API (:3002)

    User->>WatchList: Clicks Buy or Sell on a stock
    WatchList->>GeneralContext: openBuyWindow(uid) / openSellWindow(uid)
    GeneralContext->>ActionWindow: Opens modal over Dashboard
    User->>ActionWindow: Submits quantity and price
    ActionWindow->>Backend: POST /newOrder {name, qty, price, mode}
    Backend->>Backend: Appends order & recalculates weighted-avg holding price/qty
    Backend-->>ActionWindow: "Order saved!"
    ActionWindow->>GeneralContext: Closes modal
```

### 3. Dashboard Route Map

| Menu Item | Route | Component | Data Source |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/` | `Summary` | Derived dynamically from holdings |
| **Orders** | `/orders` | `Orders` | `GET /allOrders` |
| **Holdings** | `/holdings` | `Holdings` | `GET /allHoldings` |
| **Positions** | `/positions` | `Positions` | `GET /allPositions` |

---

## API Endpoints (`http://localhost:3002`)

| Endpoint | Method | Request Body | Description |
| :--- | :--- | :--- | :--- |
| `/allHoldings` | `GET` | — | Returns current portfolio holdings |
| `/allPositions` | `GET` | — | Returns active trading positions |
| `/allOrders` | `GET` | — | Returns historical buy/sell orders |
| `/newOrder` | `POST` | `{ name, qty, price, mode }` | Executes `BUY` / `SELL` order and updates holdings |

---

## How to Run Locally

Open **3 separate terminals** from the repository root (`Trade-Sphere/`):

### 1. Start the Backend API (Port `3002`)
```bash
cd Zerodha/backend
npm install
node index.js
```
> Runs on `http://localhost:3002` using in-memory mock data (no MongoDB setup required).

### 2. Start the Trading Dashboard (Port `3001`)
```bash
cd Zerodha/dashboard
npm install
# Windows PowerShell:
$env:PORT="3001"; npm start
# macOS / Linux:
# PORT=3001 npm start
```
> Opens at `http://localhost:3001`.

### 3. Start the Landing Page (Port `3000`)
```bash
cd Zerodha/frontend
npm install
# Windows PowerShell:
$env:PORT="3000"; npm start
# macOS / Linux:
# PORT=3000 npm start
```
> Opens at `http://localhost:3000`.
