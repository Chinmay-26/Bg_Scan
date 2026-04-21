import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

interface PredictionResult {
  scan_interval: number;
  qos_score: number;
  network_status: string;
}

interface OutputCardProps {
  result: PredictionResult | null;
  isLoading?: boolean;
  error?: string | null;
}

export default function OutputCard({ result, isLoading = false, error = null }: OutputCardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Good':
        return <CheckCircle2 size={24} className="text-green-400" />;
      case 'Moderate':
        return <AlertTriangle size={24} className="text-yellow-400" />;
      case 'Poor':
        return <AlertCircle size={24} className="text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Good':
        return 'text-green-400';
      case 'Moderate':
        return 'text-yellow-400';
      case 'Poor':
        return 'text-red-400';
      default:
        return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="glass-card rounded-2xl p-6 border border-red-500/30 bg-red-500/10 animate-glow">
          <div className="flex items-center gap-3">
            <AlertCircle size={20} className="text-red-400" />
            <p className="text-sm text-red-300 font-medium">{error}</p>
          </div>
        </div>
      )}

      <div className="glass-card rounded-3xl p-8 border border-white/20">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-slate-700/50 border-t-gradient-primary animate-spin"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"></div>
            </div>
            <div className="text-center">
              <p className="text-slate-300 text-lg font-semibold mb-2">Analyzing Network Parameters</p>
              <p className="text-slate-400 text-sm">Running ML prediction model...</p>
            </div>
          </div>
        ) : result ? (
          <div className="space-y-10">
            {/* Main Prediction */}
            <div className="text-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-2xl"></div>
              <div className="relative glass-sm rounded-2xl p-8 border border-white/20">
                <p className="text-slate-400 text-sm mb-4 uppercase tracking-wider font-semibold">Predicted Scan Interval</p>
                <div className="text-7xl font-black gradient-text mb-2 animate-float">
                  {result.scan_interval}
                </div>
                <p className="text-slate-400 text-lg font-medium">seconds</p>
                <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent rounded-full"></div>
              </div>
            </div>

            {/* Network Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* QoS Score */}
              <div className="glass-card rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">QoS Score</p>
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                </div>
                <div className="flex items-end gap-2 mb-4">
                  <span className="text-4xl font-black text-blue-400">{result.qos_score.toFixed(1)}</span>
                  <span className="text-sm text-slate-500 mb-2">/100</span>
                </div>
                <div className="w-full h-3 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-1000 ease-out rounded-full shadow-lg"
                    style={{ width: `${result.qos_score}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>Poor</span>
                  <span>Excellent</span>
                </div>
              </div>

              {/* Network Status */}
              <div className="glass-card rounded-2xl p-6 border border-white/20 hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Network Status</p>
                  <div className={`w-3 h-3 rounded-full animate-pulse ${
                    result.network_status === 'Good' ? 'bg-green-400' :
                    result.network_status === 'Moderate' ? 'bg-yellow-400' : 'bg-red-400'
                  }`}></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-slate-800/50">
                    {getStatusIcon(result.network_status)}
                  </div>
                  <div>
                    <span className={`text-2xl font-black ${getStatusColor(result.network_status)}`}>
                      {result.network_status}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      {result.network_status === 'Good' ? 'Optimal Performance' :
                       result.network_status === 'Moderate' ? 'Acceptable' : 'Needs Attention'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation */}
            <div className="glass-card rounded-2xl p-6 border border-blue-500/20 bg-gradient-to-r from-blue-500/5 to-purple-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  <span className="text-blue-400 text-sm">💡</span>
                </div>
                <p className="text-sm text-blue-400 font-bold uppercase tracking-wider">AI Recommendation</p>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {result.network_status === 'Good'
                  ? '🎯 Network performance is excellent. The predicted scan interval optimizes battery life while maintaining connectivity.'
                  : result.network_status === 'Moderate'
                  ? '⚖️ Network conditions are acceptable. Consider monitoring for latency spikes or packet loss increases.'
                  : '🚨 Network conditions require attention. The extended scan interval helps maintain stability under poor conditions.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl glass-sm border border-white/10 flex items-center justify-center">
                <span className="text-4xl">📊</span>
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-lg animate-pulse"></div>
            </div>
            <div>
              <p className="text-slate-300 text-xl font-semibold mb-2">Ready for Analysis</p>
              <p className="text-slate-400">Configure your network parameters and click predict to see ML-powered recommendations</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
