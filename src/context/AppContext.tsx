import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Category, Service, ServiceRequest, Address, Favorite, NotificationItem, CityName, CityLocation } from '../types';
import { Language, getTranslations, Translations } from '../i18n';
import { api, setApiAuthToken } from '../lib/api';
import { initTelegramApp, triggerHaptic, isTelegramWebApp, getTelegramWebApp } from '../lib/telegram';
import { CITIES, DEMO_USERS } from '../data/seedData';

export type MainTab = 'home' | 'search' | 'add' | 'account';
export type SubView = 'none' | 'my-requests' | 'request-detail' | 'saved' | 'addresses' | 'settings' | 'help' | 'terms';

interface AppContextType {
  // Navigation
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  subView: SubView;
  setSubView: (view: SubView) => void;
  selectedRequestId: string | null;
  openRequestDetail: (id: string) => void;
  startRequestForService: (service: Service) => void;
  preselectedService: Service | null;
  setPreselectedService: (service: Service | null) => void;

  // Language & i18n
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;

  // User & Auth
  user: User | null;
  setUser: (user: User | null) => void;
  switchUser: (userId: string) => Promise<void>;
  isLoadingUser: boolean;

  // Location / City
  currentCity: CityName;
  setCurrentCity: (city: CityName) => void;
  cities: CityLocation[];
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;

  // Categories & Services
  categories: Category[];
  services: Service[];
  isLoadingData: boolean;
  refreshData: () => Promise<void>;

  // User Requests
  requests: ServiceRequest[];
  isLoadingRequests: boolean;
  refreshRequests: () => Promise<void>;

  // Favorites & Addresses
  favorites: Favorite[];
  isFavorite: (serviceId: string) => boolean;
  toggleFavorite: (serviceId: string) => Promise<void>;
  addresses: Address[];
  refreshAddresses: () => Promise<void>;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  isNotificationDrawerOpen: boolean;
  setIsNotificationDrawerOpen: (open: boolean) => void;
  markNotificationAsRead: (id: string) => Promise<void>;

