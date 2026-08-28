import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { CATEGORIES, SERVICES, CITIES, DEMO_USERS } from './src/data/seedData';
import { RequestStatus, Role, ServiceRequest, Address, Favorite, NotificationItem, Review, RequestImage } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// In-Memory resilient database store with initial seed
interface DBState {
  users: Map<string, any>;
  categories: any[];
  services: any[];
  requests: Map<string, ServiceRequest>;
  addresses: Map<string, Address[]>;
  favorites: Map<string, Favorite[]>;
  notifications: Map<string, NotificationItem[]>;
  reviews: Map<string, Review>;
}

const db: DBState = {
  users: new Map(),
  categories: [...CATEGORIES],
  services: [...SERVICES],
  requests: new Map(),
  addresses: new Map(),
  favorites: new Map(),
  notifications: new Map(),
  reviews: new Map()
};

// Seed initial demo data
DEMO_USERS.forEach((u) => {
  db.users.set(u.id, u);
  db.addresses.set(u.id, [
    {
      id: `addr-${u.id}-1`,
      userId: u.id,
      name: 'Home',
      city: (u.profile?.city as any) || 'Khujand',
      district: u.profile?.district || '18-mkr',
      street: 'Lenin Street',
      house: '42',
      apartment: '15',
      notes: 'Near Somoni square, 3rd floor',
      isDefault: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);
  db.favorites.set(u.id, [
    {
      id: `fav-${u.id}-1`,
      userId: u.id,
      serviceId: 'srv-1',
      service: SERVICES.find((s) => s.id === 'srv-1'),
      createdAt: new Date().toISOString()
    }
  ]);
  db.notifications.set(u.id, [
    {
      id: `notif-${u.id}-1`,
      userId: u.id,
      type: 'SYSTEM',
      title: 'Welcome to Dastras!',
      body: 'Find trusted local masters for home cleaning, plumbing, repairs and more in Tajikistan.',
      createdAt: new Date().toISOString()
    }
  ]);
});

// Seed an initial demo request for User A (Mahmud)
const initialRequest1: ServiceRequest = {
  id: 'req-1024',
  requestNumber: 1024,
  userId: 'usr_mahmud_khujand',
  categoryId: 'cat-plumbing',
  category: CATEGORIES.find((c) => c.id === 'cat-plumbing'),
  serviceId: 'srv-1',
  service: SERVICES.find((s) => s.id === 'srv-1'),
  title: 'Fix leaking kitchen sink pipe',
  description: 'The cold water flexible hose under the kitchen sink is leaking continuously. Need a replacement pipe and master with tools.',
  status: RequestStatus.MATCHED,
  city: 'Khujand',
  district: '18-mkr',
  street: 'Lenin Street',
  house: '42',
  apartment: '15',
  addressNotes: 'Entrance code 245, 3rd floor',
  scheduledDate: 'ASAP',
  scheduledTime: 'Immediate',
  budgetMin: 80,
  budgetMax: 120,
  currency: 'TJS',
  contactName: 'Mahmud Rahimov',
  contactPhone: '+992927891234',
  images: [],
  createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  updatedAt: new Date().toISOString()
};

db.requests.set(initialRequest1.id, initialRequest1);

let requestCounter = 1025;

// Helper: Extract & verify authenticated user
function getAuthUser(req: Request): any | null {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;
  const token = authHeader.replace('Bearer ', '').trim();
  if (!token) return null;

  // Check if token matches a direct userId
  if (db.users.has(token)) {
    return db.users.get(token);
  }

  // Check by telegram user id
  for (const user of db.users.values()) {
    if (String(user.telegramUserId) === token || user.id === token) {
      return user;
    }
  }

  // Fallback to demo user if testing
  return db.users.get('usr_mahmud_khujand') || null;
}

// Telegram cryptographic validation
function verifyTelegramInitData(initData: string, botToken: string): boolean {
  if (!initData || !botToken) return true; // allow dev testing when token not configured
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    if (!hash) return false;
    params.delete('hash');

    const dataCheckArr: string[] = [];
    params.sort();
    params.forEach((val, key) => {
      dataCheckArr.push(`${key}=${val}`);
    });
    const dataCheckString = dataCheckArr.join('\n');

    const secretKey = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
    const calculatedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

    return calculatedHash === hash;
  } catch (err) {
    console.error('Error verifying telegram initData:', err);
    return false;
  }
}

// --- API ROUTES ---

// 1. Telegram Authentication
app.post('/api/auth/telegram', (req: Request, res: Response) => {
  try {
    const { initData, demoUserId, clientUser } = req.body;
    const botToken = process.env.TELEGRAM_BOT_TOKEN;

    if (demoUserId && db.users.has(demoUserId)) {
      const user = db.users.get(demoUserId);
      return res.json({ success: true, user, token: user.id });
    }

    if (initData && botToken) {
      const isValid = verifyTelegramInitData(initData, botToken);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid Telegram WebApp signature' });
      }
    }

    let parsedTelegramUser: any = null;
    if (initData) {
      try {
        const params = new URLSearchParams(initData);
        const userStr = params.get('user');
        if (userStr) {
          parsedTelegramUser = JSON.parse(userStr);
        }
      } catch (e) {
        // ignore parse error
      }
    }

    const tgUser = parsedTelegramUser || clientUser;

    if (tgUser && tgUser.id) {
      const tgId = tgUser.id;
      let existingUser: any = null;
      for (const u of db.users.values()) {
        if (u.telegramUserId === tgId) {
          existingUser = u;
          break;
        }
      }

      if (existingUser) {
        // Update user fields
        existingUser.firstName = tgUser.first_name || existingUser.firstName;
        existingUser.lastName = tgUser.last_name || existingUser.lastName;
        existingUser.username = tgUser.username || existingUser.username;
        if (tgUser.photo_url) existingUser.photoUrl = tgUser.photo_url;
        existingUser.updatedAt = new Date().toISOString();
        return res.json({ success: true, user: existingUser, token: existingUser.id });
      }

      // Create new User
      const newUserId = `usr_${tgId}`;
      const newUser = {
        id: newUserId,
        telegramUserId: tgId,
        firstName: tgUser.first_name || 'Customer',
        lastName: tgUser.last_name || '',
        username: tgUser.username || '',
        photoUrl: tgUser.photo_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        role: Role.USER,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        profile: {
          id: `prof_${newUserId}`,
          userId: newUserId,
          city: 'Dushanbe',
          language: tgUser.language_code || 'tg'
        }
      };

      db.users.set(newUserId, newUser);
      db.addresses.set(newUserId, []);
      db.favorites.set(newUserId, []);
      db.notifications.set(newUserId, [
        {
          id: `notif-${newUserId}-welcome`,
          userId: newUserId,
          type: 'SYSTEM',
          title: 'Welcome to Dastras!',
          body: 'Order trusted home repairs, cleaning and local services in Tajikistan.',
          createdAt: new Date().toISOString()
        }
      ]);

      return res.json({ success: true, user: newUser, token: newUser.id });
    }

    // Fallback default demo user
    const defaultUser = db.users.get('usr_mahmud_khujand');
    return res.json({ success: true, user: defaultUser, token: defaultUser.id });
  } catch (err: any) {
    console.error('Telegram auth error:', err);
    return res.status(500).json({ error: 'Failed to authenticate Telegram user' });
  }
});

