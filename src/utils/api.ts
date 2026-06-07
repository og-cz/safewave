export interface UserSession {
  id: number;
  email: string;
  fullName: string;
  birthday?: string;
  location?: string;
  phone?: string;
}

export interface FloodReport {
  id: number;
  title: string;
  district: string;
  water_level: number;
  residence_affected: number;
  homes_affected: number;
  created_at: string;
}

export interface EvacCenter {
  id: number;
  name: string;
  barangay: string;
  distance: string;
  capacity_max: number;
  capacity_current: number;
  is_recommended: boolean;
  status: string;
}

export interface AlertNotification {
  id: number;
  type: 'critical' | 'warning' | 'info';
  message: string;
  created_at: string;
}

const TOKEN_KEY = 'safewave_session_token';
const USER_KEY = 'safewave_user_info';

// Helper to determine API URL
// In Netlify Dev, /api/... is proxied directly. On production, it is routed to functions.
// We can use relative path '/api' which works in both.
const API_BASE = '/api';

async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = new Headers(options.headers || {});
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${res.status}`);
  }

  // Handle empty responses
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  // Authentication
  async signup(email: string, password: string, fullName: string) {
    const data = await fetchApi('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName })
    });
    if (data.token && data.user) {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    }
    return data;
  },

  async login(email: string, password: string) {
    const data = await fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (data.token && data.user) {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    }
    return data;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser(): UserSession | null {
    const user = localStorage.getItem(USER_KEY);
    if (!user) return null;
    try {
      return JSON.parse(user);
    } catch {
      return null;
    }
  },

  // User Profile
  async getProfile(): Promise<UserSession> {
    const profile = await fetchApi('/user/profile');
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
    return profile;
  },

  async updateProfile(profileData: {
    fullName?: string;
    birthday?: string;
    location?: string;
    phone?: string;
    password?: string;
  }): Promise<UserSession> {
    const data = await fetchApi('/user/profile', {
      method: 'POST',
      body: JSON.stringify(profileData)
    });
    if (data.user) {
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    }
    return data.user || data;
  },

  // Flood Reports
  async getFloodReports(): Promise<FloodReport[]> {
    return fetchApi('/flood-reports');
  },

  async createFloodReport(report: Omit<FloodReport, 'id' | 'created_at'>): Promise<FloodReport> {
    const payload = {
      title: report.title,
      district: report.district,
      waterLevel: report.water_level,
      water_level: report.water_level,
      residenceAffected: report.residence_affected,
      residence_affected: report.residence_affected,
      homesAffected: report.homes_affected,
      homes_affected: report.homes_affected
    };
    return fetchApi('/flood-reports', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  // Evacuation Centers
  async getEvacCenters(): Promise<EvacCenter[]> {
    return fetchApi('/evac-centers');
  },

  async updateEvacCapacity(id: number, capacityCurrent: number): Promise<EvacCenter> {
    return fetchApi('/evac-centers', {
      method: 'POST',
      body: JSON.stringify({ id, capacityCurrent })
    });
  },

  // Alerts
  async getAlerts(): Promise<AlertNotification[]> {
    return fetchApi('/alerts');
  }
};
