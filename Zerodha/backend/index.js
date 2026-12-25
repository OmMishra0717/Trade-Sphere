require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const PORT = process.env.PORT || 3002;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ── Mock Data (in-memory, no MongoDB required) ──────────────────────────────

const holdings = [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "KPITTECH",
    qty: 5,
    avg: 250.3,
    price: 266.45,
    net: "+6.45%",
    day: "+3.54%",
  },
  {
    name: "M&M",
    qty: 2,
    avg: 809.9,
    price: 779.8,
    net: "-3.72%",
    day: "-0.01%",
    isLoss: true,
  },
  {
    name: "RELIANCE",
    qty: 1,
    avg: 2193.7,
    price: 2112.4,
    net: "-3.71%",
    day: "+1.44%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 324.35,
    price: 430.2,
    net: "+32.63%",
    day: "-0.34%",
    isLoss: true,
  },
  {
    name: "SGBMAY29",
    qty: 2,
    avg: 4727.0,
    price: 4719.0,
    net: "-0.17%",
    day: "+0.15%",
  },
  {
    name: "TATAPOWER",
    qty: 5,
    avg: 104.2,
    price: 124.15,
    net: "+19.15%",
    day: "-0.24%",
    isLoss: true,
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3041.7,
    price: 3194.8,
    net: "+5.03%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    name: "WIPRO",
    qty: 4,
    avg: 489.3,
    price: 577.75,
    net: "+18.08%",
    day: "+0.32%",
  },
];

const positions = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];

const orders = [];

// ── API Routes ───────────────────────────────────────────────────────────────

app.get("/allHoldings", (req, res) => {
  res.json(holdings);
});

app.get("/allPositions", (req, res) => {
  res.json(positions);
});

app.post("/newOrder", (req, res) => {
  const newOrder = {
    name: req.body.name,
    qty: Number(req.body.qty),
    price: Number(req.body.price),
    mode: req.body.mode,
  };
  orders.push(newOrder);

  // Update holdings
  const existingHoldingIndex = holdings.findIndex(
    (h) => h.name === newOrder.name
  );

  if (newOrder.mode === "BUY") {
    if (existingHoldingIndex > -1) {
      // Update existing holding
      const holding = holdings[existingHoldingIndex];
      const totalCost = holding.avg * holding.qty + newOrder.price * newOrder.qty;
      const newQty = holding.qty + newOrder.qty;
      holding.avg = totalCost / newQty;
      holding.qty = newQty;
    } else {
      // Add new holding
      holdings.push({
        name: newOrder.name,
        qty: newOrder.qty,
        avg: newOrder.price,
        price: newOrder.price,
        net: "+0.00%",
        day: "+0.00%",
      });
    }
  } else if (newOrder.mode === "SELL") {
    if (existingHoldingIndex > -1) {
      const holding = holdings[existingHoldingIndex];
      holding.qty -= newOrder.qty;
      if (holding.qty <= 0) {
        // Remove holding if qty is 0 or less
        holdings.splice(existingHoldingIndex, 1);
      }
    }
  }

  console.log("Order saved & Holdings updated:", newOrder);
  res.send("Order saved and Holdings updated!");
});

app.get("/allOrders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log("Using in-memory mock data (no MongoDB required)");
});
