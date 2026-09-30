# Project Report

## Full Stack Trading Platform (TradeSphere)

### Summary

| Item | Detail |
| :--- | :--- |
| **Project Name** | TradeSphere (Formerly a Zerodha Clone) |
| **Architecture** | React Frontend + React Dashboard + Express.js Mock Backend |
| **Frontend Applications** | 2 separate React SPAs (Landing Page + Dashboard) |
| **Backend Service** | Node.js + Express.js REST API (In-Memory State) |
| **UI/UX Theme** | Premium Dark Mode with Glassmorphism and Neon Accents |
| **Data Visualization** | Chart.js + react-chartjs-2 |

---

## 1. System Architecture & Components

The project follows a **multi-app monorepo** structure with three distinct layers. We have opted for an **in-memory backend state** (instead of MongoDB) to allow for a zero-config, out-of-the-box functioning demo.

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
        Mem[(In-Memory Arrays)]
    end
    F -->|"Signup (Pass Username via URL)"| D
    D -->|"GET /allHoldings"| B
    D -->|"GET /allOrders"| B
    D -->|"GET /allPositions"| B
    D -->|"POST /newOrder (Buy/Sell)"| B
    B -->|"State Updates"| Mem
```

### 1.1 Frontend Landing Page (`/frontend` — Port 3000)
A public-facing React SPA that serves as the marketing and onboarding interface with 7 distinct pages. It features a custom premium dark mode aesthetic overriding standard Bootstrap.

### 1.2 Trading Dashboard (`/dashboard` — Port 3001)
A private React SPA for the trading interface. It features a persistent sidebar with a WatchList, dynamic data tables, a Buy/Sell modal system, and a new Analytics modal system.

### 1.3 Backend API (`/backend` — Port 3002)
A RESTful API built on Express.js that maintains an in-memory array of `holdings`, `orders`, and `positions`. It processes Buy and Sell orders in real-time, calculating new averages and adjusting quantities dynamically.

---

## 2. Technology Stack

### 2.1 Backend Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `express` | ^4.18.3 | HTTP server framework |
| `cors` | ^2.8.5 | Cross-origin resource sharing |
| `body-parser` | ^1.20.2 | JSON request body parsing |

### 2.2 Dashboard Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` | ^18.2.0 | UI framework |
| `react-router-dom` | ^6.22.2 | Client-side routing |
| `axios` | ^1.6.7 | HTTP client for API calls |
| `@mui/material` | ^5.15.11 | Material Design components & icons |
| `chart.js` | ^4.4.2 | Charting library |
| `react-chartjs-2` | ^5.2.0 | React wrapper for Chart.js |

---

## 3. Project Workflow & Page Transitions

### 3.1 Authentication & Cross-Origin State Flow

Since the Frontend and Dashboard run on completely separate ports (3000 vs 3001), their `localStorage` contexts are isolated.

```mermaid
flowchart LR
    A["User enters name\nSignup.js (Port 3000)"] --> B{"Appends to URL\n?username=Name"}
    B --> C["Redirects to\nDashboard (Port 3001)"]
    C --> D["Home.js reads URL param\nSaves to Port 3001 LocalStorage"]
    D --> E["URL is cleaned\nName displays in UI"]
```

### 3.2 Dashboard — Route Map & Navigation

The dashboard uses a **split-panel layout**: a persistent `WatchList` sidebar on the left and a `content` area on the right that swaps views based on the URL. All views are fully dynamic and pull from the backend.

| Menu Item | Route | Component Rendered | Data Source |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/` | `Summary` | Calculations derived from `holdings` |
| **Orders** | `/orders` | `Orders` | `GET /allOrders` → Backend API |
| **Holdings** | `/holdings` | `Holdings` | `GET /allHoldings` → Backend API |
| **Positions** | `/positions` | `Positions` | `GET /allPositions` → Backend API |

### 3.3 Data Flow — Buy / Sell Workflow

```mermaid
sequenceDiagram
    participant User
    participant WatchList
    participant GeneralContext
    participant ActionWindow (Buy/Sell)
    participant Backend API

    User->>WatchList: Clicks "Buy" or "Sell" on a stock
    WatchList->>GeneralContext: openBuyWindow() / openSellWindow()
    GeneralContext->>ActionWindow: Renders Modal over Dashboard
    User->>ActionWindow: Enters Qty and Price and Submits
    ActionWindow->>Backend API: POST /newOrder {mode:"BUY"/"SELL"}
    Backend API->>Backend API: Calculates new avg price & updates holding qty
    Backend API-->>ActionWindow: "Order saved!"
    ActionWindow->>GeneralContext: closeActionWindow()
    Note over User,Backend API: The user navigates to Holdings, triggering a fresh GET request for the updated portfolio.
