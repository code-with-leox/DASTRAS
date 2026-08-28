import React from 'react';
import { MapPin, Bell, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { user, currentCity, setIsLocationModalOpen, unreadNotificationCount, setIsNotificationDrawerOpen, t } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return t.home.greetingMorning;
    if (hour >= 12 && hour < 18) return t.home.greetingDay;
    return t.home.greetingEvening;
  };

  const displayName = user?.firstName || 'Friend';

  return (
    <header className="bg-slate-900 text-white pt-3 pb-4 px-4 shadow-md sticky top-0 z-30">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Left: Greeting & Name */}
        <div className="flex flex-col">
          <span className="text-[12px] text-slate-400 font-medium">
            {getGreeting()},
          </span>
          <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
            {displayName}
          </span>
        </div>

        {/* Right: Location Selector & Notifications */}
        <div className="flex items-center gap-2">
          {/* Location Pill */}
          <button
            id="header-location-button"
            type="button"
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-700/80 transition"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-semibold">{currentCity}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* Notifications Bell */}
          <button
            id="header-notifications-button"
            type="button"
            onClick={() => setIsNotificationDrawerOpen(true)}
            className="relative p-2 rounded-full bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 border border-slate-700/80 transition"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 text-slate-200" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-slate-900 animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
