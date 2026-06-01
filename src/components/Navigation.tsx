import React from 'react';
import { Waves, Bell } from 'lucide-react';
import { Screen } from '../types';

interface HeaderProps {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
  isOnline: boolean;
}

export const Header = ({ currentScreen, navigate, isOnline }: HeaderProps) => {
  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 w-full z-[60] px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
            <Waves size={18} />
          </div>
          <span className="text-lg font-black tracking-tighter text-primary">BeachFlow</span>
        </div>
        {!isOnline && (
          <div className="flex items-center gap-1.5 bg-red-100 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            Offline
          </div>
        )}
      </div>

      <header className="hidden md:flex fixed top-0 w-full z-50 glass-panel h-20 items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary">
            <Waves size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">BeachFlow</span>
          {!isOnline && (
            <span className="ml-4 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Offline
            </span>
          )}
        </div>
      
      <nav className="flex gap-8">
        {(['shoreline', 'stats', 'log', 'settings'] as const).map((s) => (
          <button 
            key={s}
            onClick={() => navigate(s)}
            className={`capitalize font-medium transition-colors ${currentScreen === s ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            {s}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden">
          <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
    </>
  );
};

interface MobileNavProps {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
}

import { Waves as WavesIcon, History, BarChart2, Settings } from 'lucide-react';

export const MobileNav = ({ currentScreen, navigate }: MobileNavProps) => {
  if (currentScreen === 'success') return null;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 glass-panel rounded-t-[40px] px-6 py-4 pb-8 flex justify-around items-center shadow-2xl shadow-primary/20">
      <button 
        onClick={() => navigate('shoreline')}
        className={`flex flex-col items-center gap-1 transition-all ${currentScreen === 'shoreline' ? 'text-primary scale-110' : 'text-on-surface-variant opacity-40'}`}
      >
        <WavesIcon size={24} fill={currentScreen === 'shoreline' ? 'currentColor' : 'none'} fillOpacity={0.2} />
        <span className="text-[10px] font-bold">Shoreline</span>
      </button>
      <button 
        onClick={() => navigate('stats')}
        className={`flex flex-col items-center gap-1 transition-all ${currentScreen === 'stats' ? 'text-primary scale-110' : 'text-on-surface-variant opacity-40'}`}
      >
        <BarChart2 size={24} fill={currentScreen === 'stats' ? 'currentColor' : 'none'} fillOpacity={0.2} />
        <span className="text-[10px] font-bold">Stats</span>
      </button>
      <button 
        onClick={() => navigate('log')}
        className={`flex flex-col items-center gap-1 transition-all ${currentScreen === 'log' ? 'text-primary scale-110' : 'text-on-surface-variant opacity-40'}`}
      >
        <History size={24} />
        <span className="text-[10px] font-bold">Log</span>
      </button>
      <button 
        onClick={() => navigate('settings')}
        className={`flex flex-col items-center gap-1 transition-all ${currentScreen === 'settings' ? 'text-primary scale-110' : 'text-on-surface-variant opacity-40'}`}
      >
        <Settings size={24} />
        <span className="text-[10px] font-bold">Settings</span>
      </button>
    </nav>
  );
};
