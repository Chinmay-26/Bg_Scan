import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ChartsProps {
  latency?: number;
  jitter?: number;
  packet_loss?: number;
  qos_score?: number;
}

export default function Charts({ latency = 20, jitter = 5, packet_loss = 1, qos_score = 85 }: ChartsProps) {
  // Generate synthetic data for charts
  const latencyData = Array.from({ length: 10 }, (_, i) => ({
    latency: i * 20 + 5,
    scan: 500 + (i * 30),
  }));

  const jitterData = Array.from({ length: 10 }, (_, i) => ({
    jitter: i * 5,
    scan: 600 + (i * 20),
  }));

  const packetLossData = Array.from({ length: 10 }, (_, i) => ({
    loss: i * 3,
    scan: 500 + (i * 25),
  }));

  const qosBreakdown = [
    { metric: 'Latency', weight: 40, value: 0.4 * latency },
    { metric: 'Jitter', weight: 30, value: 0.3 * jitter },
    { metric: 'Packet Loss', weight: 30, value: 0.3 * packet_loss },
  ];

  const featureImportance = [
    { feature: 'RSSI', importance: 25 },
    { feature: 'Latency', importance: 23 },
    { feature: 'QoS', importance: 22 },
    { feature: 'Packet Loss', importance: 18 },
    { feature: 'Jitter', importance: 12 },
  ];

  return (
    <div className="space-y-6">
      {/* Latency vs Scan Interval */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Latency vs Scan Interval</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={latencyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="latency" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="scan"
              stroke="#3b82f6"
              dot={false}
              strokeWidth={3}
              name="Scan Interval (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Jitter vs Scan Interval */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Jitter vs Scan Interval</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={jitterData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="jitter" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="scan"
              stroke="#a855f7"
              dot={false}
              strokeWidth={3}
              name="Scan Interval (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Packet Loss vs Scan Interval */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Packet Loss vs Scan Interval</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={packetLossData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="loss" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="scan"
              stroke="#ef4444"
              dot={false}
              strokeWidth={3}
              name="Scan Interval (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* QoS Breakdown */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">QoS Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={qosBreakdown}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="metric" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="value" fill="#3b82f6" name="Contribution" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Feature Importance */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Model - Feature Importance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={featureImportance} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis type="number" stroke="#94a3b8" />
            <YAxis dataKey="feature" type="category" stroke="#94a3b8" width={80} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="importance" fill="#a855f7" name="Importance (%)" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
