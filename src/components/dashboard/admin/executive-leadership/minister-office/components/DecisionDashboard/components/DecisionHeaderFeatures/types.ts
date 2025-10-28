/**
 * أنواع البيانات الخاصة بميزات رأس تبويب القرارات
 * يحتوي على جميع الواجهات والأنواع المستخدمة في المكونات التفاعلية
 */

import React from 'react';

// أنواع البيانات الأساسية
export interface DecisionHeaderFeatureProps {
  /** أصناف CSS إضافية للمكون */
  className?: string;
  /** حالة التحميل */
  isLoading?: boolean;
  /** حالة الخطأ */
  error?: string | null;
}

// إحصائيات سريعة
export interface QuickStatsProps extends DecisionHeaderFeatureProps {
  /** إجمالي عدد القرارات */
  totalDecisions: number;
  /** القرارات المعتمدة */
  approvedDecisions: number;
  /** القرارات قيد المراجعة */
  pendingDecisions: number;
  /** متوسط وقت الاعتماد */
  averageApprovalTime: string;
}

// فلتر الأولوية
export interface PriorityFilterProps extends DecisionHeaderFeatureProps {
  /** الأولوية المحددة حالياً */
  selectedPriority: string;
  /** دالة تحديث الأولوية */
  onPriorityChange: (priority: string) => void;
  /** عدد القرارات لكل أولوية */
  priorityCounts: Record<string, number>;
}

// نظرة عامة على الحالات
export interface StatusOverviewProps extends DecisionHeaderFeatureProps {
  /** توزيع القرارات حسب الحالة */
  statusDistribution: Record<string, number>;
  /** إجمالي القرارات */
  totalDecisions: number;
  /** دالة تحديث الفلتر */
  onStatusFilter: (status: string) => void;
}

// الأنشطة الحديثة
export interface RecentActivityProps extends DecisionHeaderFeatureProps {
  /** قائمة الأنشطة الحديثة */
  activities: Array<{
    id: string;
    type: 'created' | 'updated' | 'approved' | 'deleted';
    title: string;
    timestamp: string;
    user: string;
  }>;
  /** عدد العناصر المعروضة */
  maxItems?: number;
}

// متتبع الميزانية
export interface BudgetTrackerProps extends DecisionHeaderFeatureProps {
  /** إجمالي الميزانية المخصصة */
  totalBudget: number;
  /** الميزانية المستخدمة */
  usedBudget: number;
  /** الميزانية المتبقية */
  remainingBudget: number;
  /** نسبة الاستخدام */
  utilizationRate: number;
}

// عرض زمني
export interface TimelineViewProps extends DecisionHeaderFeatureProps {
  /** القرارات المجدولة */
  scheduledDecisions: Array<{
    id: string;
    title: string;
    date: string;
    priority: string;
    status: string;
  }>;
  /** العرض المحدد (يوم، أسبوع، شهر) */
  viewMode: 'day' | 'week' | 'month';
  /** دالة تحديث العرض */
  onViewModeChange: (mode: 'day' | 'week' | 'month') => void;
}

// مركز التعاون
export interface CollaborationHubProps extends DecisionHeaderFeatureProps {
  /** أعضاء الفريق النشطين */
  activeTeamMembers: Array<{
    id: string;
    name: string;
    role: string;
    avatar: string;
    status: 'online' | 'offline' | 'busy';
  }>;
  /** عدد الرسائل غير المقروءة */
  unreadMessages: number;
  /** دالة فتح الدردشة */
  onOpenChat: () => void;
}

// إدارة الوثائق
export interface DocumentManagerProps extends DecisionHeaderFeatureProps {
  /** عدد الوثائق المرفقة */
  attachedDocuments: number;
  /** عدد الوثائق المعلقة */
  pendingDocuments: number;
  /** دالة فتح إدارة الوثائق */
  onOpenDocumentManager: () => void;
}

