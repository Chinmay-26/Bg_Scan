import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import InputPanel from './components/InputPanel';
import OutputCard from './components/OutputCard';
import Charts from './components/Charts';
import { predictScanInterval, healthCheck, PredictionResponse } from './api';
import './index.css';

function App() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isHealthy, setIsHealthy] = useState(false);
  const [currentInputs, setCurrentInputs] = useState({
    rssi: -50,
    latency: 20,
    jitter: 5,
    packet_loss: 1,
  });

  // Check backend health on mount
  useEffect(() => {
    const checkHealth = async () => {
      const healthy = await healthCheck();
      setIsHealthy(healthy);
      if (!healthy) {
        setError('Backend API is not reachable. Make sure the backend is running on http://127.0.0.1:8000');
      }
    };
    checkHealth();
  }, []);

  const handlePredict = async (data: any) => {
    if (!isHealthy) {
      setError('Backend API is not available. Cannot make predictions.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await predictScanInterval({
        latency: data.latency,
        jitter: data.jitter,
        packet_loss: data.packet_loss,
        rssi: data.rssi,
        scenario: data.scenario,
        band: data.band,
        clients: data.clients,
      });

      setResult(response);
      setCurrentInputs({
        latency: data.latency,
        jitter: data.jitter,
        packet_loss: data.packet_loss,
        rssi: data.rssi,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to get prediction from backend. Check that the backend API is running.'
      );
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-40 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navbar */}
      <Navbar onHealthStatus={setIsHealthy} />

      <div className="flex relative z-10">
        {/* Sidebar */}
        <Sidebar isOpen={true} />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold gradient-text mb-4 animate-shimmer">
                Wi-Fi Background Scan Optimizer
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Advanced ML-powered optimization for Wi-Fi scanning intervals using real-time network conditions
              </p>
            </div>

            {/* Top Section: Input and Output */}
            <div id="prediction-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Left: Input Panel */}
              <div className="lg:col-span-1">
                <div className="card-enhanced">
                  <InputPanel onPredict={handlePredict} isLoading={isLoading} />
                </div>
              </div>

              {/* Right: Output Card */}
              <div className="lg:col-span-2">
                <div className="card-enhanced">
                  <OutputCard result={result} isLoading={isLoading} error={error} />
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div id="analytics-section" className="card-enhanced">
              <div className="mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-2">Analytics & Insights</h2>
                <p className="text-slate-400">Real-time network performance analysis and optimization recommendations</p>
              </div>
              <Charts
                latency={currentInputs.latency}
                jitter={currentInputs.jitter}
                packet_loss={currentInputs.packet_loss}
                qos_score={result?.qos_score ?? 0}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
