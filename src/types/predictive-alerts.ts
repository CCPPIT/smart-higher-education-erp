// أنواع البيانات للتنبيهات الاستباقية
// تحدد هيكل البيانات المستخدم في التطبيق

// نوع البيانات لإنشاء تنبيه جديد
export interface CreatePredictiveAlertInput {
  title: string;
  description: string;
  type: 'risk' | 'opportunity' | 'warning' | 'info';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'acknowledged' | 'resolved' | 'dismissed';
  predictedDate: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  affectedArea: string;
  recommendedAction: string;
  aiGenerated: boolean;
  category: string;
  scheduledFor?: string;
}

// أنواع البيانات للتنبيهات الاستباقية
// تحدد هيكل البيانات المستخدم في التطبيق

export interface PredictiveAlert {
  id: string;
  title: string;
  description: string;
  type: 'risk' | 'opportunity' | 'warning' | 'info';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'acknowledged' | 'resolved' | 'dismissed';
  predictedDate: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  affectedArea: string;
  recommendedAction: string;
  aiGenerated: boolean;
  createdAt: string;
  updatedAt: string;
  scheduledFor?: string;
  notificationSent: boolean;
  category: string;
}

// أنواع الفلترة والتصنيف
export interface AlertFilters {
  priority?: string;
  type?: string;
  status?: string;
  search?: string;
  dateRange?: {
    start?: string;
    end?: string;
  };
  category?: string;
}

// إحصائيات التنبيهات
export interface AlertStats {
  total: number;
  active: number;
  acknowledged: number;
  resolved: number;
  critical: number;
  // يمكن إضافة الخصائص الإضافية لاحقاً حسب الحاجة
  // byPriority?: Record<string, number>;
  // byType?: Record<string, number>;
  // byStatus?: Record<string, number>;
}

// أنواع التنبيهات المتاحة
export const ALERT_TYPES = {
  risk: 'مخاطر',
  opportunity: 'فرص',
  warning: 'تحذير',
  info: 'معلومات'
} as const;

export const ALERT_PRIORITIES = {
  critical: 'حرجة',
  high: 'عالية',
  medium: 'متوسطة',
  low: 'منخفضة'
} as const;

export const ALERT_STATUSES = {
  active: 'نشطة',
  acknowledged: 'معترف بها',
  resolved: 'محلولة',
  dismissed: 'ملغاة'
} as const;

export const ALERT_IMPACTS = {
  critical: 'حرج',
  high: 'عالي',
  medium: 'متوسط',
  low: 'منخفض'
} as const;

// فئات التنبيهات الشائعة في التعليم العالي
export const ALERT_CATEGORIES = [
  'تطوير تقني',
  'تحسين عمليات',
  'تقارير مالية',
  'أداء تقني',
  'صيانة',
  'شراكات دولية',
  'بحث علمي',
  'تطوير مناهج',
  'جودة التعليم',
  'الموارد البشرية',
  'البنية التحتية',
  'الأمان والحماية',
  'الامتثال التنظيمي',
  'الابتكار والتطوير'
] as const;