// مركز الإشعارات
export interface NotificationCenterProps extends DecisionHeaderFeatureProps {
  /** عدد الإشعارات الجديدة */
  newNotifications: number;
  /** قائمة الإشعارات الحديثة */
  recentNotifications: Array<{
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
  }>;
  /** دالة تحديد الإشعار كمقروء */
  onMarkAsRead: (notificationId: string) => void;
}

// مقاييس الأداء
export interface PerformanceMetricsProps extends DecisionHeaderFeatureProps {
  /** نسبة الكفاءة */
  efficiencyRate: number;
  /** متوسط وقت الاستجابة */
  averageResponseTime: string;
  /** معدل النجاح */
  successRate: number;
  /** دالة فتح تفاصيل الأداء */
  onViewDetails: () => void;
}

// تقييم المخاطر
export interface RiskAssessmentProps extends DecisionHeaderFeatureProps {
  /** مستوى المخاطر العام */
  overallRisk: 'low' | 'medium' | 'high' | 'critical';
  /** عدد المخاطر المحددة */
  identifiedRisks: number;
  /** عدد المخاطر المدارة */
  managedRisks: number;
  /** دالة فتح تقييم المخاطر */
  onOpenRiskAssessment: () => void;
}

// رؤى الذكاء الاصطناعي
export interface AIInsightsProps extends DecisionHeaderFeatureProps {
  /** الرؤى المقترحة */
  insights: Array<{
    id: string;
    type: 'recommendation' | 'warning' | 'opportunity';
    title: string;
    description: string;
    confidence: number;
  }>;
  /** دالة تطبيق الرؤية */
  onApplyInsight: (insightId: string) => void;
}

// خيارات التصدير
export interface ExportOptionsProps extends DecisionHeaderFeatureProps {
  /** التنسيقات المدعومة */
  supportedFormats: Array<{
    format: string;
    label: string;
    icon: React.ReactNode;
  }>;
  /** دالة التصدير */
  onExport: (format: string) => void;
}

// البحث والفلترة
export interface SearchFilterProps extends DecisionHeaderFeatureProps {
  /** نص البحث */
  searchQuery: string;
  /** الفلاتر النشطة */
  activeFilters: Record<string, any>;
  /** دالة تحديث البحث */
  onSearchChange: (query: string) => void;
  /** دالة تحديث الفلاتر */
  onFiltersChange: (filters: Record<string, any>) => void;
}

// التكامل مع التقويم
export interface CalendarIntegrationProps extends DecisionHeaderFeatureProps {
  /** الأحداث القادمة */
  upcomingEvents: Array<{
    id: string;
    title: string;
    date: string;
    type: 'meeting' | 'deadline' | 'review';
  }>;
  /** دالة فتح التقويم */
  onOpenCalendar: () => void;
}

// إدارة الفريق
export interface TeamManagementProps extends DecisionHeaderFeatureProps {
  /** أعضاء الفريق المكلفين */
  assignedTeamMembers: Array<{
    id: string;
    name: string;
    role: string;
    workload: number;
  }>;
  /** دالة فتح إدارة الفريق */
  onOpenTeamManager: () => void;
}

// تتبع التقدم
export interface ProgressTrackingProps extends DecisionHeaderFeatureProps {
  /** نسبة الإنجاز العامة */
  overallProgress: number;
  /** المهام المكتملة */
  completedTasks: number;
  /** إجمالي المهام */
  totalTasks: number;
  /** دالة فتح تتبع التقدم */
  onOpenProgressTracker: () => void;
}

// مراقبة الجودة
export interface QualityControlProps extends DecisionHeaderFeatureProps {
  /** جودة القرارات */
  decisionQuality: number;
  /** عدد المراجعات المطلوبة */
  requiredReviews: number;
  /** عدد المراجعات المكتملة */
  completedReviews: number;
  /** دالة فتح مراقبة الجودة */
  onOpenQualityControl: () => void;
}

