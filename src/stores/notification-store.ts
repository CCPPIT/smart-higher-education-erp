import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Notification, NotificationFilters } from '@/types/notification';

interface NotificationStore {
  notifications: Notification[];
  isLoading: boolean;
  error: string | null;
  filters: NotificationFilters;

  setNotifications: (notifications: Notification[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<NotificationFilters>) => void;
  addNotification: (notification: Notification) => void;
  updateNotification: (id: string, notification: Notification) => void;
  deleteNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  getUnreadCount: () => number;
  getNotificationsByStatus: (status: Notification['status'] | 'all') => Notification[];
}

const initialFilters: NotificationFilters = {
  searchTerm: '',
  type: 'all',
  priority: 'all',
  status: 'all',
  category: 'all',
  targetAudience: 'all',
  dateRange: {},
};

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: [],
      isLoading: false,
      error: null,
      filters: initialFilters,

      setNotifications: (notifications) => set({ notifications }),

      setLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error }),

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
        })),

      updateNotification: (id, updatedNotification) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? updatedNotification : n
          ),
        })),

      deleteNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true, status: 'read' as const } : n
          ),
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({
            ...n,
            isRead: true,
            status: 'read' as const,
          })),
        })),

      getUnreadCount: () =>
        get().notifications.filter((n) => !n.isRead).length,

      getNotificationsByStatus: (status) => {
        const { notifications } = get();
        if (status === 'all') return notifications;
        return notifications.filter((n) => n.status === status);
      },
    }),
    {
      name: 'notification-store',
      partialize: (state) => ({
        notifications: state.notifications,
        filters: state.filters,
      }),
    }
  )
);
