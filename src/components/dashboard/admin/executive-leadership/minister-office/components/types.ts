import React from 'react';

export interface Stat {
  id?: string;
  title: string;
  value: string;
  icon: React.FC<{ className?: string }>;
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

// تعريف أنواع البيانات للقرارات
export interface Decision {
  id: string;                          // معرف فريد للقرار
  title: string;                       // عنوان القرار
  description: string;                 // وصف مفصل للقرار
  decisionNumber: string;              // رقم القرار الرسمي
  decisionType: 'administrative' | 'financial' | 'academic' | 'policy'; // نوع القرار
  priority: 'low' | 'medium' | 'high' | 'urgent'; // أولوية القرار
  status: 'draft' | 'review' | 'approved' | 'implemented' | 'cancelled'; // حالة القرار
  budget?: number;                     // ميزانية القرار (اختيارية)
  implementationDate?: Date;         // تاريخ التنفيذ (اختياري)
  approvedBy?: string;                 // الجهة المعتمدة (اختيارية)
  approvedAt?: string;                 // تاريخ الاعتماد (اختياري)
  createdAt: string;                   // تاريخ الإنشاء
  updatedAt: string;                   // تاريخ آخر تحديث
}

// تعريف أنواع الإحصائيات للقرارات
export interface DecisionStats {
  total: number;        // إجمالي عدد القرارات
  draft: number;        // عدد القرارات في المسودة
  review: number;       // عدد القرارات قيد المراجعة
  approved: number;     // عدد القرارات المعتمدة
  implemented: number;  // عدد القرارات المنفذة
  cancelled: number;    // عدد القرارات الملغاة
  budget: number;       // إجمالي الميزانية المخصصة
}

// تعريف خصائص مكون لوحة تحكم القرارات
export interface DecisionDashboardProps {
  className?: string; // كلاس CSS اختياري للتخصيص
}

// تعريف أنواع البيانات للنماذج
export interface CreateDecisionData {
  title: string;
  description: string;
  decisionType: 'administrative' | 'financial' | 'academic' | 'policy';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  decisionNumber: string;
  budget?: number;
  implementationDate?: Date;
}

export interface UpdateDecisionData {
  id: string;
  data: {
    title?: string;
    description?: string;
    decisionType?: 'administrative' | 'financial' | 'academic' | 'policy';
    priority?: 'low' | 'medium' | 'high' | 'urgent';
    decisionNumber?: string;
    budget?: number;
    implementationDate?: Date;
  };
}

// تعريف أنواع الاستعلامات
export interface GetDecisionsQuery {
  limit?: number;
  offset?: number;
  status?: string;
  type?: string;
  priority?: string;
  search?: string;
}

// تعريف أنواع الاستجابات
export interface GetDecisionsResponse {
  decisions: Decision[];
  total: number;
  hasMore: boolean;
}

export interface GetDecisionStatsResponse {
  stats: DecisionStats;
}

// تعريف أنواع الأخطاء
export interface DecisionError {
  message: string;
  code?: string;
  details?: any;
}

// تعريف أنواع النجاح
export interface DecisionSuccess {
  message: string;
  decision?: Decision;
}

// ثوابت للأنواع والحالات
export const DECISION_TYPES = {
  ADMINISTRATIVE: 'administrative',
  FINANCIAL: 'financial',
  ACADEMIC: 'academic',
  POLICY: 'policy'
} as const;

export const DECISION_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const;

export const DECISION_STATUSES = {
  DRAFT: 'draft',
  REVIEW: 'review',
  APPROVED: 'approved',
  IMPLEMENTED: 'implemented',
  CANCELLED: 'cancelled'
} as const;

// أنواع نظام التصديق الرقمي
export interface DigitalSignature {
  id: string;
  decisionId: string;
  signerId: string;
  signerName: string;
  signerTitle: string;
  signatureType: 'electronic' | 'biometric' | 'certificate';
  signatureData: string; // Base64 encoded signature image or certificate
  timestamp: string;
  ipAddress: string;
  deviceInfo: string;
  isVerified: boolean;
  verificationMethod: 'otp' | 'biometric' | 'certificate' | 'password';
  status: 'pending' | 'signed' | 'rejected' | 'expired';

