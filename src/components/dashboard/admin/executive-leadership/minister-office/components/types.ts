export interface Stat {
  id?: string;
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  trend: string;
  trendValue: number;
  subtitle?: string;
  progress?: number;
  target?: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

export interface CreateStatInput {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  color: string;
  trend: string;
  trendValue: number;
  progress?: number;
  target?: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

export interface UpdateStatInput extends CreateStatInput {
  id: string;
}

export interface DeleteStatInput {
  id: string;
}

// أنواع الأنشطة
export interface ActivityItem {
  id?: string;
  type: string;
  title: string;
  time: string;
  priority: string;
  createdAt: string;
  status?: 'pending' | 'in-progress' | 'completed' | 'urgent' | 'overdue' | 'cancelled';
  description?: string;
  assignee?: string;
  category?: string;
  attachments?: number;
  comments?: number;

  // خصائص واقعية إضافية
  dueDate?: string;
  progress?: number;
  department?: string;
  confidentiality?: 'public' | 'internal' | 'confidential' | 'restricted';
  relatedItems?: RelatedItem[];
  tags?: string[];
  assignedBy?: string;
  estimatedHours?: number;
  actualHours?: number;
  priorityLevel?: 1 | 2 | 3 | 4 | 5;
  isRecurring?: boolean;
  recurringPattern?: string;
  notifications?: NotificationSetting[];
  dependencies?: string[];
  blockers?: string[];
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
  impact?: string;
  stakeholder?: string[];
}

export interface RelatedItem {
  id: string;
  type: string;
  title: string;
  reference: string;
}

export interface NotificationSetting {
  type: 'email' | 'sms' | 'push' | 'in-app';
  enabled: boolean;
  timing: string;
}

export interface RecentActivitiesProps {
  className?: string;
  compact?: boolean;
  showActions?: boolean;
}

// ثوابت الأنشطة
export const ACTIVITY_TYPES = {
  CORRESPONDENCE: 'مراسلة واردة',
  DECISION: 'قرار صادر',
  MEETING: 'اجتماع',
  TASK: 'مهمة مكتملة',
  ALERT: 'تنبيه أمني'
} as const;

export const PRIORITY_LEVELS = {
  URGENT: 'عاجل',
  HIGH: 'عالي',
  MEDIUM: 'متوسط',
  LOW: 'منخفض'
} as const;

export const STATUS_TYPES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  URGENT: 'urgent',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled'
} as const;

export const CONFIDENTIALITY_LEVELS = {
  PUBLIC: 'public',
  INTERNAL: 'internal',
  CONFIDENTIAL: 'confidential',
  RESTRICTED: 'restricted'
} as const;

export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
} as const;

export const NOTIFICATION_TYPES = {
  EMAIL: 'email',
  SMS: 'sms',
  PUSH: 'push',
  IN_APP: 'in-app'
} as const;
