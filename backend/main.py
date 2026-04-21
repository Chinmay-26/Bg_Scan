import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import joblib
from pathlib import Path

# Initialize FastAPI app
app = FastAPI(title="Wi-Fi Scan Prediction API", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get the base directory
BASE_DIR = Path(__file__).resolve().parent

# Load ML models
try:
    model = joblib.load(BASE_DIR / "model.pkl")
    scaler = joblib.load(BASE_DIR / "scaler.pkl")
    label_encoder = joblib.load(BASE_DIR / "label_encoder.pkl")
except FileNotFoundError as e:
    raise RuntimeError(f"Model files not found: {e}")


# Request schema
class PredictionRequest(BaseModel):
    latency: float
    jitter: float
    packet_loss: float
    rssi: float
    scenario: int
    band: int
    clients: int


# Response schema  
class PredictionResponse(BaseModel):
    scan_interval: float
    qos_score: float
    network_status: str


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "Wi-Fi Scan Prediction API"}


@app.post("/predict")
def predict(request: PredictionRequest) -> PredictionResponse:
    """
    Predict scan interval based on network metrics
    
    Input:
    - latency: Network latency in ms
    - jitter: Jitter in ms
    - packet_loss: Packet loss percentage (0-100)
    - rssi: Signal strength in dBm
    - scenario: Scenario ID
    - band: Band ID (1 for 2.4GHz, 2 for 5GHz)
    - clients: Number of clients (ignored in prediction)
    
    Output:
    - scan_interval: Predicted scan interval
    - qos_score: QoS score (0-100)
    - network_status: Good/Moderate/Poor
    """
    try:
        # Compute QoS score (normalized values)
        # First normalize the 4 features that the scaler was trained on
        temp_features = np.array([[
            request.latency,
            request.jitter,
            request.packet_loss,
            request.rssi
        ]])
        normalized_features = scaler.transform(temp_features)
        
        # Extract normalized values
        latency_norm = normalized_features[0][0]
        jitter_norm = normalized_features[0][1]
        packet_loss_norm = normalized_features[0][2]
        rssi_norm = normalized_features[0][3]
        
        # Compute QoS score from normalized values
        qos_score = 0.4 * latency_norm + 0.3 * jitter_norm + 0.3 * packet_loss_norm
        
        # Create feature array matching the model's expected features
        # Order: [qos_score, latency, jitter, packet_loss, RSSI, Scenario, band]
        features = np.array([[
            qos_score,           # computed QoS score
            latency_norm,        # normalized latency
            jitter_norm,         # normalized jitter
            packet_loss_norm,    # normalized packet_loss
            rssi_norm,           # normalized RSSI
            request.scenario,    # raw scenario (0 or 1)
            request.band         # raw band (1 or 2)
        ]])
        
        # Make prediction (no additional scaling needed)
        prediction = model.predict(features)
        
        # Decode the prediction
        scan_interval = float(label_encoder.inverse_transform([int(prediction[0])])[0])
        
        # Compute raw QoS for status (from original values)
        raw_qos = 0.4 * request.latency + 0.3 * request.jitter + 0.3 * request.packet_loss
        
        # Determine network status based on raw QoS
        if raw_qos < 30:
            network_status = "Good"
        elif raw_qos < 60:
            network_status = "Moderate"
        else:
            network_status = "Poor"
        
        return PredictionResponse(
            scan_interval=scan_interval,
            qos_score=min(100, max(0, 100 - raw_qos)),  # Invert so higher QoS = better
            network_status=network_status
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)
