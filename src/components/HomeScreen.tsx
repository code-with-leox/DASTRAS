import React from 'react';
import { Search, ChevronRight, Zap, ShieldCheck, Clock, Award, Star, ArrowRight, Wrench, Sparkles, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CategoryIcon } from './CategoryIcon';
import { formatCurrency, getLocalizedCategoryName, getLocalizedServiceTitle } from '../lib/utils';
import { Service } from '../types';

export const HomeScreen: React.FC = () => {
  const {
    currentCity,
    categories,
    services,
    requests,
    setActiveTab,
    startRequestForService,
    openRequestDetail,
    setIsLocationModalOpen,
    language,
    t
  } = useApp();

  // Find any active request in progress
  const activeRequests = requests.filter(
    (r) => r.status !== 'COMPLETED' && r.status !== 'CANCELLED' && r.status !== 'DRAFT'
  );
  const latestActiveRequest = activeRequests[0];

  const featuredServices = services.slice(0, 6);

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-6">
      {/* 1. Search Bar Trigger */}
      <div
        id="home-search-trigger"
        onClick={() => setActiveTab('search')}
        className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-sm cursor-pointer hover:border-emerald-400 active:scale-[0.99] transition-all"
      >
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <div className="flex-1 text-slate-400 text-sm font-normal truncate">
          {t.home.searchPlaceholder}
        </div>
        <div className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-lg font-medium">
          {currentCity}
        </div>
      </div>

      {/* 2. Active Request Alert (if any) */}
      {latestActiveRequest && (
        <div
          id={`active-request-banner-${latestActiveRequest.id}`}
          onClick={() => openRequestDetail(latestActiveRequest.id)}
          className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-2xl shadow-md border border-slate-700 cursor-pointer hover:border-emerald-500/50 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              Active Order #{latestActiveRequest.requestNumber}
            </span>
            <span className="text-xs text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-700">
              {latestActiveRequest.status.replace('_', ' ')}
            </span>
          </div>
          <h4 className="font-bold text-sm text-white truncate mb-1">
            {latestActiveRequest.title}
          </h4>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="truncate max-w-[200px] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-400" />
              {latestActiveRequest.street || latestActiveRequest.city}
            </span>
            <span className="text-emerald-300 font-semibold flex items-center gap-1 hover:underline">
              Track Status <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      )}

      {/* 3. Hero Promo Card / Quick Request */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-800 text-white rounded-3xl p-5 shadow-lg shadow-emerald-900/10">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            <span>Fast Matching in {currentCity}</span>
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            Professional Masters for Any Task
          </h2>
          <p className="text-xs text-emerald-100 leading-relaxed mb-4 max-w-[280px]">
            Plumbers, electricians, cleaners & couriers. Verified ratings and transparent Somoni prices.
          </p>
          <button
            id="hero-create-request-btn"
            type="button"
            onClick={() => setActiveTab('add')}
            className="bg-white hover:bg-slate-50 active:scale-95 text-emerald-800 text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <span>{t.home.quickBook}</span>
            <ChevronRight className="w-4 h-4 text-emerald-700" />
          </button>
        </div>

        {/* Decorative Background Accents */}
        <div className="absolute -right-8 -bottom-10 w-36 h-36 bg-emerald-400/20 rounded-full blur-xl pointer-events-none" />
        <div className="absolute right-4 top-4 text-emerald-400/30 pointer-events-none">
          <Wrench className="w-24 h-24 stroke-[1]" />
        </div>
      </div>

      {/* 4. Service Categories Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            {t.home.popularCategories}
          </h3>
          <button
            onClick={() => setActiveTab('search')}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
          >
            <span>{t.common.viewAll}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`home-category-${cat.slug}`}
              type="button"
              onClick={() => {
                setActiveTab('search');
              }}
              className="flex flex-col items-center p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-emerald-500/50 hover:bg-emerald-50/20 active:scale-95 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-1.5 group-hover:bg-emerald-100 transition-colors">
                <CategoryIcon
                  slug={cat.slug}
                  className="w-6 h-6 text-slate-700 group-hover:text-emerald-700"
                />
              </div>
              <span className="text-[11px] font-semibold text-slate-800 text-center line-clamp-1 leading-tight">
                {getLocalizedCategoryName(cat.name, language)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Recommended / Popular Services */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              {t.home.recommendedServices}
            </h3>
            <p className="text-xs text-slate-500">{t.home.popularNearYou}</p>
          </div>
          <button
            onClick={() => setActiveTab('search')}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-0.5"
          >
            <span>{t.common.viewAll}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-semibold tracking-wider text-emerald-700 uppercase bg-emerald-50 px-2 py-0.5 rounded-md">
                    {service.category?.name ? getLocalizedCategoryName(service.category.name, language) : 'Service'}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 bg-amber-50 px-1.5 py-0.5 rounded-md">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span>{service.rating}</span>
                    <span className="text-[10px] text-slate-400">({service.reviewCount})</span>
                  </div>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                  {getLocalizedServiceTitle(service.title, language)}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">{t.home.fromPrice}</span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {formatCurrency(service.basePrice)}
                  </span>
                </div>
                <button
                  id={`book-service-${service.id}`}
                  type="button"
                  onClick={() => startRequestForService(service)}
                  className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition shadow-xs"
                >
                  {t.home.quickBook}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Why Dastras / Trust & Guarantees */}
      <section className="bg-slate-900 text-white rounded-3xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-white tracking-tight">
            {t.home.howItWorks}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700 text-center flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center mb-2">
              1
            </div>
            <h5 className="text-xs font-bold text-white mb-1">{t.home.step1Title}</h5>
            <p className="text-[10px] text-slate-400 leading-tight">{t.home.step1Desc}</p>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700 text-center flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center mb-2">
              2
            </div>
            <h5 className="text-xs font-bold text-white mb-1">{t.home.step2Title}</h5>
            <p className="text-[10px] text-slate-400 leading-tight">{t.home.step2Desc}</p>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700 text-center flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center mb-2">
              3
            </div>
            <h5 className="text-xs font-bold text-white mb-1">{t.home.step3Title}</h5>
            <p className="text-[10px] text-slate-400 leading-tight">{t.home.step3Desc}</p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {t.home.verifiedProviders}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-emerald-400" />
            {t.home.fastResponse}
          </span>
        </div>
      </section>
    </div>
  );
};
