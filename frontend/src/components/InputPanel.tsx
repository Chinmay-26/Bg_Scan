import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface InputPanelProps {
  onPredict: (data: any) => void;
  isLoading?: boolean;
}

export default function InputPanel({ onPredict, isLoading = false }: InputPanelProps) {
  const [formData, setFormData] = useState({
    rssi: -50,
    latency: 20,
    jitter: 5,
    packet_loss: 1,
    clients: 5,
    scenario: 0,
    band: 1,
  });

  const handleSliderChange = (name: string, value: number) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'clients' || name === 'scenario' || name === 'band' ? parseInt(value) : value,
    }));
  };

  const handlePredict = () => {
    onPredict(formData);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold gradient-text mb-2">Network Configuration</h2>
        <p className="text-slate-400">Fine-tune parameters for optimal scan interval prediction</p>
      </div>

      {/* RSSI Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300">RSSI Signal Strength</label>
          <span className="text-lg font-bold gradient-text">{formData.rssi} dBm</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="-100"
            max="-20"
            value={formData.rssi}
            onChange={(e) => handleSliderChange('rssi', parseInt(e.target.value))}
            className="input-enhanced w-full h-3 bg-slate-700/50 rounded-lg appearance-none cursor-pointer slider-blue"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>Weak</span>
            <span>Strong</span>
          </div>
        </div>
      </div>

      {/* Latency Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300">Latency</label>
          <span className="text-lg font-bold gradient-text">{formData.latency} ms</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="1"
            max="2000"
            value={formData.latency}
            onChange={(e) => handleSliderChange('latency', parseInt(e.target.value))}
            className="input-enhanced w-full h-3 bg-slate-700/50 rounded-lg appearance-none cursor-pointer slider-blue"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>1ms</span>
            <span>2000ms</span>
          </div>
        </div>
      </div>

      {/* Jitter Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300">Jitter</label>
          <span className="text-lg font-bold gradient-text">{formData.jitter} ms</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="500"
            value={formData.jitter}
            onChange={(e) => handleSliderChange('jitter', parseInt(e.target.value))}
            className="input-enhanced w-full h-3 bg-slate-700/50 rounded-lg appearance-none cursor-pointer slider-purple"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>0ms</span>
            <span>500ms</span>
          </div>
        </div>
      </div>

      {/* Packet Loss Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300">Packet Loss</label>
          <span className="text-lg font-bold gradient-text">{formData.packet_loss}%</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="30"
            value={formData.packet_loss}
            onChange={(e) => handleSliderChange('packet_loss', parseInt(e.target.value))}
            className="input-enhanced w-full h-3 bg-slate-700/50 rounded-lg appearance-none cursor-pointer slider-red"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>0%</span>
            <span>30%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Clients */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-300 block">Number of Clients</label>
          <input
            type="number"
            name="clients"
            value={formData.clients}
            onChange={handleInputChange}
            min="1"
            max="100"
            className="input-enhanced w-full text-center font-semibold"
          />
        </div>

        {/* Scenario */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-300 block">Scenario</label>
          <select
            name="scenario"
            value={formData.scenario}
            onChange={handleInputChange}
            className="input-enhanced w-full font-semibold"
          >
            <option value={0}>Static</option>
            <option value={1}>Edge</option>
          </select>
        </div>
      </div>

      {/* Band Selection */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-slate-300 block">Frequency Band</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 1, label: '2.4 GHz', color: 'blue' },
            { value: 2, label: '5 GHz', color: 'purple' },
          ].map(option => (
            <button
              key={option.value}
              onClick={() => handleSliderChange('band', option.value)}
              className={`relative py-4 px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover-lift ${
                formData.band === option.value
                  ? `glass-card border-2 border-${option.color}-500/50 text-${option.color}-300 shadow-lg shadow-${option.color}-500/20`
                  : 'glass-sm border border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {option.label}
              {formData.band === option.value && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Predict Button */}
      <button
        onClick={handlePredict}
        disabled={isLoading}
        className="btn-primary w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {isLoading ? (
          <>
            <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full"></div>
            Analyzing Network...
          </>
        ) : (
          <>
            <span>Predict Scan Interval</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>
    </div>
  );
}
