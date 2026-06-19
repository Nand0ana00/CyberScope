# CyberScope SOC Dashboard 🛡️

A professional, enterprise-grade **Security Operations Center (SOC) dashboard** with a futuristic cyberpunk dark theme. Visualizes real-time (simulated) global cyber attack data on a world map with advanced analytics.

![CyberScope Banner](https://img.shields.io/badge/CyberScope-SOC%20Dashboard-blue?style=for-the-badge&logo=shield&logoColor=white)

## ✨ Features

- **🌍 Global Threat Map** — Animated world map with live attack lines, heatmap country coloring, zoom & fullscreen controls
- **📡 Live Threat Feed** — Real-time attack stream (capped at 50 events) with severity color-coding
- **📊 Analytics Charts** — Bar chart (top attack vectors), donut chart (severity distribution), 12-minute time-series line chart
- **🔴 KPI Stats Cards** — 6 animated metric cards: Total Attacks, Critical Threats, Active Countries, Top Target, Primary Vector, Threat Level
- **🌐 Country Panel** — Click any country to see its risk score, severity breakdown, and top threat actor nations
- **🤖 AI Threat Analysis** — Click any attack for AI-generated diagnostic + 4 recommended mitigations
- **⏸ Pause / Resume** — Pause the live stream with buffered replay on resume
- **📥 Export CSV** — Download all ingested attack data as a `.csv` file
- **🖥️ Fullscreen Mode** — True browser fullscreen with icon toggle

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite |
| Styling | Tailwind CSS, Framer Motion |
| Charts | Recharts |
| Map | react-simple-maps |
| Backend | Node.js, Express |
| Streaming | Server-Sent Events (SSE) |

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/cyber-attack-visualizer.git
cd cyber-attack-visualizer

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### Running

```bash
# Terminal 1 — Start backend (port 3000)
cd backend
node server.js

# Terminal 2 — Start frontend (port 5173)
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

## 📁 Project Structure

```
cyber-attack-visualizer/
├── backend/
│   ├── server.js        # Express server with SSE attack stream
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx        # Top nav with controls
    │   │   ├── StatsCards.jsx    # 6 KPI metric cards
    │   │   ├── WorldMap.jsx      # Interactive globe map
    │   │   ├── AttackFeed.jsx    # Live threat feed sidebar
    │   │   ├── Charts.jsx        # Analytics charts row
    │   │   ├── CountryPanel.jsx  # Country detail drawer
    │   │   └── AIThreatPanel.jsx # AI analysis modal
    │   ├── pages/
    │   │   └── Dashboard.jsx     # Main layout
    │   ├── services/
    │   │   └── attackService.js  # SSE hook with pause/resume
    │   └── data/
    │       └── countries.js      # Country coordinate lookup
    └── package.json
```

## 📸 Screenshots

> Dashboard showing live global attack visualization with heatmap, threat feed, and analytics charts.

## 🔮 Future Enhancements

- Integration with real threat intel APIs (AbuseIPDB, AlienVault OTX)
- WebSocket support for lower latency
- Historical playback mode
- Alert threshold notifications
- Dark / light theme toggle

## 📄 License

MIT