// 2. Current User (/api/me)
app.get('/api/me', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.json({ user });
});

// Update Profile
app.patch('/api/me', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const { firstName, lastName, phone, city, language } = req.body;
  if (firstName) user.firstName = firstName;
  if (lastName !== undefined) user.lastName = lastName;
  if (phone !== undefined) user.phone = phone;
  if (!user.profile) {
    user.profile = { id: `prof_${user.id}`, userId: user.id, city: city || 'Dushanbe', language: language || 'en' };
  } else {
    if (city) user.profile.city = city;
    if (language) user.profile.language = language;
  }
  user.updatedAt = new Date().toISOString();
  db.users.set(user.id, user);
  return res.json({ success: true, user });
});

// 3. Categories
app.get('/api/categories', (req: Request, res: Response) => {
  res.json({ categories: db.categories });
});

// 4. Services
app.get('/api/services', (req: Request, res: Response) => {
  const { categoryId, city } = req.query;
  let list = db.services.map((s) => ({
    ...s,
    category: db.categories.find((c) => c.id === s.categoryId)
  }));

  if (categoryId) {
    list = list.filter((s) => s.categoryId === categoryId);
  }

  res.json({ services: list });
});

// 5. Search Services
app.get('/api/services/search', (req: Request, res: Response) => {
  const { q, categoryId, city, minPrice, maxPrice } = req.query;
  const query = (typeof q === 'string' ? q : '').trim().toLowerCase();

  let results = db.services.map((s) => ({
    ...s,
    category: db.categories.find((c) => c.id === s.categoryId)
  }));

  if (query) {
    results = results.filter((s) => {
      const matchTitle = s.title.toLowerCase().includes(query);
      const matchDesc = s.description.toLowerCase().includes(query);
      const matchCat = s.category?.name.toLowerCase().includes(query);
      return matchTitle || matchDesc || matchCat;
    });
  }

  if (categoryId && categoryId !== 'all') {
    results = results.filter((s) => s.categoryId === categoryId);
  }

  if (minPrice) {
    const min = parseFloat(minPrice as string);
    if (!isNaN(min)) results = results.filter((s) => s.basePrice >= min);
  }

  if (maxPrice) {
    const max = parseFloat(maxPrice as string);
    if (!isNaN(max)) results = results.filter((s) => s.basePrice <= max);
  }

  res.json({ results, total: results.length });
});

