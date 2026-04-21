# Wi-Fi Background Scan Optimization Dashboard

A professional, modern full-stack web application for optimizing Wi-Fi background scan intervals using Machine Learning. Built with FastAPI backend and React TypeScript frontend.

## 🎯 Features

- **ML-Powered Predictions**: Real-time scan interval predictions based on network metrics
- **Interactive Dashboard**: Modern glassmorphism UI inspired by Apple/Vercel/Linear
- **Network Analytics**: Comprehensive charts showing network parameter relationships
- **Real-time Status**: Live network health assessment
- **Dark Theme**: Professional dark UI with gradient accents

## 🏗️ Architecture

```
Bg_Scan_Final/
├── backend/                    # FastAPI server
│   ├── main.py                # Main API application
│   ├── requirements.txt        # Python dependencies
│   ├── create_models.py        # ML model generation script
│   └── model.pkl              # LightGBM model (generated)
│
└── frontend/                   # React TypeScript app
    ├── src/
    │   ├── components/        # React components
    │   ├── App.tsx            # Main app component
    │   ├── main.tsx           # Entry point
    │   ├── api.ts             # API client
    │   └── index.css          # Tailwind styles
    ├── package.json           # Node dependencies
    ├── vite.config.ts         # Vite configuration
    └── tailwind.config.js     # Tailwind CSS config
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+
- pip
- npm or yarn

### Backend Setup

1. Create Python virtual environment:
```bash
cd backend
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Generate mock ML models:
```bash
python create_models.py
```
This creates:
- `model.pkl` - LightGBM classifier
- `scaler.pkl` - StandardScaler for feature normalization
- `label_encoder.pkl` - LabelEncoder for target values

4. Start the backend server:
```bash
python main.py
```

Server will run at: `http://127.0.0.1:8000`

Health check: `http://127.0.0.1:8000/health`

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

Application will open at: `http://localhost:5173`

## 📊 API Specification

### POST `/predict`

Predicts optimal scan interval based on network metrics.

**Request Body:**
```json
{
  "latency": 20,
  "jitter": 5,
  "packet_loss": 1,
  "rssi": -50,
  "scenario": 0,
  "band": 1,
  "clients": 5
}
```

**Parameters:**
- `latency` (float): Network latency in ms (1-200)
- `jitter` (float): Jitter in ms (0-50)
- `packet_loss` (float): Packet loss percentage (0-30)
- `rssi` (float): Signal strength in dBm (-100 to -20)
- `scenario` (int): 0=Static, 1=Edge
- `band` (int): 1=2.4GHz, 2=5GHz
- `clients` (int): Number of clients (accepted but not used in prediction)

**Response:**
```json
{
  "scan_interval": 1200,
  "qos_score": 85.5,
  "network_status": "Good"
}
```

**Status Thresholds:**
- Good: QoS < 30
- Moderate: QoS 30-60
- Poor: QoS > 60

## 🎨 UI Components

### InputPanel
- Interactive sliders for network parameters
- Dropdown selection for scenario and band
- Numeric input for client count
- Predict button with loading state

### OutputCard
- Large scan interval display
- QoS score with progress bar
- Network status indicator
- AI-generated recommendation

### Charts
- **Latency vs Scan Interval**: LineChart
- **Jitter vs Scan Interval**: LineChart
- **Packet Loss vs Scan Interval**: LineChart
- **QoS Breakdown**: BarChart
- **Feature Importance**: Horizontal BarChart

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **LightGBM** - Gradient boosting for classification
- **scikit-learn** - ML preprocessing
- **joblib** - Model serialization
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide Icons** - Icon library
- **Axios** - HTTP client

## 🎨 Design System

### Colors
- **Background**: Slate-950 (#03071e)
- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#a855f7)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)

### Effects
- **Glassmorphism**: backdrop-blur + semi-transparent backgrounds
- **Gradients**: Smooth color transitions
- **Animations**: Smooth transitions and pulse effects

## 📈 ML Model Details

### Features (in order)
1. QoS (computed from latency, jitter, packet_loss)
2. Latency
3. Jitter
4. Packet Loss
5. RSSI
6. Scenario
7. Band

### QoS Calculation
```
QoS = 0.4 × Latency + 0.3 × Jitter + 0.3 × Packet Loss
```

### Target Classes
Scan intervals: 500ms, 1000ms, 2000ms, 5000ms

## 🔧 Configuration

### Backend (.env or hardcoded)
```python
API_HOST = "127.0.0.1"
API_PORT = 8000
CORS_ALLOWED_ORIGINS = ["*"]
```

### Frontend
API endpoint is configured in `src/api.ts`:
```typescript
const API_BASE_URL = 'http://127.0.0.1:8000';
```

## 📝 Development

### Build for Production

**Backend:**
```bash
# Just use the same Python environment
# For production, use Gunicorn or similar:
pip install gunicorn
gunicorn main:app -w 4 -b 0.0.0.0:8000
```

**Frontend:**
```bash
npm run build
# Output in ./dist/
```

### Debugging

**Backend Logs:**
```bash
python main.py
# Check stdout for request logs
```

**Frontend:**
- Open DevTools (F12)
- Check console for API errors
- Network tab shows API requests

## 🤝 Contributing

To extend or customize:

1. **Add new ML features**: Update `main.py` feature processing
2. **Modify UI**: Edit components in `src/components/`
3. **Adjust styling**: Modify `tailwind.config.js` and `src/index.css`
4. **Add charts**: Use Recharts components in `Charts.tsx`

## 📄 License

Built as a demonstration project for ML-based optimization.

## 🆘 Troubleshooting

### Backend connection fails
- Ensure backend is running: `python main.py`
- Check firewall/antivirus blocking port 8000
- Verify no other process uses port 8000

### Models not found
- Run `python create_models.py` to generate models
- Check backend directory contains: `model.pkl`, `scaler.pkl`, `label_encoder.pkl`

### Frontend won't start
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Try `npm run dev` with `--host` flag

### CORS errors
- Backend has CORS enabled for all origins
- Check browser console for actual error message
- Verify correct API URL in `src/api.ts`

---

**Made with ❤️ for optimal Wi-Fi scanning**