```

---

## 4. Component Hierarchy (Dashboard)

```
index.js (BrowserRouter)
└── Home
    ├── TopBar
    │   └── Menu (Navigation Sidebar)
    │       └── Profile Avatar (Dynamically reads LocalStorage)
    └── Dashboard
        ├── GeneralContextProvider (state: Windows, selectedUID)
        │   ├── WatchList (Left sidebar)
        │   │   ├── WatchListItem × 9
        │   │   │   └── WatchListActions (Buy/Sell/Analytics Tooltips)
        │   │   └── DoughnutChart
        │   ├── BuyActionWindow (Modal)
        │   ├── SellActionWindow (Modal)
        │   └── AnalyticsWindow (Chart Modal)
        └── Content Area (Routes)
            ├── / → Summary (Dynamic P&L and Margins)
            ├── /orders → Orders (Table)
            └── /holdings → Holdings (Table + Bar Graph)
```

---

## 5. API Endpoints

| Endpoint | Method | Request Body | Response | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/allHoldings` | GET | — | JSON array of holdings | Fetch portfolio holdings |
| `/allPositions` | GET | — | JSON array of positions | Fetch active positions |
| `/allOrders` | GET | — | JSON array of orders | Fetch historical orders |
| `/newOrder` | POST | `{name, qty, price, mode}` | `"Order saved!"` | Executes Buy/Sell logic & updates holdings |

---

## 6. Major Changes & Implemented Fixes

| Feature Area | Description of Implemented Changes |
| :--- | :--- |
| **Rebranding** | Completely rebranded the application from "Zerodha" to "TradeSphere" (Kite -> TradeSphere Pro, Console -> TradeSphere Hub, etc.). |
| **Aesthetics (CSS)** | Removed flat Bootstrap styling and implemented a rich dark mode. Added glassmorphism layers, neon accents (blue/purple gradients, glowing red/green markers), and hover micro-animations. |
| **Dynamic Backend** | Replaced static static arrays with an in-memory Node.js backend. The backend dynamically handles BUY and SELL orders, adjusting average costs and quantities in real-time. |
| **Dynamic Frontend** | Summary page now accurately calculates total investments, current values, and total profit margins dynamically based on fetched holdings rather than static numbers. |
| **Cross-App Auth** | Fixed the issue where Usernames entered on the Port 3000 signup page were lost when redirecting to Port 3001. State is now elegantly passed via URL query parameters and cleanly intercepted. |
| **Analytics Modal** | Wired the "Analytics" button on the WatchList to trigger a new glassmorphic modal containing a `Chart.js` line graph of the stock's daily price trends. |
| **Routing Stability** | Replaced all `<a>` tags with `react-router-dom` `<Link>` components to prevent full page reloads that were destroying React state. |

---

## 7. Function-Level Implementation Details

This section elaborates on how specific React and Node.js functions implement the core functionalities of the platform.

### 7.1 Cross-Origin LocalStorage Passing
**Problem**: The Landing Page (Port 3000) and Dashboard (Port 3001) are distinct origins.
**Implementation**:
- `Signup.js` intercepts the form submission using `handleSignup(e)` and appends the `fullName` to the redirect URL: `window.location.href = http://localhost:3001/?username=${encodeURIComponent(fullName)};`
- `Home.js` uses a `useEffect` hook with React Router's `useLocation` to parse the query string on mount: `const username = new URLSearchParams(location.search).get("username");`
- If found, it saves it (`localStorage.setItem("username", username)`) and cleanly strips the URL using `navigate(location.pathname, { replace: true })`.

### 7.2 Buy/Sell Orders and Context Management
**Problem**: The Watchlist sidebar needs to open a modal overlaying the entire Dashboard.
**Implementation**:
- `GeneralContext.js` uses `useState` to manage `isBuyWindowOpen` and `isSellWindowOpen`.
- `WatchListActions` triggers `generalContext.openBuyWindow(uid)`.
- Inside the modal, `BuyActionWindow.js` captures the `qty` and `price`, then executes `axios.post("http://localhost:3002/newOrder", { name: uid, qty, price, mode: "BUY" })`.

### 7.3 Backend Order Processing & Dynamic Holdings
**Problem**: Orders must update the user's holdings dynamically.
**Implementation**:
- `index.js` (Backend) exposes a POST route `/newOrder`.
- When an order arrives, it pushes it to the `orders` array.
- It then iterates over the `holdings` array. If the stock exists, it recalculates the weighted average price and updates the `qty`. If `qty` reaches 0 (via a SELL order), it removes the stock from the array entirely.

### 7.4 Real-Time Analytics Modal
**Problem**: Users need a visual price trend for specific stocks.
**Implementation**:
- `AnalyticsWindow.js` uses `react-chartjs-2` to render a `Line` chart.
- The modal reads the `uid` from Context, generates historical mock data for that specific ticker, and applies neon `borderColor` styling to match the dark mode aesthetic.