// 6. Locations
app.get('/api/locations', (req: Request, res: Response) => {
  res.json({ cities: CITIES });
});

// 7. Requests (User Isolated)
app.get('/api/requests', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { status } = req.query;
  const userRequests: ServiceRequest[] = [];

  for (const reqItem of db.requests.values()) {
    if (reqItem.userId === user.id) {
      if (!status || status === 'ALL' || reqItem.status === status) {
        userRequests.push({
          ...reqItem,
          category: db.categories.find((c) => c.id === reqItem.categoryId),
          service: reqItem.serviceId ? db.services.find((s) => s.id === reqItem.serviceId) : undefined,
          review: db.reviews.get(reqItem.id)
        });
      }
    }
  }

  // Sort latest first
  userRequests.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ requests: userRequests });
});

// 8. Create Service Request
app.post('/api/requests', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const {
    categoryId,
    serviceId,
    title,
    description,
    city,
    district,
    street,
    house,
    apartment,
    addressNotes,
    latitude,
    longitude,
    scheduledDate,
    scheduledTime,
    budgetMin,
    budgetMax,
    contactName,
    contactPhone,
    images
  } = req.body;

  if (!categoryId || !title || !description || !city) {
    return res.status(400).json({ error: 'Missing required request fields (categoryId, title, description, city)' });
  }

  const newRequestId = `req-${requestCounter++}`;
  const requestNumber = requestCounter - 1;

  const requestImages: RequestImage[] = Array.isArray(images)
    ? images.map((img: any, idx: number) => ({
        id: `img-${newRequestId}-${idx + 1}`,
        requestId: newRequestId,
        url: typeof img === 'string' ? img : img.url,
        createdAt: new Date().toISOString()
      }))
    : [];

  const newRequest: ServiceRequest = {
    id: newRequestId,
    requestNumber,
    userId: user.id,
    categoryId,
    category: db.categories.find((c) => c.id === categoryId),
    serviceId: serviceId || undefined,
    service: serviceId ? db.services.find((s) => s.id === serviceId) : undefined,
    title: title.trim(),
    description: description.trim(),
    status: RequestStatus.SUBMITTED,
    city: city || 'Dushanbe',
    district: district || '',
    street: street || '',
    house: house || '',
    apartment: apartment || '',
    addressNotes: addressNotes || '',
    latitude: latitude || undefined,
    longitude: longitude || undefined,
    scheduledDate: scheduledDate || 'ASAP',
    scheduledTime: scheduledTime || 'As soon as possible',
    budgetMin: budgetMin ? parseFloat(budgetMin) : undefined,
    budgetMax: budgetMax ? parseFloat(budgetMax) : undefined,
    currency: 'TJS',
    contactName: contactName || `${user.firstName} ${user.lastName || ''}`.trim(),
    contactPhone: contactPhone || user.phone || '',
    images: requestImages,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.requests.set(newRequestId, newRequest);

  // Add Notification for User
  const userNotifs = db.notifications.get(user.id) || [];
  userNotifs.unshift({
    id: `notif-${Date.now()}`,
    userId: user.id,
    type: 'REQUEST_SUBMITTED',
    title: `Request #${requestNumber} Created`,
    body: `Your request "${title}" has been submitted. Masters in ${city} are being notified.`,
    requestId: newRequestId,
    createdAt: new Date().toISOString()
  });
  db.notifications.set(user.id, userNotifs);

  res.status(201).json({ success: true, request: newRequest });
});

