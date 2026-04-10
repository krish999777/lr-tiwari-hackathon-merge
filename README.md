# 🏥 AI-Powered Accessible & Preventive Healthcare Platform

An offline-first, AI-powered preventive healthcare platform with real-time chat, ML-based disease prediction, and hospital discovery.

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas URI)
- Python >= 3.10 (for ML service)

### 1. Clone & Install

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install

# ML Service
cd ml-service && pip install -r requirements.txt
```

### 2. Set Environment Variables

Fill in all `.env` files:
- `backend/.env`
- `frontend/.env`
- `ml-service/.env`

### 3. Run Dev Servers

```bash
# Backend (port 5000)
cd backend && npm run dev

# Frontend (port 5173)
cd frontend && npm run dev

# ML Service (port 8000)
cd ml-service && uvicorn main:app --reload
```

---

## 📁 Project Structure

```
├── backend/          Node.js + Express + Socket.io
├── frontend/         React + Vite + PWA
├── ml-service/       Python FastAPI ML predictor
└── .gitignore
```

---

## 🌐 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Zustand, React Router v6 |
| Styling | Vanilla CSS (design tokens, dark mode) |
| Offline | IndexedDB (idb), Service Workers (Workbox) |
| Backend | Node.js, Express, ES Modules |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Real-time | Socket.io |
| ML | Python FastAPI |
| Maps | Google Maps API |

---

## 📋 Development Phases

| Phase | Feature | Status |
|-------|---------|--------|
| 1 | Setup, Auth, UI Shells | ✅ |
| 2 | Health Data + ML Predictions | 🔜 |
| 3 | Hospital & Doctor Discovery | 🔜 |
| 4 | Real-Time Chat | 🔜 |
| 5 | Offline System + Sync | 🔜 |
