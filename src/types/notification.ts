export type NotificationType = 'info' | 'success' | 'warning' | 'error' | 'update';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'critical';
export type NotificationStatus = 'active' | 'read' | 'archived' | 'dismissed';
export type NotificationCategory = 'system' | 'academic' | 'administrative' | 'financial' | 'technical';
export type NotificationTargetAudience = 'all' | 'students' | 'teachers' | 'admins' | 'parents';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  status: NotificationStatus;
  category: NotificationCategory;
  targetAudience: NotificationTargetAudience;
  isRead: boolean;
  isPersistent: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  metadata?: {
    tags?: string[];
    actionUrl?: string;
    relatedEntityId?: string;
    [key: string]: any;
  };
}

export interface NotificationFilters {
  searchTerm?: string;
  type?: string;
  priority?: string;
  status?: string;
  category?: string;
  targetAudience?: string;
  dateRange?: {
    from?: string;
    to?: string;
  };
}