// 9. Get Single Request Details (Strict Ownership Check)
app.get('/api/requests/:id', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const requestId = req.params.id;
  const request = db.requests.get(requestId);

  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  // Security check: only the owner or an admin can access
  if (request.userId !== user.id && user.role !== Role.ADMIN) {
    return res.status(403).json({ error: 'Access Denied: You do not own this request' });
  }

  const detailedRequest = {
    ...request,
    category: db.categories.find((c) => c.id === request.categoryId),
    service: request.serviceId ? db.services.find((s) => s.id === request.serviceId) : undefined,
    review: db.reviews.get(request.id)
  };

  res.json({ request: detailedRequest });
});

// 10. Advance / Update Status (Demo Simulator & Updates)
app.patch('/api/requests/:id', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const requestId = req.params.id;
  const request = db.requests.get(requestId);

  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.userId !== user.id && user.role !== Role.ADMIN) {
    return res.status(403).json({ error: 'Access Denied' });
  }

  const { status, scheduledDate, scheduledTime, description } = req.body;

  if (status && Object.values(RequestStatus).includes(status)) {
    request.status = status;
    request.updatedAt = new Date().toISOString();

    // Trigger status notification
    const userNotifs = db.notifications.get(user.id) || [];
    userNotifs.unshift({
      id: `notif-stat-${Date.now()}`,
      userId: user.id,
      type: 'STATUS_UPDATED',
      title: `Status Updated: ${status}`,
      body: `Request #${request.requestNumber} status changed to ${status}.`,
      requestId: request.id,
      createdAt: new Date().toISOString()
    });
    db.notifications.set(user.id, userNotifs);
  }

  if (scheduledDate) request.scheduledDate = scheduledDate;
  if (scheduledTime) request.scheduledTime = scheduledTime;
  if (description) request.description = description;

  db.requests.set(requestId, request);

  res.json({
    success: true,
    request: {
      ...request,
      category: db.categories.find((c) => c.id === request.categoryId),
      service: request.serviceId ? db.services.find((s) => s.id === request.serviceId) : undefined,
      review: db.reviews.get(request.id)
    }
  });
});

// 11. Cancel Request
app.post('/api/requests/:id/cancel', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const requestId = req.params.id;
  const request = db.requests.get(requestId);

  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.userId !== user.id && user.role !== Role.ADMIN) {
    return res.status(403).json({ error: 'Access Denied' });
  }

  if (request.status === RequestStatus.COMPLETED) {
    return res.status(400).json({ error: 'Cannot cancel a completed request' });
  }

  request.status = RequestStatus.CANCELLED;
  request.updatedAt = new Date().toISOString();
  db.requests.set(requestId, request);

  const userNotifs = db.notifications.get(user.id) || [];
  userNotifs.unshift({
    id: `notif-cancel-${Date.now()}`,
    userId: user.id,
    type: 'STATUS_UPDATED',
    title: `Request #${request.requestNumber} Cancelled`,
    body: `Your request "${request.title}" has been cancelled.`,
    requestId: request.id,
    createdAt: new Date().toISOString()
  });
  db.notifications.set(user.id, userNotifs);

  res.json({ success: true, request });
});

// 12. Submit Review
app.post('/api/requests/:id/review', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const requestId = req.params.id;
  const request = db.requests.get(requestId);

  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.userId !== user.id) {
    return res.status(403).json({ error: 'Access Denied: Only the owner can review this request' });
  }

  if (request.status !== RequestStatus.COMPLETED) {
    return res.status(400).json({ error: 'You can only review completed requests' });
  }

  if (db.reviews.has(requestId)) {
    return res.status(400).json({ error: 'A review has already been submitted for this request' });
  }

  const { rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  const review: Review = {
    id: `rev-${requestId}`,
    requestId,
    userId: user.id,
    user: {
      firstName: user.firstName,
      lastName: user.lastName,
      photoUrl: user.photoUrl
    },
    rating: Math.round(rating),
    comment: comment ? comment.trim() : '',
    createdAt: new Date().toISOString()
  };

  db.reviews.set(requestId, review);

  res.json({ success: true, review });
});

// 13. Notifications
app.get('/api/notifications', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const list = db.notifications.get(user.id) || [];
  res.json({ notifications: list });
});

app.post('/api/notifications/:id/read', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const notifId = req.params.id;
  const list = db.notifications.get(user.id) || [];
  const target = list.find((n) => n.id === notifId);
  if (target) {
    target.readAt = new Date().toISOString();
  }

  res.json({ success: true });
});