  // خصائص إضافية للتوقيعات المتقدمة
  hashValue?: string; // قيمة الهاشتاج للتحقق من التوقيع
  certificateAuthority?: string; // جهة إصدار الشهادة الرقمية
  validityPeriod?: string; // فترة صلاحية التوقيع
  blockchainTransactionId?: string; // معرف المعاملة في البلوكشين
  location?: string; // موقع التوقيع الجغرافي
  witnessInfo?: string; // معلومات الشهود الرقميين
  documentVersion?: string; // إصدار الوثيقة الموقعة
  securityLevel?: 'basic' | 'standard' | 'high' | 'maximum'; // مستوى الأمان المطبق
  encryptionAlgorithm?: string; // خوارزمية التشفير المستخدمة
  auditTrail?: string; // سجل التدقيق للتوقيع
}

// أنواع نظام إدارة المهام المرتبطة بالقرارات
export interface DecisionTask {
  id: string;
  decisionId: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName: string;
  department: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled';
  dueDate: string;
  completedAt?: string;
  progress: number;
  dependencies: string[]; // IDs of other tasks this task depends on
  attachments: TaskAttachment[];
  comments: TaskComment[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface TaskComment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: string;
  attachments: string[];
}

// أنواع نظام التتبع والمراقبة
export interface DecisionTracking {
  id: string;
  decisionId: string;
  action: 'created' | 'updated' | 'approved' | 'rejected' | 'implemented' | 'cancelled' | 'signed';
  performedBy: string;
  performedByName: string;
  timestamp: string;
  details: string;
  ipAddress: string;
  deviceInfo: string;
  previousStatus?: string;
  newStatus?: string;
  metadata?: any;
}

export interface DecisionMetrics {
  decisionId: string;
  views: number;
  downloads: number;
  shares: number;
  comments: number;
  averageRating: number;
  implementationProgress: number;
  stakeholderSatisfaction: number;
  lastAccessed: string;
  accessHistory: AccessRecord[];
}

export interface AccessRecord {
  timestamp: string;
  userId: string;
  userName: string;
  action: 'view' | 'download' | 'share' | 'comment';
  ipAddress: string;
}

// أنواع نظام التقارير المتقدمة
export interface DecisionReport {
  id: string;
  title: string;
  type: 'summary' | 'detailed' | 'analytics' | 'performance' | 'compliance';
  dateRange: {
    start: string;
    end: string;
  };
  filters: ReportFilter[];
  generatedBy: string;
  generatedAt: string;
  status: 'generating' | 'completed' | 'failed';
  downloadUrl?: string;
  data: any;
}

export interface ReportFilter {
  field: string;
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'between' | 'in';
  value: any;
}

// أنواع نظام التنبيهات الذكية
export interface SmartNotification {
  id: string;
  decisionId: string;
  type: 'deadline' | 'status_change' | 'approval_required' | 'implementation_due' | 'stakeholder_update';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  recipients: string[]; // User IDs
  scheduledFor: string;
  sentAt?: string;
  status: 'scheduled' | 'sent' | 'cancelled';
  conditions: NotificationCondition[];
}

export interface NotificationCondition {
  field: string;
  operator: 'equals' | 'changed' | 'greater_than' | 'less_than';
  value: any;
}

// أنواع نظام الربط مع المراسلات
export interface CorrespondenceLink {
  id: string;
  decisionId: string;
  correspondenceId: string;
  linkType: 'reference' | 'attachment' | 'related' | 'generated_from';
  description: string;
  createdAt: string;
  createdBy: string;
}

// أنواع البحث المتقدم
export interface AdvancedSearchQuery {
  keywords: string[];
  filters: SearchFilter[];
  dateRange?: {
    start: string;
    end: string;
  };
  sortBy: 'relevance' | 'date' | 'priority' | 'status';
  sortOrder: 'asc' | 'desc';
  limit: number;
  offset: number;
}

export interface SearchFilter {
  field: string;
  value: any;
  operator: 'equals' | 'contains' | 'in' | 'range';
}

export interface SearchResult {
  decision: Decision;
  relevanceScore: number;
  highlights: string[]; // Highlighted text snippets
  relatedDecisions: string[]; // IDs of related decisions
}

// أنواع مساعدة للـ API
export type DecisionType = typeof DECISION_TYPES[keyof typeof DECISION_TYPES];
export type DecisionPriority = typeof DECISION_PRIORITIES[keyof typeof DECISION_PRIORITIES];
export type DecisionStatus = typeof DECISION_STATUSES[keyof typeof DECISION_STATUSES];

// أنواع مساعدة للنظم الجديدة
export type SignatureType = 'electronic' | 'biometric' | 'certificate';
export type SignatureStatus = 'pending' | 'signed' | 'rejected' | 'expired';
export type VerificationMethod = 'otp' | 'biometric' | 'certificate' | 'password';
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TrackingAction = 'created' | 'updated' | 'approved' | 'rejected' | 'implemented' | 'cancelled' | 'signed';
export type ReportType = 'summary' | 'detailed' | 'analytics' | 'performance' | 'compliance';
export type NotificationType = 'deadline' | 'status_change' | 'approval_required' | 'implementation_due' | 'stakeholder_update';
export type LinkType = 'reference' | 'attachment' | 'related' | 'generated_from';

// ثوابت للنظم الجديدة
export const SIGNATURE_TYPES = {
  ELECTRONIC: 'electronic',
  BIOMETRIC: 'biometric',
  CERTIFICATE: 'certificate'
} as const;

export const SIGNATURE_STATUSES = {
  PENDING: 'pending',
  SIGNED: 'signed',
  REJECTED: 'rejected',
  EXPIRED: 'expired'
} as const;

export const VERIFICATION_METHODS = {
  OTP: 'otp',
  BIOMETRIC: 'biometric',
  CERTIFICATE: 'certificate',
  PASSWORD: 'password'
} as const;

export const TASK_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled'
} as const;

export const TASK_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const;

export const TRACKING_ACTIONS = {
  CREATED: 'created',
  UPDATED: 'updated',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  IMPLEMENTED: 'implemented',
  CANCELLED: 'cancelled',
  SIGNED: 'signed'
} as const;

export const REPORT_TYPES = {
  SUMMARY: 'summary',
  DETAILED: 'detailed',
  ANALYTICS: 'analytics',
  PERFORMANCE: 'performance',
  COMPLIANCE: 'compliance'
} as const;

export const NOTIFICATION_TYPES = {
  DEADLINE: 'deadline',
  STATUS_CHANGE: 'status_change',
  APPROVAL_REQUIRED: 'approval_required',
  IMPLEMENTATION_DUE: 'implementation_due',
  STAKEHOLDER_UPDATE: 'stakeholder_update'
} as const;

export const LINK_TYPES = {
  REFERENCE: 'reference',
  ATTACHMENT: 'attachment',
  RELATED: 'related',
  GENERATED_FROM: 'generated_from'
} as const;

// تعريف خصائص المكونات الجديدة
export interface DigitalSignatureProps {
  decisionId: string;
  onSignatureComplete?: (signature: DigitalSignature) => void;
  className?: string;
}

export interface TaskManagerProps {
  decisionId: string;
  tasks?: DecisionTask[];
  onTaskUpdate?: (task: DecisionTask) => void;
  className?: string;
}

export interface DecisionTrackingProps {
  decisionId: string;
  tracking?: DecisionTracking[];
  className?: string;
}

export interface AdvancedSearchProps {
  onSearch?: (query: AdvancedSearchQuery) => void;
  onResultSelect?: (result: SearchResult) => void;
  className?: string;
}

export interface SmartNotificationsProps {
  decisionId: string;
  notifications?: SmartNotification[];
  onNotificationCreate?: (notification: Omit<SmartNotification, 'id' | 'createdAt'>) => void;
  className?: string;
}

export interface CorrespondenceIntegrationProps {
  decisionId: string;
  links?: CorrespondenceLink[];
  onLinkCreate?: (link: Omit<CorrespondenceLink, 'id' | 'createdAt'>) => void;
  className?: string;
}

export interface DecisionReportsProps {
  decisionId: string;
  reports?: DecisionReport[];
  onReportGenerate?: (report: Omit<DecisionReport, 'id' | 'generatedAt' | 'status'>) => void;
  className?: string;
}
