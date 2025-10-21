// API client for predictive alerts - to be used in client components
// This replaces the direct Prisma service calls to avoid browser environment issues

import { PredictiveAlert, AlertFilters, AlertStats } from '@/types/predictive-alerts';

const API_BASE_URL = '/api/predictive-alerts';

class PredictiveAlertsApi {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'خطأ في الخادم' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async getAllAlerts(filters?: AlertFilters): Promise<{ alerts: PredictiveAlert[]; stats: AlertStats }> {
    const params = new URLSearchParams();

    if (filters?.priority && filters.priority !== 'all') params.append('priority', filters.priority);
    if (filters?.type && filters.type !== 'all') params.append('type', filters.type);
    if (filters?.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);

    const queryString = params.toString();
    const endpoint = queryString ? `?${queryString}` : '';

    return this.request<{ alerts: PredictiveAlert[]; stats: AlertStats }>(endpoint);
  }

  async getAlertById(id: string): Promise<PredictiveAlert> {
    return this.request<PredictiveAlert>(`/${id}`);
  }

  async createAlert(alertData: Omit<PredictiveAlert, 'id' | 'createdAt' | 'updatedAt'>): Promise<PredictiveAlert> {
    return this.request<PredictiveAlert>('', {
      method: 'POST',
      body: JSON.stringify(alertData),
    });
  }

  async updateAlert(data: { id: string } & Partial<Omit<PredictiveAlert, 'id' | 'createdAt' | 'updatedAt'>>): Promise<PredictiveAlert> {
    return this.request<PredictiveAlert>(`/${data.id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async updateAlertStatus(id: string, status: string): Promise<PredictiveAlert> {
    return this.request<PredictiveAlert>(`/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteAlert(id: string): Promise<void> {
    return this.request<void>(`/${id}`, {
      method: 'DELETE',
    });
  }

  async searchAlerts(query: string): Promise<PredictiveAlert[]> {
    return this.request<{ alerts: PredictiveAlert[] }>(`/search?q=${encodeURIComponent(query)}`)
      .then(result => result.alerts);
  }
}

export const predictiveAlertsApi = new PredictiveAlertsApi();
export default predictiveAlertsApi;
