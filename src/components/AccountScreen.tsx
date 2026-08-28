import React, { useState } from 'react';
import {
  User,
  MapPin,
  Globe,
  Heart,
  FileText,
  HelpCircle,
  Shield,
  LogOut,
  ChevronRight,
  Plus,
  Trash2,
  Check,
  Building,
  Home,
  MessageSquare,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../data/seedData';
import { Language } from '../i18n';
import { api } from '../lib/api';
import { triggerHaptic, openTelegramLink } from '../lib/telegram';
import { CityName } from '../types';

export const AccountScreen: React.FC = () => {
  const {
    user,
    switchUser,
    currentCity,
    setCurrentCity,
    cities,
    language,
    setLanguage,
    setSubView,
    addresses,
    refreshAddresses,
    favorites,
    requests,
    isTelegram,
    t
  } = useApp();

  const [activeSection, setActiveSection] = useState<'main' | 'addresses' | 'favorites'>('main');
  const [isAddingAddress, setIsAddingAddress] = useState<boolean>(false);
  const [newAddrName, setNewAddrName] = useState<string>('Home');
  const [newAddrCity, setNewAddrCity] = useState<CityName>(currentCity);
  const [newAddrStreet, setNewAddrStreet] = useState<string>('');
  const [newAddrHouse, setNewAddrHouse] = useState<string>('');
  const [newAddrApartment, setNewAddrApartment] = useState<string>('');
  const [isSubmittingAddr, setIsSubmittingAddr] = useState<boolean>(false);

  const handleCreateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet.trim()) return;

    setIsSubmittingAddr(true);
    triggerHaptic('medium');
    try {
      await api.createAddress({
        name: newAddrName,
        city: newAddrCity,
        street: newAddrStreet.trim(),
        house: newAddrHouse.trim() || '1',
        apartment: newAddrApartment.trim() || undefined,
        isDefault: addresses.length === 0
      });
      await refreshAddresses();
      setIsAddingAddress(false);
      setNewAddrStreet('');
      setNewAddrHouse('');
      setNewAddrApartment('');
    } catch (err) {
      console.error('Failed to create address:', err);
    } finally {
      setIsSubmittingAddr(false);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    triggerHaptic('medium');
    try {
      await api.deleteAddress(id);
      await refreshAddresses();
    } catch (err) {
      console.error('Failed to delete address:', err);
    }
  };

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-4">
      {/* 1. Profile Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-900 flex items-center justify-center font-black text-xl shadow-md">
            {user?.firstName?.charAt(0) || 'U'}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white truncate">
                {user?.firstName} {user?.lastName || ''}
              </h2>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Verified
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              {user?.phone || '+992 92 123 4567'}
            </p>
            <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              <span>{currentCity}, Tajikistan</span>
            </p>
          </div>
        </div>

        {/* Demo Switcher Pill */}
        <div className="pt-2 border-t border-slate-800">
          <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-2">
            Switch Demo Account:
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {DEMO_USERS.map((demo) => {
              const isCurrent = user?.id === demo.id;
              return (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => switchUser(demo.id)}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border text-center truncate transition ${
                    isCurrent
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-xs'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {demo.firstName} ({demo.profile?.city})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Addresses Management Sub-View */}
      {activeSection === 'addresses' ? (
        <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveSection('main')}
              className="text-xs font-bold text-emerald-600 hover:underline"
            >
              ← Back to Settings
            </button>
            <button
              onClick={() => setIsAddingAddress(!isAddingAddress)}
              className="flex items-center gap-1 text-xs font-bold bg-emerald-600 text-white px-2.5 py-1 rounded-xl shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New</span>
            </button>
          </div>

          <h3 className="text-sm font-bold text-slate-900">{t.account.savedAddresses}</h3>

          {/* Add form */}
          {isAddingAddress && (
            <form onSubmit={handleCreateAddress} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <h4 className="text-xs font-bold text-slate-800">New Address</h4>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newAddrName}
                  onChange={(e) => setNewAddrName(e.target.value)}
                  placeholder="Name (e.g. Home, Office)"
                  className="p-2 text-xs bg-white border border-slate-200 rounded-xl"
                  required
                />
                <select
                  value={newAddrCity}
                  onChange={(e) => setNewAddrCity(e.target.value as CityName)}
                  className="p-2 text-xs bg-white border border-slate-200 rounded-xl"
                >
                  {cities.map((c) => (
                    <option key={c.city} value={c.city}>{c.name}</option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={newAddrStreet}
                onChange={(e) => setNewAddrStreet(e.target.value)}
                placeholder="Street name"
                className="w-full p-2 text-xs bg-white border border-slate-200 rounded-xl"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newAddrHouse}
                  onChange={(e) => setNewAddrHouse(e.target.value)}
                  placeholder="House / Building"
                  className="p-2 text-xs bg-white border border-slate-200 rounded-xl"
                  required
                />
                <input
                  type="text"
                  value={newAddrApartment}
                  onChange={(e) => setNewAddrApartment(e.target.value)}
                  placeholder="Apt (Optional)"
                  className="p-2 text-xs bg-white border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSubmittingAddr}
                  className="flex-1 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  className="px-3 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* List */}
          <div className="space-y-2">
            {addresses.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">No saved addresses yet.</p>
            ) : (
              addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div className="flex items-start gap-2">
                    <Home className="w-4 h-4 text-emerald-600 mt-0.5" />
                    <div>
                      <span className="font-bold text-xs text-slate-800 block">{addr.name}</span>
                      <span className="text-[11px] text-slate-500">
                        {addr.city}, {addr.street} {addr.house} {addr.apartment ? `apt ${addr.apartment}` : ''}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}

      {/* 3. Main Navigation Options */}
      {activeSection === 'main' && (
        <div className="space-y-3">
          {/* Quick Menu */}
          <div className="bg-white rounded-3xl p-2 border border-slate-200/90 shadow-sm divide-y divide-slate-100">
            <button
              onClick={() => setSubView('my-requests')}
              className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 transition rounded-2xl text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{t.account.myOrders}</h4>
                  <p className="text-[10px] text-slate-400">{requests.length} total orders</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => setActiveSection('addresses')}
              className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 transition rounded-2xl text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{t.account.savedAddresses}</h4>
                  <p className="text-[10px] text-slate-400">{addresses.length} saved locations</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Language Switcher */}
          <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm space-y-2.5">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-600" />
              <h4 className="text-xs font-bold text-slate-800">{t.account.language}</h4>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { code: 'tg', label: 'Тоҷикӣ' },
                  { code: 'ru', label: 'Русский' },
                  { code: 'uz', label: 'Oʻzbek' },
                  { code: 'en', label: 'English' }
                ] as { code: Language; label: string }[]
              ).map((lang) => {
                const isSel = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      setLanguage(lang.code);
                    }}
                    className={`py-2 px-1 rounded-xl text-xs font-bold text-center border transition ${
                      isSel
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Telegram Support & Info */}
          <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-800">{t.account.support}</h4>

            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                openTelegramLink('https://t.me/dastras_support_bot');
              }}
              className="w-full p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-2xl text-xs font-bold flex items-center justify-between transition"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Contact Tajik Support on Telegram</span>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-600" />
            </button>

            <div className="pt-1 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Dastras App v1.2.0 (TJ Edition)</span>
              <span>{isTelegram ? 'Telegram Mini App' : 'Web Preview Mode'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
