"""
Script to generate mock ML model files for testing
Run this once to create model.pkl, scaler.pkl, and label_encoder.pkl

NOTE: If you already have .pkl files, just copy them to the backend folder
and this script is not needed.
"""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

# Check if models already exist
if all([
    (BASE_DIR / "model.pkl").exists(),
    (BASE_DIR / "scaler.pkl").exists(),
    (BASE_DIR / "label_encoder.pkl").exists()
]):
    print("✓ All model files already exist! Skipping generation.")
    print(f"  Found at: {BASE_DIR}")
    exit(0)

# If models don't exist, generate them
try:
    import numpy as np
    import joblib
    from sklearn.preprocessing import StandardScaler, LabelEncoder
    import lightgbm as lgb
except ImportError as e:
    print(f"✗ Error: {e}")
    print("  If you have pre-trained .pkl files, copy them to the backend folder:")
    print(f"  - Copy model.pkl to {BASE_DIR / 'model.pkl'}")
    print(f"  - Copy scaler.pkl to {BASE_DIR / 'scaler.pkl'}")
    print(f"  - Copy label_encoder.pkl to {BASE_DIR / 'label_encoder.pkl'}")
    exit(1)

# Generate mock training data
np.random.seed(42)
n_samples = 1000

# Features: [qos, latency, jitter, packet_loss, rssi, scenario, band]
X = np.array([
    np.random.uniform(0, 100, n_samples),      # qos
    np.random.uniform(5, 200, n_samples),      # latency
    np.random.uniform(0, 50, n_samples),       # jitter
    np.random.uniform(0, 30, n_samples),       # packet_loss
    np.random.uniform(-100, -30, n_samples),   # rssi
    np.random.choice([0, 1], n_samples),       # scenario
    np.random.choice([1, 2], n_samples),       # band
]).T

# Generate target (scan intervals: 500, 1000, 2000, 5000)
y = np.random.choice([500, 1000, 2000, 5000], n_samples)

# Fit and save scaler
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
joblib.dump(scaler, BASE_DIR / "scaler.pkl")
print("✓ Scaler saved")

# Fit and save label encoder
le = LabelEncoder()
y_encoded = le.fit_transform(y)
joblib.dump(le, BASE_DIR / "label_encoder.pkl")
print("✓ Label encoder saved")

# Train and save LightGBM model
train_data = lgb.Dataset(X_scaled, label=y_encoded)
params = {
    'objective': 'multiclass',
    'num_class': len(le.classes_),
    'metric': 'multi_logloss',
    'num_leaves': 31,
    'learning_rate': 0.05,
}

model = lgb.train(params, train_data, num_boost_round=100)
model.save_model(str(BASE_DIR / "model.pkl"))
print("✓ LightGBM model saved")

print("\nAll model files created successfully!")
print(f"Model location: {BASE_DIR}")
