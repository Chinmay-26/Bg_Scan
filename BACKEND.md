# Backend Development Guide

## Project Structure

```
backend/
├── main.py                 # FastAPI application
├── requirements.txt        # Python dependencies
├── create_models.py        # Model generation script
├── model.pkl              # (Generated) LightGBM model
├── scaler.pkl             # (Generated) Feature scaler
└── label_encoder.pkl      # (Generated) Target encoder
```

## API Endpoints

### 1. Health Check
```http
GET /health
```
Response:
```json
{
  "status": "ok",
  "service": "Wi-Fi Scan Prediction API"
}
```

### 2. Prediction
```http
POST /predict
Content-Type: application/json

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

Response:
```json
{
  "scan_interval": 1200.5,
  "qos_score": 85.5,
  "network_status": "Good"
}
```

## Setting Up Development Environment

### 1. Virtual Environment
```bash
# Create
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Generate ML Models
```bash
python create_models.py
```
Creates:
- `model.pkl` - LightGBM classification model
- `scaler.pkl` - Feature standardization
- `label_encoder.pkl` - Target variable encoding

### 4. Run Server
```bash
python main.py
```
Server starts at `http://127.0.0.1:8000`

## ML Model Details

### Training Data
- Generated synthetic data simulating various network conditions
- 1000 samples with realistic parameter ranges

### Features
1. **QoS** - Computed metric (40% latency + 30% jitter + 30% packet loss)
2. **Latency** - Network delay in ms
3. **Jitter** - Latency variance in ms
4. **Packet Loss** - Percentage of lost packets
5. **RSSI** - Signal strength in dBm
6. **Scenario** - 0=Static, 1=Edge mobility
7. **Band** - 1=2.4GHz, 2=5GHz

### Target Classes
- 500ms - Very fast scanning
- 1000ms - Fast scanning
- 2000ms - Standard scanning
- 5000ms - Conservative scanning

### Model Algorithm
- **LightGBM** (Light Gradient Boosting Machine)
- **Task**: Multi-class classification
- **Metric**: Multi-logloss
- **Trees**: 100 boosting rounds

## Request/Response Processing

### Input Processing
1. Accept JSON request with network metrics
2. Compute QoS: `0.4*latency + 0.3*jitter + 0.3*packet_loss`
3. Create feature array in exact order
4. Normalize features using StandardScaler
5. Make prediction using LightGBM model
6. Decode prediction using LabelEncoder

### Output Processing
1. Convert prediction to actual scan interval value
2. Compute QoS score (0-100 scale)
3. Determine network status based on QoS:
   - Good: QoS < 30
   - Moderate: QoS 30-60
   - Poor: QoS > 60
4. Return JSON response

## CORS Configuration

The API allows requests from all origins:
```python
CORSMiddleware(
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Change `allow_origins` to restrict to specific domains in production.

## Extending the API

### Adding New Endpoints
```python
@app.get("/new-endpoint")
def new_endpoint():
    return {"message": "success"}

@app.post("/process")
def process_data(request: SomeModel):
    # Process data
    return response
```

### Adding New Models
1. Train new model with scikit-learn/LightGBM
2. Save with joblib: `joblib.dump(model, 'model.pkl')`
3. Load in main.py: `model = joblib.load('model.pkl')`

### Error Handling
```python
try:
    # Process
except Exception as e:
    raise HTTPException(
        status_code=500,
        detail=f"Error: {str(e)}"
    )
```

## Testing

### Manual Testing with curl
```bash
# Health check
curl http://127.0.0.1:8000/health

# Prediction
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

### Documentation
FastAPI auto-generates interactive API docs:
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Performance Considerations

- Models are loaded once at startup
- Predictions are fast (< 10ms typically)
- Supports concurrent requests via Uvicorn workers
- For production, use Gunicorn: `gunicorn main:app -w 4`

## Security Notes

- Currently has CORS for all origins (change for production)
- No authentication implemented (add if needed)
- Input validation through Pydantic models
- Error messages are descriptive (consider hiding in production)

---

Questions? Check the main README.md for more information.
