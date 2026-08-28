import React from 'react';
import { Home, Search, Plus, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, subView, t } = useApp();

  // If inside deep wizard or detail, keep persistent navigation
  const isHomeActive = activeTab === 'home' && subView === 'none';
  const isSearchActive = activeTab === 'search' && subView === 'none';
  const isAddActive = activeTab === 'add';
  const isAccountActive = activeTab === 'account' || (subView !== 'none' && activeTab !== 'add');

  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]"
    >
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around relative">
        {/* 1. HOME */}
        <button
          id="nav-tab-home"
          type="button"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
            isHomeActive ? 'text-emerald-600 font-semibold scale-105' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className={`w-5 h-5 mb-1 ${isHomeActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[11px] tracking-tight">{t.nav.home}</span>
        </button>

        {/* 2. SEARCH */}
        <button
          id="nav-tab-search"
          type="button"
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
            isSearchActive ? 'text-emerald-600 font-semibold scale-105' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Search className={`w-5 h-5 mb-1 ${isSearchActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[11px] tracking-tight">{t.nav.search}</span>
        </button>

        {/* 3. ADD (Emphasized Primary Action) */}
        <div className="flex-1 flex justify-center -mt-5">
          <button
            id="nav-tab-add"
            type="button"
            onClick={() => setActiveTab('add')}
            className={`w-13 h-13 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${
              isAddActive
                ? 'bg-emerald-600 text-white shadow-emerald-500/40 ring-4 ring-emerald-100 scale-105'
                : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/30 hover:scale-105'
            }`}
            aria-label={t.nav.add}
          >
            <Plus className="w-7 h-7 stroke-[2.5]" />
          </button>
        </div>

        {/* 4. ACCOUNT */}
        <button
          id="nav-tab-account"
          type="button"
          onClick={() => setActiveTab('account')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
            isAccountActive ? 'text-emerald-600 font-semibold scale-105' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className={`w-5 h-5 mb-1 ${isAccountActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[11px] tracking-tight">{t.nav.account}</span>
        </button>
      </div>
    </nav>
  );
};
