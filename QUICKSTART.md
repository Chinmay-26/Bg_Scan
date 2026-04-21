# Quick Start Guide

Get the Wi-Fi Scan Optimization Dashboard running in 5 minutes!

## 1️⃣ Windows Users

### Option A: Automated Setup
```bash
setup.bat
```
This runs the entire setup automatically.

### Option B: Manual Setup

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python create_models.py
python main.py
```

**Frontend (in another terminal):**
```bash
cd frontend
npm install
npm run dev
```

## 2️⃣ macOS / Linux Users

### Option A: Automated Setup
```bash
chmod +x setup.sh
./setup.sh
```

### Option B: Manual Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python create_models.py
python main.py
```

**Frontend (in another terminal):**
```bash
cd frontend
npm install
npm run dev
```

## 3️⃣ Verify Everything Works

### Backend Health Check
```bash
curl http://127.0.0.1:8000/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "Wi-Fi Scan Prediction API"
}
```

### Test Prediction
```bash
curl -X POST http://127.0.0.1:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "latency": 20,
    "jitter": 5,
    "packet_loss": 1,
    "rssi": -50,
    "scenario": 0,
    "band": 1,
    "clients": 5
  }'
```

Expected response:
```json
{
  "scan_interval": 1200.5,
  "qos_score": 85.5,
  "network_status": "Good"
}
```

### Frontend Access
Open your browser:
- **Frontend**: http://localhost:5173
- **Backend Docs**: http://127.0.0.1:8000/docs
- **Backend ReDoc**: http://127.0.0.1:8000/redoc

## 🎯 What You Should See

### Dashboard Features
✅ Interactive network parameter sliders
✅ Real-time scan interval prediction
✅ QoS score calculation
✅ Network status indicator
✅ 5 analytical charts
✅ Professional glassmorphism UI

### Network Parameters
- **RSSI**: -100 dBm (weak) to -20 dBm (strong)
- **Latency**: 1 ms to 200 ms
- **Jitter**: 0 ms to 50 ms
- **Packet Loss**: 0% to 30%
- **Scenario**: Static or Edge
- **Band**: 2.4 GHz or 5 GHz
- **Clients**: 1 to 100

## 🆘 Troubleshooting

### "Backend not reachable"
- Make sure `python main.py` is running
- Check port 8000 is not blocked by firewall
- Try accessing http://127.0.0.1:8000/health directly

### "Module not found" errors
- Delete `node_modules` folder
- Delete `.venv` or `venv` folder
- Re-run setup script
- Make sure Python and Node.js are in PATH

### Port already in use
- Backend: Change port in [backend/main.py](backend/main.py#L70) (port=8000)
- Frontend: Change port in [frontend/vite.config.ts](frontend/vite.config.ts#L7) (port: 5173)

### Model files not found
- Run `python create_models.py` in backend folder
- Check for `model.pkl`, `scaler.pkl`, `label_encoder.pkl`

## 📚 Next Steps

Read detailed guides:
- **Backend**: [BACKEND.md](BACKEND.md)
- **Frontend**: [FRONTEND.md](FRONTEND.md)
- **Main**: [README.md](README.md)

## 🎓 Understanding the System

### How It Works
1. **User Input** → Sliders & dropdowns in frontend
2. **API Call** → Sends parameters to backend
3. **ML Processing** → Features normalized, QoS calculated
4. **Prediction** → LightGBM model predicts scan interval
5. **Response** → Result + status displayed with charts

### Architecture
```
Frontend (React + Vite)
      ↓ (HTTP POST /predict)
    API
      ↓
Backend (FastAPI)
      ↓
  ML Model (LightGBM)
      ↓
    Response (scan_interval, qos_score, status)
      ↓
Frontend (Display & Charts)
```

## 🚀 Production Deployment

See [README.md](README.md#-development) for production build and deployment instructions.

---

**Enjoy your Wi-Fi Scan Optimization Dashboard! 📡**