// سجل التدقيق
export interface AuditTrailProps extends DecisionHeaderFeatureProps {
  /** سجلات التدقيق الحديثة */
  recentAudits: Array<{
    id: string;
    action: string;
    user: string;
    timestamp: string;
    details: string;
  }>;
  /** دالة فتح سجل التدقيق */
  onOpenAuditTrail: () => void;
}

// قاعدة المعرفة
export interface KnowledgeBaseProps extends DecisionHeaderFeatureProps {
  /** المقالات ذات الصلة */
  relatedArticles: Array<{
    id: string;
    title: string;
    category: string;
    relevance: number;
  }>;
  /** دالة فتح قاعدة المعرفة */
  onOpenKnowledgeBase: () => void;
}

// إدارة سير العمل
export interface WorkflowManagerProps extends DecisionHeaderFeatureProps {
  /** العمليات النشطة */
  activeWorkflows: Array<{
    id: string;
    name: string;
    status: 'active' | 'paused' | 'completed';
    progress: number;
  }>;
  /** دالة فتح إدارة سير العمل */
  onOpenWorkflowManager: () => void;
}

// فحص الامتثال
export interface ComplianceCheckerProps extends DecisionHeaderFeatureProps {
  /** حالة الامتثال */
  complianceStatus: 'compliant' | 'non-compliant' | 'partial' | 'unknown';
  /** عدد المتطلبات */
  totalRequirements: number;
  /** عدد المتطلبات المستوفاة */
  metRequirements: number;
  /** دالة فتح فحص الامتثال */
  onOpenComplianceChecker: () => void;
}

// تخصيص الموارد
export interface ResourceAllocationProps extends DecisionHeaderFeatureProps {
  /** إجمالي الموارد المخصصة */
  allocatedResources: number;
  /** الموارد المستخدمة */
  usedResources: number;
  /** كفاءة التخصيص */
  allocationEfficiency: number;
  /** دالة فتح تخصيص الموارد */
  onOpenResourceAllocation: () => void;
}

// إدارة أصحاب المصلحة
export interface StakeholderManagerProps extends DecisionHeaderFeatureProps {
  /** أصحاب المصلحة الرئيسيين */
  keyStakeholders: Array<{
    id: string;
    name: string;
    role: string;
    influence: number;
    engagement: number;
  }>;
  /** دالة فتح إدارة أصحاب المصلحة */
  onOpenStakeholderManager: () => void;
}

// لوحة التقارير
export interface ReportingDashboardProps extends DecisionHeaderFeatureProps {
  /** التقارير المتاحة */
  availableReports: Array<{
    id: string;
    name: string;
    type: 'summary' | 'detailed' | 'analytical';
    lastGenerated: string;
  }>;
  /** دالة فتح لوحة التقارير */
  onOpenReportingDashboard: () => void;
}

/**
 * أنواع البيانات الخاصة بميزات رأس تبويب القرارات
 * يحتوي على جميع الواجهات والأنواع المستخدمة في المكونات التفاعلية
 */

import React from 'react';

// أنواع البيانات الأساسية
export interface DecisionHeaderFeatureProps {
  /** أصناف CSS إضافية للمكون */
  className?: string;
  /** حالة التحميل */
  isLoading?: boolean;
  /** حالة الخطأ */
  error?: string | null;
}

// إحصائيات سريعة
export interface QuickStatsProps extends DecisionHeaderFeatureProps {
  /** إجمالي عدد القرارات */
  totalDecisions: number;
  /** القرارات المعتمدة */
  approvedDecisions: number;
  /** القرارات قيد المراجعة */
  pendingDecisions: number;
  /** متوسط وقت الاعتماد */
  averageApprovalTime: string;
}