  // Telegram environment info
  isTelegram: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<MainTab>('home');
  const [subView, setSubViewState] = useState<SubView>('none');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);

  const [language, setLanguageState] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState<boolean>(true);

  const [currentCity, setCurrentCityState] = useState<CityName>('Khujand');
  const [cities] = useState<CityLocation[]>(CITIES);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);

  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState<boolean>(false);

  const isTelegram = isTelegramWebApp();
  const t = getTranslations(language);

  const setActiveTab = (tab: MainTab) => {
    triggerHaptic('light');
    setActiveTabState(tab);
    setSubViewState('none');
  };

  const setSubView = (view: SubView) => {
    triggerHaptic('light');
    setSubViewState(view);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (user) {
      api.updateProfile({ language: lang }).catch(() => {});
    }
  };

  const setCurrentCity = (city: CityName) => {
    triggerHaptic('medium');
    setCurrentCityState(city);
    setIsLocationModalOpen(false);
    if (user) {
      api.updateProfile({ city }).catch(() => {});
    }
  };

  const openRequestDetail = (id: string) => {
    triggerHaptic('light');
    setSelectedRequestId(id);
    setSubViewState('request-detail');
  };

  const startRequestForService = (service: Service) => {
    triggerHaptic('medium');
    setPreselectedService(service);
    setActiveTabState('add');
    setSubViewState('none');
  };

  // Auth Initialization with Telegram WebApp or Default User
  const initAuth = useCallback(async () => {
    setIsLoadingUser(true);
    try {
      initTelegramApp();
      const tg = getTelegramWebApp();
      const initData = tg?.initData || '';
      const clientUser = tg?.initDataUnsafe?.user;

      const authRes = await api.authTelegram({
        initData: initData || undefined,
        clientUser: clientUser || undefined,
        demoUserId: !initData ? 'usr_mahmud_khujand' : undefined
      });

      if (authRes.user) {
        setUser(authRes.user);
        setApiAuthToken(authRes.token || authRes.user.id);
        if (authRes.user.profile?.city) {
          setCurrentCityState(authRes.user.profile.city as CityName);
        }
        if (authRes.user.profile?.language && ['en', 'ru', 'tg', 'uz'].includes(authRes.user.profile.language)) {
          setLanguageState(authRes.user.profile.language as Language);
        }
      }
    } catch (e) {
      console.warn('Auth fallback:', e);
      const fallback = DEMO_USERS[0];
      setUser(fallback);
      setApiAuthToken(fallback.id);
    } finally {
      setIsLoadingUser(false);
    }
  }, []);

  const switchUser = async (userId: string) => {
    setIsLoadingUser(true);
    triggerHaptic('medium');
    try {
      const res = await api.authTelegram({ demoUserId: userId });
      if (res.user) {
        setUser(res.user);
        setApiAuthToken(res.token || res.user.id);
        if (res.user.profile?.city) {
          setCurrentCityState(res.user.profile.city as CityName);
        }
      }
    } catch (e) {
      console.error('Failed to switch user:', e);
    } finally {
      setIsLoadingUser(false);
    }
  };

  // Data Loading
  const refreshData = useCallback(async () => {
    setIsLoadingData(true);
    try {
      const [catsRes, servsRes] = await Promise.all([
        api.getCategories(),
        api.getServices()
      ]);
      setCategories(catsRes.categories || []);
      setServices(servsRes.services || []);
    } catch (e) {
      console.error('Failed to load services/categories:', e);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  const refreshRequests = useCallback(async () => {
    if (!user) return;
    setIsLoadingRequests(true);
    try {
      const res = await api.getRequests();
      setRequests(res.requests || []);
    } catch (e) {
      console.error('Failed to load requests:', e);
    } finally {
      setIsLoadingRequests(false);
    }
  }, [user]);

  const refreshAddresses = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.getAddresses();
      setAddresses(res.addresses || []);
    } catch (e) {
      console.error('Failed to load addresses:', e);
    }
  }, [user]);

  const refreshFavorites = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.getFavorites();
      setFavorites(res.favorites || []);
    } catch (e) {
      console.error('Failed to load favorites:', e);
    }
  }, [user]);

  const refreshNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.getNotifications();
      setNotifications(res.notifications || []);
    } catch (e) {
      console.error('Failed to load notifications:', e);
    }
  }, [user]);

  const isFavorite = (serviceId: string) => {
    return favorites.some((f) => f.serviceId === serviceId);
  };

  const toggleFavorite = async (serviceId: string) => {
    triggerHaptic('light');
    const exists = isFavorite(serviceId);
    if (exists) {
      setFavorites((prev) => prev.filter((f) => f.serviceId !== serviceId));
      await api.removeFavorite(serviceId).catch(() => {});
    } else {
      const serv = services.find((s) => s.id === serviceId);
      setFavorites((prev) => [
        ...prev,
        {
          id: `fav-${Date.now()}`,
          userId: user?.id || '',
          serviceId,
          service: serv,
          createdAt: new Date().toISOString()
        }
      ]);
      await api.addFavorite(serviceId).catch(() => {});
    }
  };

  const markNotificationAsRead = async (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, readAt: new Date().toISOString() } : n))
    );
    await api.markNotificationRead(id).catch(() => {});
  };

  useEffect(() => {
    initAuth();
    refreshData();
  }, [initAuth, refreshData]);

  useEffect(() => {
    if (user) {
      refreshRequests();
      refreshAddresses();
      refreshFavorites();
      refreshNotifications();
    }
  }, [user, refreshRequests, refreshAddresses, refreshFavorites, refreshNotifications]);

  const unreadNotificationCount = notifications.filter((n) => !n.readAt).length;

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        subView,
        setSubView,
        selectedRequestId,
        openRequestDetail,
        startRequestForService,
        preselectedService,
        setPreselectedService,
        language,
        setLanguage,
        t,
        user,
        setUser,
        switchUser,
        isLoadingUser,
        currentCity,
        setCurrentCity,
        cities,
        isLocationModalOpen,
        setIsLocationModalOpen,
        categories,
        services,
        isLoadingData,
        refreshData,
        requests,
        isLoadingRequests,
        refreshRequests,
        favorites,
        isFavorite,
        toggleFavorite,
        addresses,
        refreshAddresses,
        notifications,
        unreadNotificationCount,
        isNotificationDrawerOpen,
        setIsNotificationDrawerOpen,
        markNotificationAsRead,
        isTelegram
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
