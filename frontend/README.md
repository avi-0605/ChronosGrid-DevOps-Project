# ChronosGrid — Frontend Dashboard

React.js dashboard for the **ChronosGrid Financial Operations** platform: real-time
monitoring of global settlement transactions, system health, risk alerts and
liquidity flows.

## Stack
- React 18 (hooks: `useState`, `useEffect`, `useCallback`)
- React Router v6
- Native `fetch()` against the backend API at `http://localhost:5000/api`
- Plain CSS (dark-blue financial theme) — no external UI libraries

## Run locally
```bash
cd frontend
npm install
npm start
```
The app starts at http://localhost:3000 and proxies API calls to
`http://localhost:5000`. If the backend is not running, the UI automatically
falls back to built-in mock data so the dashboard still renders.

## Configuration
Override the API base URL with an environment variable:
```bash
REACT_APP_API_URL=http://my-backend:5000/api npm start
```

## Structure
```
src/
├── App.js                  # Router + layout shell
├── index.js                # React entry point
├── App.css                 # Dark-blue financial theme
├── api/index.js            # All API calls (with mock fallbacks)
└── components/
    ├── Dashboard.js        # Main page, polls every 5s
    ├── Navbar.js           # Title + live clock
    ├── MetricCards.js      # 4 KPI cards
    ├── TransactionTable.js # Recent transactions
    ├── SystemHealth.js     # Service UP/DOWN/Degraded
    ├── RiskAlerts.js       # HIGH/MEDIUM alerts
    └── LiquidityFlow.js    # Market liquidity bars
```

## Expected API endpoints
| Method | Path                  | Returns |
|--------|-----------------------|---------|
| GET    | `/api/metrics`        | KPI metrics object |
| GET    | `/api/transactions`   | Array of transactions |
| GET    | `/api/system-health`  | Array of services |
| GET    | `/api/risk-alerts`    | Array of alerts |
| GET    | `/api/liquidity`      | Array of market liquidity |