// فلتر الأولوية
export interface PriorityFilterProps extends DecisionHeaderFeatureProps {
  /** الأولوية المحددة حالياً */
  selectedPriority: string;
  /** دالة تحديث الأولوية */
  onPriorityChange: (priority: string) => void;
  /** عدد القرارات لكل أولوية */
  priorityCounts: Record<string, number>;
}

// نظرة عامة على الحالات
export interface StatusOverviewProps extends DecisionHeaderFeatureProps {
  /** توزيع القرارات حسب الحالة */
  statusDistribution: Record<string, number>;
  /** إجمالي القرارات */
  totalDecisions: number;
  /** دالة تحديث الفلتر */
  onStatusFilter: (status: string) => void;
}

// الأنشطة الحديثة
export interface RecentActivityProps extends DecisionHeaderFeatureProps {
  /** قائمة الأنشطة الحديثة */
  activities: Array<{
    id: string;
    type: 'created' | 'updated' | 'approved' | 'deleted';
    title: string;
    timestamp: string;
    user: string;
  }>;
  /** عدد العناصر المعروضة */
  maxItems?: number;
}

// متتبع الميزانية
export interface BudgetTrackerProps extends DecisionHeaderFeatureProps {
  /** إجمالي الميزانية المخصصة */
  totalBudget: number;
  /** الميزانية المستخدمة */
  usedBudget: number;
  /** الميزانية المتبقية */
  remainingBudget: number;
  /** نسبة الاستخدام */
  utilizationRate: number;
}

// عرض زمني
export interface TimelineViewProps extends DecisionHeaderFeatureProps {
  /** القرارات المجدولة */
  scheduledDecisions: Array<{
    id: string;
    title: string;
    date: string;
    priority: string;
    status: string;
  }>;
  /** العرض المحدد (يوم، أسبوع، شهر) */
  viewMode: 'day' | 'week' | 'month';
  /** دالة تحديث العرض */
  onViewModeChange: (mode: 'day' | 'week' | 'month') => void;
}

// مركز التعاون
export interface CollaborationHubProps extends DecisionHeaderFeatureProps {
  /** أعضاء الفريق النشطين */
  activeTeamMembers: Array<{
    id: string;
    name: string;
    role: string;
    avatar: string;
    status: 'online' | 'offline' | 'busy';
  }>;
  /** عدد الرسائل غير المقروءة */
  unreadMessages: number;
  /** دالة فتح الدردشة */
  onOpenChat: () => void;
}

// إدارة الوثائق
export interface DocumentManagerProps extends DecisionHeaderFeatureProps {
  /** عدد الوثائق المرفقة */
  attachedDocuments: number;
  /** عدد الوثائق المعلقة */
  pendingDocuments: number;
  /** دالة فتح إدارة الوثائق */
  onOpenDocumentManager: () => void;
}

// مركز الإشعارات
export interface NotificationCenterProps extends DecisionHeaderFeatureProps {
  /** عدد الإشعارات الجديدة */
  newNotifications: number;
  /** قائمة الإشعارات الحديثة */
  recentNotifications: Array<{
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
  }>;
  /** دالة تحديد الإشعار كمقروء */
  onMarkAsRead: (notificationId: string) => void;
}

// مقاييس الأداء
export interface PerformanceMetricsProps extends DecisionHeaderFeatureProps {
  /** نسبة الكفاءة */
  efficiencyRate: number;
  /** متوسط وقت الاستجابة */
  averageResponseTime: string;
  /** معدل النجاح */
  successRate: number;
  /** دالة فتح تفاصيل الأداء */
  onViewDetails: () => void;
}

// تقييم المخاطر
export interface RiskAssessmentProps extends DecisionHeaderFeatureProps {
  /** مستوى المخاطر العام */
  overallRisk: 'low' | 'medium' | 'high' | 'critical';
  /** عدد المخاطر المحددة */
  identifiedRisks: number;
  /** عدد المخاطر المدارة */
  managedRisks: number;
  /** دالة فتح تقييم المخاطر */
  onOpenRiskAssessment: () => void;
}

