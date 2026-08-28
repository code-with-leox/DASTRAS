import { Category, Service, ServiceRequest, Address, Favorite, NotificationItem, Review, CityLocation, User, RequestStatus } from '../types';

let currentAuthToken: string = 'usr_mahmud_khujand';

export function setApiAuthToken(token: string) {
  currentAuthToken = token;
}

export function getApiAuthToken(): string {
  return currentAuthToken;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>)
  };

  if (currentAuthToken) {
    headers['Authorization'] = `Bearer ${currentAuthToken}`;
  }

  const response = await fetch(endpoint, {
    ...options,
    headers
  });

  if (!response.ok) {
    let errMsg = `Request failed with status ${response.status}`;
    try {
      const errData = await response.json();
      if (errData.error) errMsg = errData.error;
    } catch {
      // ignore
    }
    throw new Error(errMsg);
  }

  return response.json();
}

export const api = {
  // Auth
  authTelegram: async (payload: { initData?: string; demoUserId?: string; clientUser?: any }) => {
    return request<{ success: boolean; user: User; token: string }>('/api/auth/telegram', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  getMe: async () => {
    return request<{ user: User }>('/api/me');
  },

  updateProfile: async (data: { firstName?: string; lastName?: string; phone?: string; city?: string; language?: string }) => {
    return request<{ success: boolean; user: User }>('/api/me', {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  },

  // Categories & Services
  getCategories: async () => {
    return request<{ categories: Category[] }>('/api/categories');
  },

  getServices: async (categoryId?: string, city?: string) => {
    const params = new URLSearchParams();
    if (categoryId) params.append('categoryId', categoryId);
    if (city) params.append('city', city);
    const query = params.toString() ? `?${params.toString()}` : '';
    return request<{ services: Service[] }>(`/api/services${query}`);
  },

  searchServices: async (params: { q?: string; categoryId?: string; city?: string; minPrice?: number; maxPrice?: number }) => {
    const queryParams = new URLSearchParams();
    if (params.q) queryParams.append('q', params.q);
    if (params.categoryId) queryParams.append('categoryId', params.categoryId);
    if (params.city) queryParams.append('city', params.city);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());
    return request<{ results: Service[]; total: number }>(`/api/services/search?${queryParams.toString()}`);
  },

  getLocations: async () => {
    return request<{ cities: CityLocation[] }>('/api/locations');
  },

  // Requests
  getRequests: async (status?: string) => {
    const query = status ? `?status=${status}` : '';
    return request<{ requests: ServiceRequest[] }>(`/api/requests${query}`);
  },

  getRequestById: async (id: string) => {
    return request<{ request: ServiceRequest }>(`/api/requests/${id}`);
  },

  createRequest: async (data: Partial<ServiceRequest> & { images?: string[] }) => {
    return request<{ success: boolean; request: ServiceRequest }>('/api/requests', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  updateRequest: async (id: string, data: Partial<ServiceRequest>) => {
    return request<{ success: boolean; request: ServiceRequest }>(`/api/requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  },

  updateRequestStatus: async (id: string, status: RequestStatus) => {
    return request<{ success: boolean; request: ServiceRequest }>(`/api/requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  cancelRequest: async (id: string) => {
    return request<{ success: boolean; request: ServiceRequest }>(`/api/requests/${id}/cancel`, {
      method: 'POST'
    });
  },

  submitReview: async (requestId: string, rating: number, comment?: string) => {
    return request<{ success: boolean; review: Review }>(`/api/requests/${requestId}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment })
    });
  },

  createReview: async (requestId: string, rating: number, comment?: string) => {
    return request<{ success: boolean; review: Review }>(`/api/requests/${requestId}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment })
    });
  },

  // Notifications
  getNotifications: async () => {
    return request<{ notifications: NotificationItem[] }>('/api/notifications');
  },

  markNotificationRead: async (id: string) => {
    return request<{ success: boolean }>(`/api/notifications/${id}/read`, {
      method: 'POST'
    });
  },

  // Addresses
  getAddresses: async () => {
    return request<{ addresses: Address[] }>('/api/addresses');
  },

  addAddress: async (data: Omit<Address, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    return request<{ success: boolean; address: Address }>('/api/addresses', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  createAddress: async (data: Omit<Address, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    return request<{ success: boolean; address: Address }>('/api/addresses', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  deleteAddress: async (id: string) => {
    return request<{ success: boolean }>(`/api/addresses/${id}`, {
      method: 'DELETE'
    });
  },

  // Favorites
  getFavorites: async () => {
    return request<{ favorites: Favorite[] }>('/api/favorites');
  },

  addFavorite: async (serviceId: string) => {
    return request<{ success: boolean }>('/api/favorites', {
      method: 'POST',
      body: JSON.stringify({ serviceId })
    });
  },

  removeFavorite: async (serviceId: string) => {
    return request<{ success: boolean }>(`/api/favorites/${serviceId}`, {
      method: 'DELETE'
    });
  },

  // Upload image
  uploadImage: async (dataUrl: string, mimeType?: string) => {
    return request<{ success: boolean; url: string; size: number; mimeType: string }>('/api/upload', {
      method: 'POST',
      body: JSON.stringify({ dataUrl, mimeType })
    });
  }
};
