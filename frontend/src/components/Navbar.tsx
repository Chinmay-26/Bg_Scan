interface NavbarProps {
  onHealthStatus?: (isHealthy: boolean) => void;
}

export default function Navbar({ onHealthStatus }: NavbarProps) {
  return (
    <nav className="glass-glow border-b border-white/10 sticky top-0 z-50 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center hover-lift animate-float">
                <span className="text-xl font-bold text-blue-400">📡</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-lg animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-black gradient-text">Wi-Fi Scan Optimizer</h1>
              <p className="text-sm text-slate-400 font-medium">AI-Powered Network Intelligence</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="glass-sm rounded-xl px-4 py-2 border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-400 font-semibold">Backend Active</span>
              </div>
            </div>

            <div className="glass-sm rounded-xl px-4 py-2 border border-blue-500/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-blue-400 font-semibold">ML Model Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated bottom border */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
    </nav>
  );
}