// 14. Saved Addresses
app.get('/api/addresses', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const list = db.addresses.get(user.id) || [];
  res.json({ addresses: list });
});

app.post('/api/addresses', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { name, city, district, street, house, apartment, notes, isDefault } = req.body;
  if (!name || !city || !street || !house) {
    return res.status(400).json({ error: 'Name, City, Street, and House are required' });
  }

  const list = db.addresses.get(user.id) || [];

  if (isDefault) {
    list.forEach((a) => (a.isDefault = false));
  }

  const newAddress: Address = {
    id: `addr-${Date.now()}`,
    userId: user.id,
    name: name.trim(),
    city,
    district: district || '',
    street: street.trim(),
    house: house.trim(),
    apartment: apartment || '',
    notes: notes || '',
    isDefault: isDefault || list.length === 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  list.push(newAddress);
  db.addresses.set(user.id, list);

  res.status(201).json({ success: true, address: newAddress });
});

app.delete('/api/addresses/:id', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const addrId = req.params.id;
  let list = db.addresses.get(user.id) || [];
  list = list.filter((a) => a.id !== addrId);
  db.addresses.set(user.id, list);

  res.json({ success: true });
});

// 15. Saved Favorites
app.get('/api/favorites', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const list = db.favorites.get(user.id) || [];
  const detailed = list.map((f) => ({
    ...f,
    service: db.services.find((s) => s.id === f.serviceId)
  }));

  res.json({ favorites: detailed });
});

app.post('/api/favorites', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { serviceId } = req.body;
  if (!serviceId) {
    return res.status(400).json({ error: 'serviceId is required' });
  }

  const list = db.favorites.get(user.id) || [];
  if (!list.some((f) => f.serviceId === serviceId)) {
    const newFav: Favorite = {
      id: `fav-${Date.now()}`,
      userId: user.id,
      serviceId,
      service: db.services.find((s) => s.id === serviceId),
      createdAt: new Date().toISOString()
    };
    list.push(newFav);
    db.favorites.set(user.id, list);
  }

  res.json({ success: true });
});

app.delete('/api/favorites/:serviceId', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const serviceId = req.params.serviceId;
  let list = db.favorites.get(user.id) || [];
  list = list.filter((f) => f.serviceId !== serviceId && f.id !== serviceId);
  db.favorites.set(user.id, list);

  res.json({ success: true });
});

// 16. Photo Upload
app.post('/api/upload', (req: Request, res: Response) => {
  const { dataUrl, filename, mimeType } = req.body;

  if (!dataUrl) {
    return res.status(400).json({ error: 'Missing image data' });
  }

  // Validate mime type
  const allowedMime = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (mimeType && !allowedMime.includes(mimeType.toLowerCase())) {
    return res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported' });
  }

  // In standard web app, return dataUrl or secure static asset path
  res.json({
    success: true,
    url: dataUrl,
    size: Math.round(dataUrl.length * 0.75),
    mimeType: mimeType || 'image/jpeg'
  });
});

// 17. Telegram Bot Webhook Integration
app.post('/api/bot/webhook', (req: Request, res: Response) => {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'https://ai.studio';
  const update = req.body;

  if (update && update.message && update.message.text) {
    const text = update.message.text.trim();
    const chatId = update.message.chat.id;

    // Build response message and Telegram WebApp inline button
    let replyText = 'Welcome to Dastras — Tajikistan Local Services Marketplace!';
    if (text.startsWith('/start')) {
      replyText = '👋 Салом! Welcome to Dastras.\n\nFind verified plumbers, cleaners, electricians, and home masters in Dushanbe, Khujand, and across Tajikistan.\n\nTap below to open the Mini App:';
    } else if (text.startsWith('/requests')) {
      replyText = '📋 Open the Mini App to view and track your active service requests:';
    } else if (text.startsWith('/help')) {
      replyText = 'ℹ️ Dastras connects you with verified local masters in Tajikistan.\n\nNeed assistance? Contact support or open the Mini App:';
    }

    // In a real bot, we would call https://api.telegram.org/bot<TOKEN>/sendMessage
    return res.json({
      ok: true,
      action: 'sendMessage',
      chatId,
      text: replyText,
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '🚀 OPEN APP',
              web_app: { url: appUrl }
            }
          ]
        ]
      }
    });
  }

  res.json({ ok: true });
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: new Date().toISOString(), platform: 'Dastras Tajikistan' });
});

// Vite Middleware & Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dastras Tajikistan Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
