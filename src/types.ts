export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum RequestStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  SEARCHING = 'SEARCHING',
  MATCHED = 'MATCHED',
  ACCEPTED = 'ACCEPTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export type CityName = 'Dushanbe' | 'Khujand' | 'Kulob' | 'Bokhtar' | 'Istaravshan' | 'Tursunzoda';

export interface User {
  id: string;
  telegramUserId?: number | string;
  firstName: string;
  lastName?: string;
  username?: string;
  phone?: string;
  photoUrl?: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
  profile?: UserProfile;
}

export interface UserProfile {
  id: string;
  userId: string;
  bio?: string;
  city: CityName | string;
  district?: string;
  language: string;
}

export interface Address {
  id: string;
  userId: string;
  name: string; // e.g. "Home", "Work", "Parents"
  city: CityName | string;
  district?: string;
  street: string;
  house: string;
  apartment?: string;
  notes?: string;
  latitude?: number;
  longitude?: number;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  imageUrl?: string;
  isActive: boolean;
  sortOrder: number;
}

export interface Service {
  id: string;
  categoryId: string;
  category?: Category;
  title: string;
  slug: string;
  description: string;
  imageUrl?: string;
  isActive: boolean;
  basePrice: number;
  currency: string;
  rating: number;
  reviewCount: number;
}

export interface RequestImage {
  id: string;
  requestId: string;
  url: string;
  storagePath?: string;
  mimeType?: string;
  size?: number;
  createdAt: string;
}

export interface Review {
  id: string;
  requestId: string;
  userId: string;
  user?: {
    firstName: string;
    lastName?: string;
    photoUrl?: string;
  };
  rating: number; // 1 - 5
  comment?: string;
  createdAt: string;
}

export interface ServiceRequest {
  id: string;
  requestNumber: number;
  userId: string;
  user?: User;
  categoryId: string;
  category?: Category;
  serviceId?: string;
  service?: Service;
  title: string;
  description: string;
  status: RequestStatus;
  
  city: CityName | string;
  district?: string;
  street?: string;
  house?: string;
  apartment?: string;
  addressNotes?: string;
  latitude?: number;
  longitude?: number;
  
  scheduledDate?: string;
  scheduledTime?: string;
  
  budgetMin?: number;
  budgetMax?: number;
  currency: string;
  
  contactName?: string;
  contactPhone?: string;
  
  createdAt: string;
  updatedAt: string;

  images: RequestImage[];
  review?: Review;
}

export interface Favorite {
  id: string;
  userId: string;
  serviceId: string;
  service?: Service;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: 'REQUEST_SUBMITTED' | 'STATUS_UPDATED' | 'MATCHED' | 'REVIEW_REMINDER' | 'SYSTEM';
  title: string;
  body: string;
  readAt?: string;
  requestId?: string;
  createdAt: string;
}

export interface CityLocation {
  id: string;
  city: CityName;
  name: string;
  nameTajik: string;
  nameRussian: string;
  districts: string[];
  latitude: number;
  longitude: number;
}

// Telegram WebApp window object augmentation
export interface TelegramWebAppData {
  user?: {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    language_code?: string;
    photo_url?: string;
  };
  auth_date?: number;
  hash?: string;
  query_id?: string;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        initData: string;
        initDataUnsafe: TelegramWebAppData;
        version: string;
        platform: string;
        colorScheme: 'light' | 'dark';
        themeParams: {
          bg_color?: string;
          text_color?: string;
          hint_color?: string;
          link_color?: string;
          button_color?: string;
          button_text_color?: string;
          secondary_bg_color?: string;
        };
        isExpanded: boolean;
        viewportHeight: number;
        viewportStableHeight: number;
        headerColor: string;
        backgroundColor: string;
        BackButton: {
          isVisible: boolean;
          show: () => void;
          hide: () => void;
          onClick: (callback: () => void) => void;
          offClick: (callback: () => void) => void;
        };
        MainButton: {
          text: string;
          color: string;
          textColor: string;
          isVisible: boolean;
          isActive: boolean;
          isProgressVisible: boolean;
          show: () => void;
          hide: () => void;
          enable: () => void;
          disable: () => void;
          showProgress: (leaveActive: boolean) => void;
          hideProgress: () => void;
          onClick: (callback: () => void) => void;
          offClick: (callback: () => void) => void;
          setText: (text: string) => void;
        };
        HapticFeedback: {
          impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
          notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
          selectionChanged: () => void;
        };
        ready: () => void;
        expand: () => void;
        close: () => void;
        openLink: (url: string) => void;
        openTelegramLink: (url: string) => void;
        setHeaderColor: (color: string) => void;
        setBackgroundColor: (color: string) => void;
      };
    };
  }
}
