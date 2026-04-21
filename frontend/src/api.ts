import axios from 'axios';

export interface PredictionRequest {
  latency: number;
  jitter: number;
  packet_loss: number;
  rssi: number;
  scenario: number;
  band: number;
  clients: number;
}

export interface PredictionResponse {
  scan_interval: number;
  qos_score: number;
  network_status: string;
}

const API_BASE_URL = 'http://127.0.0.1:8001';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function predictScanInterval(data: PredictionRequest): Promise<PredictionResponse> {
  const response = await apiClient.post<PredictionResponse>('/predict', data);
  return response.data;
}

export async function healthCheck(): Promise<boolean> {
  try {
    const response = await apiClient.get('/health');
    return response.status === 200;
  } catch {
    return false;
  }
}
