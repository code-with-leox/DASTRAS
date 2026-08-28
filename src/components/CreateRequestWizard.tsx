import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Banknote,
  Phone,
  User as UserIcon,
  Sparkles,
  AlertCircle,
  FileText,
  Building,
  Home
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CategoryIcon } from './CategoryIcon';
import { api } from '../lib/api';
import { triggerHaptic } from '../lib/telegram';
import { formatCurrency, getLocalizedCategoryName, getLocalizedServiceTitle } from '../lib/utils';
import { Service, Category, CityName } from '../types';

export const CreateRequestWizard: React.FC = () => {
  const {
    categories,
    services,
    user,
    currentCity,
    addresses,
    preselectedService,
    setPreselectedService,
    openRequestDetail,
    refreshRequests,
    language,
    t
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [urgency, setUrgency] = useState<'asap' | 'scheduled'>('asap');
  const [scheduledDate, setScheduledDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [scheduledTime, setScheduledTime] = useState<string>('09:00 - 12:00');

  // Address
  const [selectedAddressId, setSelectedAddressId] = useState<string>('custom');
  const [district, setDistrict] = useState<string>('');
  const [street, setStreet] = useState<string>('');
  const [house, setHouse] = useState<string>('');
  const [apartment, setApartment] = useState<string>('');
  const [addressNotes, setAddressNotes] = useState<string>('');

  // Budget
  const [budgetType, setBudgetType] = useState<'estimated' | 'custom' | 'none'>('estimated');
  const [minBudget, setMinBudget] = useState<number>(50);
  const [maxBudget, setMaxBudget] = useState<number>(150);

  // Contact
  const [contactName, setContactName] = useState<string>(user?.firstName || '');
  const [contactPhone, setContactPhone] = useState<string>(user?.phone || '+992 92 ');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [createdRequestId, setCreatedRequestId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize from preselected service if passed
  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setCustomTitle(preselectedService.title);
      const cat = categories.find((c) => c.id === preselectedService.categoryId);
      if (cat) setSelectedCategory(cat);
      if (preselectedService.basePrice) {
        setMinBudget(preselectedService.basePrice);
        setMaxBudget(Math.round(preselectedService.basePrice * 1.5));
      }
      setStep(2);
    } else if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]);
    }
  }, [preselectedService, categories]);

  // Update default address if available
  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddr.id);
      setStreet(defaultAddr.street);
      setHouse(defaultAddr.house);
      setApartment(defaultAddr.apartment || '');
      setDistrict(defaultAddr.district || '');
    }
  }, [addresses]);

  const handleAddressSelection = (id: string) => {
    triggerHaptic('light');
    setSelectedAddressId(id);
    if (id === 'custom') {
      setStreet('');
      setHouse('');
      setApartment('');
      setDistrict('');
    } else {
      const found = addresses.find((a) => a.id === id);
      if (found) {
        setStreet(found.street);
        setHouse(found.house);
        setApartment(found.apartment || '');
        setDistrict(found.district || '');
      }
    }
  };

  const handleNext = () => {
    setErrorMessage(null);
    triggerHaptic('light');

    if (step === 1) {
      if (!selectedService && !customTitle.trim()) {
        setErrorMessage('Please select a service or enter a title');
        return;
      }
    }

    if (step === 2) {
      if (!description.trim()) {
        setErrorMessage(t.addRequest.step3Placeholder);
        return;
      }
    }

    if (step === 3) {
      if (!street.trim()) {
        setErrorMessage('Please enter street / location details');
        return;
      }
    }

    if (step === 4) {
      if (!contactPhone.trim() || contactPhone.trim().length < 6) {
        setErrorMessage('Please enter a valid Tajikistan phone number');
        return;
      }
    }

    setStep((prev) => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setErrorMessage(null);
    triggerHaptic('light');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);
    triggerHaptic('medium');

    try {
      const requestTitle = selectedService
        ? selectedService.title
        : customTitle.trim() || 'Service Request';

      const catId = selectedCategory?.id || categories[0]?.id || 'cat_plumbing';

      const payload = {
        title: requestTitle,
        description: description.trim(),
        categoryId: catId,
        serviceId: selectedService?.id,
        city: currentCity,
        district: district || undefined,
        street: street.trim(),
        house: house.trim() || '1',
        apartment: apartment.trim() || undefined,
        addressNotes: addressNotes.trim() || undefined,
        scheduledDate: urgency === 'scheduled' ? scheduledDate : undefined,
        scheduledTime: urgency === 'scheduled' ? scheduledTime : 'ASAP',
        budgetMin: budgetType === 'none' ? undefined : minBudget,
        budgetMax: budgetType === 'none' ? undefined : maxBudget,
        currency: 'TJS',
        contactName: contactName.trim() || user?.firstName || 'Customer',
        contactPhone: contactPhone.trim()
      };

      const res = await api.createRequest(payload);
      if (res.request) {
        setCreatedRequestId(res.request.id);
        await refreshRequests();
        setStep(6); // Success Step
      }
    } catch (err: any) {
      console.error('Failed to submit request:', err);
      setErrorMessage(err.message || 'Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // SUCCESS SCREEN
  if (step === 6) {
    return (
      <div className="pb-24 pt-8 max-w-md mx-auto px-4 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-12 h-12 stroke-[2.2]" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {t.addRequest.successTitle}
          </h2>
          <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
            {t.addRequest.successDesc}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-left">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs text-slate-500">{t.addRequest.step1Category}</span>
            <span className="text-xs font-bold text-slate-800">
              {selectedCategory?.name ? getLocalizedCategoryName(selectedCategory.name, language) : ''}
            </span>
          </div>
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs text-slate-500">Location</span>
            <span className="text-xs font-bold text-slate-800">
              {currentCity}, {street}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">Estimated Budget</span>
            <span className="text-xs font-bold text-emerald-700">
              {formatCurrency(minBudget)} - {formatCurrency(maxBudget)}
            </span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {createdRequestId && (
            <button
              id="view-created-request-btn"
              type="button"
              onClick={() => openRequestDetail(createdRequestId)}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <span>{t.addRequest.viewRequestBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            id="back-home-btn"
            type="button"
            onClick={() => {
              setPreselectedService(null);
              setStep(1);
            }}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs transition"
          >
            {t.addRequest.backHomeBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-4">
      {/* Progress Bar & Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="p-1 rounded-full text-slate-600 hover:bg-slate-100 transition"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {t.addRequest.heading}
            </h2>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            {t.addRequest.stepOf} {step}/5
          </span>
        </div>

        {/* 5-Step Progress Indicators */}
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-emerald-500' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1: SERVICE & CATEGORY SELECTION */}
      {step === 1 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.addRequest.step1Category}</h3>
            <p className="text-xs text-slate-500">{t.addRequest.step1CategorySub}</p>
          </div>

          {/* Category Chips */}
          <div className="grid grid-cols-4 gap-2">
            {categories.map((cat) => {
              const isCatSelected = selectedCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic('light');
                    setSelectedCategory(cat);
                    setSelectedService(null);
                  }}
                  className={`p-2 rounded-xl border text-center flex flex-col items-center gap-1 transition ${
                    isCatSelected
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold shadow-xs ring-1 ring-emerald-500'
                      : 'bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CategoryIcon slug={cat.slug} className={`w-5 h-5 ${isCatSelected ? 'text-emerald-700' : 'text-slate-500'}`} />
                  <span className="text-[10px] leading-tight line-clamp-1">
                    {getLocalizedCategoryName(cat.name, language)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Services list for selected Category */}
          {selectedCategory && (
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-800">
                Popular Services in {getLocalizedCategoryName(selectedCategory.name, language)}
              </label>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {services
                  .filter((s) => s.categoryId === selectedCategory.id)
                  .map((s) => {
                    const isServSelected = selectedService?.id === s.id;
                    return (
                      <div
                        key={s.id}
                        onClick={() => {
                          triggerHaptic('light');
                          setSelectedService(s);
                          setCustomTitle(s.title);
                          setMinBudget(s.basePrice);
                          setMaxBudget(Math.round(s.basePrice * 1.5));
                        }}
                        className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition ${
                          isServSelected
                            ? 'bg-emerald-50/70 border-emerald-500 font-medium text-emerald-900 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <span className="font-semibold block">{getLocalizedServiceTitle(s.title, language)}</span>
                          <span className="text-[11px] text-slate-400">{s.description}</span>
                        </div>
                        <span className="font-bold text-slate-900 shrink-0 ml-2">
                          ~{formatCurrency(s.basePrice)}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Custom Title Input */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Or type custom service title:
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => {
                setCustomTitle(e.target.value);
                if (selectedService && e.target.value !== selectedService.title) {
                  setSelectedService(null);
                }
              }}
              placeholder={t.addRequest.step2Placeholder}
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs"
            />
          </div>
        </div>
      )}

      {/* STEP 2: DESCRIPTION & SCHEDULE */}
      {step === 2 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.addRequest.step3Desc}</h3>
            <p className="text-xs text-slate-500">{t.addRequest.step3DescSub}</p>
          </div>

          <div>
            <textarea
              id="request-description-input"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail: e.g. Kitchen tap is leaking under the sink, needs gasket replacement or new mixer installed..."
              className="w-full p-3.5 bg-white border border-slate-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs leading-relaxed"
            />
          </div>

          {/* Schedule / Urgency */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              When do you need the master?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setUrgency('asap');
                }}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition ${
                  urgency === 'asap'
                    ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Clock className={`w-4 h-4 ${urgency === 'asap' ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span className="text-xs font-bold">{t.addRequest.asap}</span>
                </div>
                <span className="text-[10px] text-slate-500">{t.addRequest.asapDesc}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setUrgency('scheduled');
                }}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition ${
                  urgency === 'scheduled'
                    ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className={`w-4 h-4 ${urgency === 'scheduled' ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span className="text-xs font-bold">{t.addRequest.scheduleLater}</span>
                </div>
                <span className="text-[10px] text-slate-500">{t.addRequest.scheduleLaterDesc}</span>
              </button>
            </div>
          </div>

          {urgency === 'scheduled' && (
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 animate-in fade-in">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Date</label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Time Slot</label>
                <select
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl"
                >
                  <option value="09:00 - 12:00">Morning (09:00 - 12:00)</option>
                  <option value="13:00 - 17:00">Afternoon (13:00 - 17:00)</option>
                  <option value="18:00 - 21:00">Evening (18:00 - 21:00)</option>
                </select>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: LOCATION & ADDRESS */}
      {step === 3 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.addRequest.step5Location}</h3>
            <p className="text-xs text-slate-500">{t.addRequest.step5LocationSub}</p>
          </div>

          {/* City indicator */}
          <div className="p-3 bg-slate-900 text-white rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium">Selected City:</span>
              <span className="text-xs font-bold text-emerald-300">{currentCity}</span>
            </div>
          </div>

          {/* Saved Addresses (if any) */}
          {addresses.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                Choose from Saved Addresses
              </label>
              <div className="grid grid-cols-2 gap-2">
                {addresses.map((addr) => {
                  const isSel = selectedAddressId === addr.id;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => handleAddressSelection(addr.id)}
                      className={`p-3 rounded-2xl border text-left transition ${
                        isSel
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-xs ring-1 ring-emerald-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 font-bold text-xs">
                        <Home className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{addr.name}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 truncate">
                        {addr.street}, {addr.house}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Manual Address Fields */}
          <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <h4 className="text-xs font-bold text-slate-800">
              Address Details in {currentCity}
            </h4>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                District / Neighborhood (Маҳалла)
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Somoni, 19th microdistrict, Silkway"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Street Name (Кӯча / Улица) *
              </label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="e.g. Rudaki Ave, Lenin St, Ismoili Somoni"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  House / Building (Хона) *
                </label>
                <input
                  type="text"
                  value={house}
                  onChange={(e) => setHouse(e.target.value)}
                  placeholder="e.g. 42 / 1A"
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Apartment (Хонаи истиқоматӣ)
                </label>
                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="e.g. Apt 14"
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Landmark / Entrance Notes
              </label>
              <input
                type="text"
                value={addressNotes}
                onChange={(e) => setAddressNotes(e.target.value)}
                placeholder="e.g. Entrance 2, 4th floor, code 1234"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: BUDGET & CONTACT */}
      {step === 4 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.addRequest.step7Budget}</h3>
            <p className="text-xs text-slate-500">{t.addRequest.step7BudgetSub}</p>
          </div>

          {/* Budget Range Selector */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">Estimated Somoni Range (TJS)</span>
              <span className="text-xs font-extrabold text-emerald-700">
                {formatCurrency(minBudget)} - {formatCurrency(maxBudget)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">Min Budget (TJS)</label>
                <input
                  type="number"
                  value={minBudget}
                  onChange={(e) => setMinBudget(Number(e.target.value))}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">Max Budget (TJS)</label>
                <input
                  type="number"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
            <h4 className="text-xs font-bold text-slate-800">
              {t.addRequest.step8Contact}
            </h4>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t.addRequest.fullName}
              </label>
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="e.g. Mahmud"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Tajikistan Phone Number (+992) *
              </label>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+992 92 123 4567"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: REVIEW & SUBMIT */}
      {step === 5 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.addRequest.step9Review}</h3>
            <p className="text-xs text-slate-500">{t.addRequest.step9ReviewSub}</p>
          </div>

          {/* Summary Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                  {selectedCategory?.name ? getLocalizedCategoryName(selectedCategory.name, language) : 'Service'}
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  {selectedService ? selectedService.title : customTitle}
                </h4>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Description</span>
                  <span className="text-slate-600">{description}</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Address</span>
                  <span className="text-slate-600">
                    {currentCity}, {street} {house} {apartment ? `, apt ${apartment}` : ''}
                    {district ? ` (${district})` : ''}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Timing</span>
                  <span className="text-slate-600">
                    {urgency === 'asap' ? 'ASAP (Immediate matching)' : `${scheduledDate} (${scheduledTime})`}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Banknote className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Estimated Budget</span>
                  <span className="text-emerald-700 font-bold">
                    {formatCurrency(minBudget)} - {formatCurrency(maxBudget)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Contact</span>
                  <span className="text-slate-600">{contactName} ({contactPhone})</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900 text-white rounded-2xl flex items-center gap-2 text-xs">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <p className="text-[11px] text-slate-300">
              Masters in <span className="text-white font-bold">{currentCity}</span> will receive your request immediately on Telegram!
            </p>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="pt-3">
        {step < 5 ? (
          <button
            id="wizard-next-step-btn"
            type="button"
            onClick={handleNext}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-2xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
          >
            <span>{t.common.next}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            id="wizard-submit-btn"
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-2xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Submitting to Masters in {currentCity}...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>{t.addRequest.submitButton}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
