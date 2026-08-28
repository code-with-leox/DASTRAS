import React from 'react';
import { MapPin, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CityName } from '../types';

export const LocationModal: React.FC = () => {
  const { isLocationModalOpen, setIsLocationModalOpen, currentCity, setCurrentCity, cities, t } = useApp();

  if (!isLocationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        id="location-modal-container"
        className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">{t.common.selectCity}</h3>
          </div>
          <button
            type="button"
            onClick={() => setIsLocationModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-3 space-y-2">
          {cities.map((loc) => {
            const isSelected = currentCity === loc.city;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setCurrentCity(loc.city as CityName)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/60 text-emerald-950 font-semibold shadow-xs'
                    : 'border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div>
                  <div className="text-sm font-bold flex items-center gap-2">
                    {loc.name}
                    <span className="text-xs text-slate-400 font-normal">({loc.nameTajik})</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {loc.districts.slice(0, 3).join(', ')}...
                  </div>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => setIsLocationModalOpen(false)}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
