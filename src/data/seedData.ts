import { Category, Service, CityLocation, User, Role } from '../types';

export const CITIES: CityLocation[] = [
  {
    id: 'city-1',
    city: 'Dushanbe',
    name: 'Dushanbe',
    nameTajik: 'Душанбе',
    nameRussian: 'Душанбе',
    districts: ['Ismoili Somoni', 'Sino', 'Firdavsi', 'Shohmansur', '82-mkr', 'Zarafshon', 'Kazakon', 'Polytechnic'],
    latitude: 38.5598,
    longitude: 68.7870
  },
  {
    id: 'city-2',
    city: 'Khujand',
    name: 'Khujand',
    nameTajik: 'Хуҷанд',
    nameRussian: 'Худжанд',
    districts: ['12-mkr', '13-mkr', '18-mkr', '19-mkr', 'Centre', 'Panchshanbe', 'Syr Darya Left Bank', 'Bofanda'],
    latitude: 40.2826,
    longitude: 69.6222
  },
  {
    id: 'city-3',
    city: 'Kulob',
    name: 'Kulob',
    nameTajik: 'Кӯлоб',
    nameRussian: 'Куляб',
    districts: ['Somoni', 'Vose Central', 'Kavaler', '1st May', 'Airport District'],
    latitude: 37.9146,
    longitude: 69.7825
  },
  {
    id: 'city-4',
    city: 'Bokhtar',
    name: 'Bokhtar',
    nameTajik: 'Бохтар',
    nameRussian: 'Бохтар (Курган-Тюбе)',
    districts: ['Centre', 'Vakhsh', 'Hospital Area', 'Railway Station', 'Shalola'],
    latitude: 37.8364,
    longitude: 68.7803
  },
  {
    id: 'city-5',
    city: 'Istaravshan',
    name: 'Istaravshan',
    nameTajik: 'Истаравшан',
    nameRussian: 'Истаравшан',
    districts: ['Mug Teppa', 'Guli Surkh', 'Korgar', 'Bazaar', 'Sughd'],
    latitude: 39.9142,
    longitude: 69.0039
  },
  {
    id: 'city-6',
    city: 'Tursunzoda',
    name: 'Tursunzoda',
    nameTajik: 'Турсунзода',
    nameRussian: 'Турсунзаде',
    districts: ['1-mkr', '2-mkr', 'TALCO Area', 'Regar Center', 'Navbahor'],
    latitude: 38.5133,
    longitude: 68.2325
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'cat-cleaning',
    name: 'Cleaning',
    slug: 'cleaning',
    description: 'Home, deep, and move-out apartment cleaning',
    icon: 'Sparkles',
    isActive: true,
    sortOrder: 1
  },
  {
    id: 'cat-plumbing',
    name: 'Plumbing',
    slug: 'plumbing',
    description: 'Pipes, faucets, water heaters, toilet & bathroom repairs',
    icon: 'Wrench',
    isActive: true,
    sortOrder: 2
  },
  {
    id: 'cat-electrical',
    name: 'Electrical',
    slug: 'electrical',
    description: 'Wiring, chandeliers, sockets, switchboards, lighting',
    icon: 'Zap',
    isActive: true,
    sortOrder: 3
  },
  {
    id: 'cat-moving',
    name: 'Moving Help',
    slug: 'moving',
    description: 'Furniture loading, apartment moving, heavy cargo lifting',
    icon: 'Truck',
    isActive: true,
    sortOrder: 4
  },
  {
    id: 'cat-delivery',
    name: 'Delivery',
    slug: 'delivery',
    description: 'Courier delivery, market pickups, documents & parcels',
    icon: 'Package',
    isActive: true,
    sortOrder: 5
  },
  {
    id: 'cat-repair',
    name: 'Appliance Repair',
    slug: 'repair',
    description: 'Washing machines, AC, refrigerators, ovens, boilers',
    icon: 'Hammer',
    isActive: true,
    sortOrder: 6
  },
  {
    id: 'cat-construction',
    name: 'Construction & Renovation',
    slug: 'construction',
    description: 'Tiling, plastering, painting, drywall, flooring',
    icon: 'HardHat',
    isActive: true,
    sortOrder: 7
  },
  {
    id: 'cat-computer',
    name: 'Computer & Tech',
    slug: 'computer',
    description: 'PC repair, Windows/Mac install, Wi-Fi router setup, printers',
    icon: 'Monitor',
    isActive: true,
    sortOrder: 8
  },
  {
    id: 'cat-car',
    name: 'Auto & Car Help',
    slug: 'car',
    description: 'Battery boost, tyre change, mobile diagnostic, car wash',
    icon: 'Car',
    isActive: true,
    sortOrder: 9
  },
  {
    id: 'cat-beauty',
    name: 'Beauty & Grooming',
    slug: 'beauty',
    description: 'Home haircut, bridal makeup, manicure, massage',
    icon: 'Scissors',
    isActive: true,
    sortOrder: 10
  },
  {
    id: 'cat-photography',
    name: 'Photo & Video',
    slug: 'photography',
    description: 'Toy / Wedding photo, family portrait, event video shooting',
    icon: 'Camera',
    isActive: true,
    sortOrder: 11
  },
  {
    id: 'cat-other',
    name: 'Other Assistance',
    slug: 'other',
    description: 'Handyman tasks, furniture assembly, custom errands',
    icon: 'Layers',
    isActive: true,
    sortOrder: 12
  }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    categoryId: 'cat-plumbing',
    title: 'Plumbing & Pipe Repair',
    slug: 'plumber-repair',
    description: 'Eliminate leaks, replace mixers, install sinks and repair drain pipes.',
    basePrice: 80,
    currency: 'TJS',
    rating: 4.9,
    reviewCount: 38,
    isActive: true
  },
  {
    id: 'srv-2',
    categoryId: 'cat-cleaning',
    title: 'Standard Apartment Cleaning',
    slug: 'apartment-cleaning',
    description: 'Thorough vacuuming, mopping, kitchen degreasing, and bathroom sanitizing.',
    basePrice: 150,
    currency: 'TJS',
    rating: 4.85,
    reviewCount: 64,
    isActive: true
  },
  {
    id: 'srv-3',
    categoryId: 'cat-cleaning',
    title: 'Deep Window & Carpet Wash',
    slug: 'deep-carpet-cleaning',
    description: 'Deep stain removal, window streak-free polish, and steam carpet freshening.',
    basePrice: 220,
    currency: 'TJS',
    rating: 4.92,
    reviewCount: 29,
    isActive: true
  },
  {
    id: 'srv-4',
    categoryId: 'cat-electrical',
    title: 'Chandelier & Socket Installation',
    slug: 'electrical-installation',
    description: 'Mount chandeliers, install modern wall sockets, switches and test wiring safely.',
    basePrice: 70,
    currency: 'TJS',
    rating: 4.95,
    reviewCount: 42,
    isActive: true
  },
  {
    id: 'srv-5',
    categoryId: 'cat-repair',
    title: 'Washing Machine Repair',
    slug: 'washing-machine-repair',
    description: 'Drum diagnostic, pump replacement, water drainage fixes for Samsung, LG, Indesit.',
    basePrice: 120,
    currency: 'TJS',
    rating: 4.88,
    reviewCount: 51,
    isActive: true
  },
  {
    id: 'srv-6',
    categoryId: 'cat-repair',
    title: 'Air Conditioner Refill & Cleaning',
    slug: 'air-conditioner-service',
    description: 'Freon refilling (R410/R22), high-pressure antibacterial filter steam wash.',
    basePrice: 180,
    currency: 'TJS',
    rating: 4.97,
    reviewCount: 89,
    isActive: true
  },
  {
    id: 'srv-7',
    categoryId: 'cat-moving',
    title: 'Apartment Move & Porter Help',
    slug: 'moving-porter-help',
    description: 'Professional movers for loading heavy furniture, appliances, and fragile boxes.',
    basePrice: 100,
    currency: 'TJS',
    rating: 4.9,
    reviewCount: 31,
    isActive: true
  },
  {
    id: 'srv-8',
    categoryId: 'cat-other',
    title: 'Furniture Assembly (IKEA / Local)',
    slug: 'furniture-assembly',
    description: 'Assemble wardrobes, beds, desks, kitchen cabinets cleanly and securely.',
    basePrice: 90,
    currency: 'TJS',
    rating: 4.93,
    reviewCount: 47,
    isActive: true
  },
  {
    id: 'srv-9',
    categoryId: 'cat-computer',
    title: 'Computer & Laptop Repair / Windows',
    slug: 'computer-laptop-repair',
    description: 'OS reinstallation, virus removal, SSD upgrade, thermal paste replacement.',
    basePrice: 110,
    currency: 'TJS',
    rating: 4.86,
    reviewCount: 26,
    isActive: true
  },
  {
    id: 'srv-10',
    categoryId: 'cat-car',
    title: 'Mobile Car Diagnostic & Battery Boost',
    slug: 'car-diagnostic-battery',
    description: 'OBD2 computer scan, emergency jump-start battery booster on-site.',
    basePrice: 60,
    currency: 'TJS',
    rating: 4.91,
    reviewCount: 19,
    isActive: true
  },
  {
    id: 'srv-11',
    categoryId: 'cat-photography',
    title: 'Family & Event Photo Session',
    slug: 'family-event-photo',
    description: 'Professional photographer with lighting for birthdays, nikoh/toyi or portraits.',
    basePrice: 350,
    currency: 'TJS',
    rating: 4.98,
    reviewCount: 22,
    isActive: true
  },
  {
    id: 'srv-12',
    categoryId: 'cat-delivery',
    title: 'Express City Courier & Market Run',
    slug: 'express-city-courier',
    description: 'Fast pickup from Mehrgon / Korvon / Panchshanbe bazaar and doorstep delivery.',
    basePrice: 40,
    currency: 'TJS',
    rating: 4.82,
    reviewCount: 54,
    isActive: true
  }
];

export const DEMO_USERS: User[] = [
  {
    id: 'usr_mahmud_khujand',
    telegramUserId: 107897662,
    firstName: 'Mahmud',
    lastName: 'Rahimov',
    username: 'mahmud_tj',
    phone: '+992927891234',
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    role: Role.USER,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    profile: {
      id: 'prof_1',
      userId: 'usr_mahmud_khujand',
      bio: 'Resident of Khujand, 18-mkr',
      city: 'Khujand',
      district: '18-mkr',
      language: 'tg'
    }
  },
  {
    id: 'usr_farrukh_dushanbe',
    telegramUserId: 987654321,
    firstName: 'Farrukh',
    lastName: 'Sharipov',
    username: 'farrukh_dsh',
    phone: '+992900112233',
    photoUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    role: Role.USER,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    profile: {
      id: 'prof_2',
      userId: 'usr_farrukh_dushanbe',
      bio: 'Living in Dushanbe, Sino district',
      city: 'Dushanbe',
      district: 'Sino',
      language: 'ru'
    }
  }
];