// رؤى الذكاء الاصطناعي
export interface AIInsightsProps extends DecisionHeaderFeatureProps {
  /** الرؤى المقترحة */
  insights: Array<{
    id: string;
    type: 'recommendation' | 'warning' | 'opportunity';
    title: string;
    description: string;
    confidence: number;
  }>;
  /** دالة تطبيق الرؤية */
  onApplyInsight: (insightId: string) => void;
}

// خيارات التصدير
export interface ExportOptionsProps extends DecisionHeaderFeatureProps {
  /** التنسيقات المدعومة */
  supportedFormats: Array<{
    format: string;
    label: string;
    icon: React.ReactNode;
  }>;
  /** دالة التصدير */
  onExport: (format: string) => void;
}

// البحث والفلترة
export interface SearchFilterProps extends DecisionHeaderFeatureProps {
  /** نص البحث */
  searchQuery: string;
  /** الفلاتر النشطة */
  activeFilters: Record<string, any>;
  /** دالة تحديث البحث */
  onSearchChange: (query: string) => void;
  /** دالة تحديث الفلاتر */
  onFiltersChange: (filters: Record<string, any>) => void;
}

// التكامل مع التقويم
export interface CalendarIntegrationProps extends DecisionHeaderFeatureProps {
  /** الأحداث القادمة */
  upcomingEvents: Array<{
    id: string;
    title: string;
    date: string;
    type: 'meeting' | 'deadline' | 'review';
  }>;
  /** دالة فتح التقويم */
  onOpenCalendar: () => void;
}

// إدارة الفريق
export interface TeamManagementProps extends DecisionHeaderFeatureProps {
  /** أعضاء الفريق المكلفين */
  assignedTeamMembers: Array<{
    id: string;
    name: string;
    role: string;
    workload: number;
  }>;
  /** دالة فتح إدارة الفريق */
  onOpenTeamManager: () => void;
}

// تتبع التقدم
export interface ProgressTrackingProps extends DecisionHeaderFeatureProps {
  /** نسبة الإنجاز العامة */
  overallProgress: number;
  /** المهام المكتملة */
  completedTasks: number;
  /** إجمالي المهام */
  totalTasks: number;
  /** دالة فتح تتبع التقدم */
  onOpenProgressTracker: () => void;
}

// مراقبة الجودة
export interface QualityControlProps extends DecisionHeaderFeatureProps {
  /** جودة القرارات */
  decisionQuality: number;
  /** عدد المراجعات المطلوبة */
  requiredReviews: number;
  /** عدد المراجعات المكتملة */
  completedReviews: number;
  /** دالة فتح مراقبة الجودة */
  onOpenQualityControl: () => void;
}

// سجل التدقيق
export interface AuditTrailProps extends DecisionHeaderFeatureProps {
  /** سجلات التدقيق الحديثة */
  recentAudits: Array<{
    id: string;
    action: string;
    user: string;
    timestamp: string;
    details: string;
  }>;
  /** دالة فتح سجل التدقيق */
  onOpenAuditTrail: () => void;
}

// قاعدة المعرفة
export interface KnowledgeBaseProps extends DecisionHeaderFeatureProps {
  /** المقالات ذات الصلة */
  relatedArticles: Array<{
    id: string;
    title: string;
    category: string;
    relevance: number;
  }>;
  /** دالة فتح قاعدة المعرفة */
  onOpenKnowledgeBase: () => void;
}

// إدارة سير العمل
export interface WorkflowManagerProps extends DecisionHeaderFeatureProps {
  /** العمليات النشطة */
  activeWorkflows: Array<{
    id: string;
    name: string;
    status: 'active' | 'paused' | 'completed';
    progress: number;
  }>;
  /** دالة فتح إدارة سير العمل */
  onOpenWorkflowManager: () => void;
}

