import React, { useState, useMemo } from 'react';
import { Search, Filter, Star, Heart, Plus, MapPin, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CategoryIcon } from './CategoryIcon';
import { formatCurrency, getLocalizedCategoryName, getLocalizedServiceTitle } from '../lib/utils';
import { triggerHaptic } from '../lib/telegram';

export const SearchScreen: React.FC = () => {
  const {
    categories,
    services,
    currentCity,
    startRequestForService,
    setActiveTab,
    isFavorite,
    toggleFavorite,
    language,
    t
  } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'price-asc' | 'price-desc'>('popularity');

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      // Category match
      if (selectedCategorySlug !== 'all') {
        const cat = categories.find((c) => c.slug === selectedCategorySlug);
        if (cat && service.categoryId !== cat.id) return false;
      }

      // Query match (checks title, description, category name)
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const titleMatch = service.title.toLowerCase().includes(q);
        const descMatch = service.description.toLowerCase().includes(q);
        const catMatch = service.category?.name?.toLowerCase().includes(q) || false;
        if (!titleMatch && !descMatch && !catMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      return b.reviewCount - a.reviewCount; // popularity
    });
  }, [services, categories, selectedCategorySlug, searchQuery, sortBy]);

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-4">
      {/* Header & Search Input */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          {t.search.title}
        </h2>

        {/* Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="services-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full pl-11 pr-10 py-3 bg-white border border-slate-200/90 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills (Horizontal Scroll) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setSelectedCategorySlug('all');
          }}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
            selectedCategorySlug === 'all'
              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
          }`}
        >
          {t.search.allCategories}
        </button>

        {categories.map((cat) => {
          const isActive = selectedCategorySlug === cat.slug;
          return (
            <button
              key={cat.id}
              id={`search-filter-${cat.slug}`}
              type="button"
              onClick={() => {
                triggerHaptic('light');
                setSelectedCategorySlug(cat.slug);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition ${
                isActive
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <CategoryIcon slug={cat.slug} className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
              <span>{getLocalizedCategoryName(cat.name, language)}</span>
            </button>
          );
        })}
      </div>

      {/* Results Meta & Sort */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
        <span>
          {filteredServices.length} {t.search.servicesFound}
        </span>
        <select
          id="search-sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
        >
          <option value="popularity">Most Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Services List */}
      <div className="space-y-3">
        {filteredServices.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-dashed border-slate-300 space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">{t.search.noResults}</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-[240px] mx-auto">
                {t.search.noResultsHint}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('add')}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition"
            >
              <Plus className="w-4 h-4" />
              <span>Post Custom Task</span>
            </button>
          </div>
        ) : (
          filteredServices.map((service) => {
            const fav = isFavorite(service.id);
            return (
              <div
                key={service.id}
                id={`search-service-item-${service.id}`}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-semibold tracking-wider text-emerald-700 uppercase bg-emerald-50 px-2 py-0.5 rounded-md">
                      {service.category?.name ? getLocalizedCategoryName(service.category.name, language) : 'Service'}
                    </span>
                    <button
                      type="button"
                      id={`fav-btn-${service.id}`}
                      onClick={() => toggleFavorite(service.id)}
                      className="p-1 text-slate-400 hover:text-rose-500 transition"
                      aria-label="Favorite"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          fav ? 'text-rose-500 fill-rose-500' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                    {getLocalizedServiceTitle(service.title, language)}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 bg-amber-50 px-1.5 py-0.5 rounded-md">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span>{service.rating}</span>
                      <span className="text-[10px] text-slate-400">({service.reviewCount})</span>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      {formatCurrency(service.basePrice)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => startRequestForService(service)}
                    className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition shadow-xs flex items-center gap-1"
                  >
                    <span>{t.home.quickBook}</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
