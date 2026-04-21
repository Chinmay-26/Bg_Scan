import { Sliders, BarChart3 } from 'lucide-react';

interface SidebarProps {
  onToggle?: () => void;
  isOpen?: boolean;
}

export default function Sidebar({ onToggle, isOpen = true }: SidebarProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { 
      icon: <Sliders size={20} />, 
      label: 'Prediction', 
      active: true,
      onClick: () => scrollToSection('prediction-section')
    },
    { 
      icon: <BarChart3 size={20} />, 
      label: 'Analytics', 
      active: false,
      onClick: () => scrollToSection('analytics-section')
    },
  ];

  return (
    <aside className={`glass-glow border-r border-white/10 w-64 h-screen sticky top-16 transition-all duration-500 ${!isOpen ? 'hidden' : ''}`}>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-sm font-semibold gradient-text uppercase tracking-wider mb-2">
            Navigation
          </h2>
          <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        </div>

        <nav className="space-y-3">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={item.onClick}
              className={`group w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 hover-lift hover-glow ${
                item.active
                  ? 'glass-card border border-blue-500/40 text-white shadow-lg shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
              }`}
            >
              <div className={`transition-colors duration-300 ${item.active ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400'}`}>
                {item.icon}
              </div>
              <span className="text-sm font-medium">{item.label}</span>
              {item.active && (
                <div className="ml-auto w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="glass-card rounded-xl p-5 border border-green-500/20 hover:border-green-500/30 transition-all duration-300">
          <p className="text-xs text-slate-400 mb-3 font-medium">System Status</p>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
            <span className="text-sm text-green-400 font-semibold">Active & Ready</span>
          </div>
          <div className="mt-3 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse w-full"></div>
          </div>
        </div>
      </div>
    </aside>
  );
}