// فحص الامتثال
export interface ComplianceCheckerProps extends DecisionHeaderFeatureProps {
  /** حالة الامتثال */
  complianceStatus: 'compliant' | 'non-compliant' | 'partial' | 'unknown';
  /** عدد المتطلبات */
  totalRequirements: number;
  /** عدد المتطلبات المستوفاة */
  metRequirements: number;
  /** دالة فتح فحص الامتثال */
  onOpenComplianceChecker: () => void;
}

// تخصيص الموارد
export interface ResourceAllocationProps extends DecisionHeaderFeatureProps {
  /** إجمالي الموارد المخصصة */
  allocatedResources: number;
  /** الموارد المستخدمة */
  usedResources: number;
  /** كفاءة التخصيص */
  allocationEfficiency: number;
  /** دالة فتح تخصيص الموارد */
  onOpenResourceAllocation: () => void;
}

// إدارة أصحاب المصلحة
export interface StakeholderManagerProps extends DecisionHeaderFeatureProps {
  /** أصحاب المصلحة الرئيسيين */
  keyStakeholders: Array<{
    id: string;
    name: string;
    role: string;
    influence: number;
    engagement: number;
  }>;
  /** دالة فتح إدارة أصحاب المصلحة */
  onOpenStakeholderManager: () => void;
}

// لوحة التقارير
export interface ReportingDashboardProps extends DecisionHeaderFeatureProps {
  /** التقارير المتاحة */
  availableReports: Array<{
    id: string;
    name: string;
    type: 'summary' | 'detailed' | 'analytical';
    lastGenerated: string;
  }>;
  /** دالة فتح لوحة التقارير */
  onOpenReportingDashboard: () => void;
}

// المكون الرئيسي
export interface DecisionHeaderFeaturesProps {
  /** أصناف CSS إضافية */
  className?: string;
  /** الميزات المفعلة */
  enabledFeatures?: string[];
  /** البيانات المشتركة */
  sharedData?: Record<string, any>;
  /** دالة تحديث البيانات */
  onDataUpdate?: (data: Record<string, any>) => void;
}

// أنواع مساعدة للتنفيذ
export type FeaturePropsMap = Record<string, any>; // يمكن توسيعها لتشمل جميع أنواع الخصائص

// أنواع خاصة بـ tRPC
export interface TRPCError {
  message: string;
  code: string;
  meta?: Record<string, any>;
}

export interface SharedDataUpdateInput {
  stats?: {
    total?: number;
    approved?: number;
    draft?: number;
    review?: number;
    implemented?: number;
    cancelled?: number;
    totalBudget?: number;
    usedBudget?: number;
    remainingBudget?: number;
    budgetUtilizationRate?: number;
    efficiencyRate?: number;
    averageResponseTime?: string;
    successRate?: number;
    priorityCounts?: Record<string, number>;
  };
  filters?: {
    priorityFilter?: string;
    statusFilter?: string;
    searchQuery?: string;
  };
  recentActivity?: Array<any>;
  scheduledDecisions?: Array<any>;
  activeTeamMembers?: Array<any>;
  unreadMessages?: number;
  attachedDocuments?: number;
  pendingDocuments?: number;
  newNotifications?: number;
  recentNotifications?: Array<any>;
  aiInsights?: Array<any>;
  upcomingEvents?: Array<any>;
  assignedTeamMembers?: Array<any>;
  overallProgress?: number;
  completedTasks?: number;
  totalTasks?: number;
  decisionQuality?: number;
  requiredReviews?: number;
  completedReviews?: number;
  recentAudits?: Array<any>;
  relatedArticles?: Array<any>;
  activeWorkflows?: Array<any>;
  complianceStatus?: string;
  totalRequirements?: number;
  metRequirements?: number;
  allocatedResources?: number;
  usedResources?: number;
  allocationEfficiency?: number;
  keyStakeholders?: Array<any>;
  availableReports?: Array<any>;
}
