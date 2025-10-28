/**
 * مخططات التحقق من البيانات (Zod Schemas) لميزات رأس القرارات
 * يحتوي على جميع مخططات التحقق للمكونات التفاعلية في DecisionHeaderFeatures
 */

import { z } from 'zod';

/**
 * 🎯 مخطط إحصائيات القرارات السريعة
 */
export const quickStatsSchema = z.object({
  totalDecisions: z.number().min(0, 'إجمالي القرارات يجب أن يكون أكبر من أو يساوي 0'),
  approvedDecisions: z.number().min(0, 'القرارات المعتمدة يجب أن تكون أكبر من أو تساوي 0'),
  pendingDecisions: z.number().min(0, 'القرارات المعلقة يجب أن تكون أكبر من أو تساوي 0'),
  averageApprovalTime: z.string().min(1, 'متوسط وقت الاعتماد مطلوب'),
});

/**
 * 🔍 مخطط فلتر الأولوية
 */
export const priorityFilterSchema = z.object({
  selectedPriority: z.enum(['all', 'urgent', 'high', 'medium', 'low']),
  priorityCounts: z.object({
    urgent: z.number().min(0),
    high: z.number().min(0),
    medium: z.number().min(0),
    low: z.number().min(0),
  }),
  onPriorityChange: z.any().optional(),
});

/**
 * 📊 مخطط نظرة عامة على الحالات
 */
export const statusOverviewSchema = z.object({
  statusDistribution: z.object({
    draft: z.number().min(0),
    review: z.number().min(0),
    approved: z.number().min(0),
    implemented: z.number().min(0),
    cancelled: z.number().min(0),
  }),
  totalDecisions: z.number().min(0),
  onStatusFilter: z.any().optional(),
});

/**
 * 🕐 مخطط الأنشطة الحديثة
 */
export const recentActivitySchema = z.object({
  activities: z.array(z.object({
    id: z.string(),
    type: z.enum(['created', 'updated', 'approved', 'deleted']),
    title: z.string(),
    timestamp: z.string(),
    user: z.string(),
  })),
  maxItems: z.number().min(1).max(100).default(10),
});

/**
 * 💰 مخطط متتبع الميزانية
 */
export const budgetTrackerSchema = z.object({
  totalBudget: z.number().min(0, 'إجمالي الميزانية يجب أن يكون أكبر من أو يساوي 0'),
  usedBudget: z.number().min(0, 'الميزانية المستخدمة يجب أن تكون أكبر من أو تساوي 0'),
  remainingBudget: z.number().min(0, 'الميزانية المتبقية يجب أن تكون أكبر من أو تساوي 0'),
  utilizationRate: z.number().min(0, 'نسبة الاستخدام يجب أن تكون أكبر من أو تساوي 0').max(100, 'نسبة الاستخدام لا يمكن أن تكون أكبر من 100'),
});

/**
 * 📅 مخطط العرض الزمني
 */
export const timelineViewSchema = z.object({
  scheduledDecisions: z.array(z.object({
    id: z.string(),
    title: z.string(),
    date: z.string(),
    priority: z.string(),
    status: z.string(),
  })),
  viewMode: z.enum(['day', 'week', 'month']).default('month'),
  onViewModeChange: z.any().optional(),
});

/**
 * 👥 مخطط مركز التعاون
 */
export const collaborationHubSchema = z.object({
  activeTeamMembers: z.array(z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    avatar: z.string(),
    status: z.enum(['online', 'offline', 'busy']),
  })),
  unreadMessages: z.number().min(0),
  onOpenChat: z.any().optional(),
});

/**
 * 📄 مخطط إدارة الوثائق
 */
export const documentManagerSchema = z.object({
  attachedDocuments: z.number().min(0),
  pendingDocuments: z.number().min(0),
  onOpenDocumentManager: z.any().optional(),
});

/**
 * 🔔 مخطط مركز الإشعارات
 */
export const notificationCenterSchema = z.object({
  newNotifications: z.number().min(0),
  recentNotifications: z.array(z.object({
    id: z.string(),
    type: z.enum(['info', 'warning', 'error', 'success']),
    title: z.string(),
    message: z.string(),
    timestamp: z.string(),
    read: z.boolean(),
  })),
  onMarkAsRead: z.any().optional(),
});

/**
 * 📈 مخطط مقاييس الأداء
 */
export const performanceMetricsSchema = z.object({
  efficiencyRate: z.number().min(0).max(100),
  averageResponseTime: z.string(),
  successRate: z.number().min(0).max(100),
  onViewDetails: z.any().optional(),
});

/**
 * 🛡️ مخطط تقييم المخاطر
 */
export const riskAssessmentSchema = z.object({
  overallRisk: z.enum(['low', 'medium', 'high', 'critical']),
  identifiedRisks: z.number().min(0),
  managedRisks: z.number().min(0),
  onOpenRiskAssessment: z.any().optional(),
});

/**
 * 🤖 مخطط رؤى الذكاء الاصطناعي
 */
export const aiInsightsSchema = z.object({
  insights: z.array(z.object({
    id: z.string(),
    type: z.enum(['recommendation', 'warning', 'opportunity']),
    title: z.string(),
    description: z.string(),
    confidence: z.number().min(0).max(1),
  })),
  onApplyInsight: z.any().optional(),
});

/**
 * 📤 مخطط خيارات التصدير
 */
export const exportOptionsSchema = z.object({
  supportedFormats: z.array(z.object({
    format: z.string(),
    label: z.string(),
    icon: z.any(),
  })),
  onExport: z.any().optional(),
});

/**
 * 🔍 مخطط البحث والفلترة
 */
export const searchFilterSchema = z.object({
  searchQuery: z.string(),
  activeFilters: z.record(z.string(), z.unknown()),
  onSearchChange: z.any().optional(),
  onFiltersChange: z.any().optional(),
});

/**
 * 📆 مخطط التكامل مع التقويم
 */
export const calendarIntegrationSchema = z.object({
  upcomingEvents: z.array(z.object({
    id: z.string(),
    title: z.string(),
    date: z.string(),
    type: z.enum(['meeting', 'deadline', 'review']),
  })),
  onOpenCalendar: z.any().optional(),
});

/**
 * 👨‍💼 مخطط إدارة الفريق
 */
export const teamManagementSchema = z.object({
  assignedTeamMembers: z.array(z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    workload: z.number().min(0).max(100),
  })),
  onOpenTeamManager: z.any().optional(),
});

/**
 * 📈 مخطط تتبع التقدم
 */
export const progressTrackingSchema = z.object({
  overallProgress: z.number().min(0).max(100),
  completedTasks: z.number().min(0),
  totalTasks: z.number().min(0),
  onOpenProgressTracker: z.any().optional(),
});

/**
 * 🏆 مخطط مراقبة الجودة
 */
export const qualityControlSchema = z.object({
  decisionQuality: z.number().min(0).max(100),
  requiredReviews: z.number().min(0),
  completedReviews: z.number().min(0),
  onOpenQualityControl: z.any().optional(),
});

/**
 * 📋 مخطط سجل التدقيق
 */
export const auditTrailSchema = z.object({
  recentAudits: z.array(z.object({
    id: z.string(),
    action: z.string(),
    user: z.string(),
    timestamp: z.string(),
    details: z.string(),
  })),
  onOpenAuditTrail: z.any().optional(),
});

/**
 * 📚 مخطط قاعدة المعرفة
 */
export const knowledgeBaseSchema = z.object({
  relatedArticles: z.array(z.object({
    id: z.string(),
    title: z.string(),
    category: z.string(),
    relevance: z.number().min(0).max(1),
  })),
  onOpenKnowledgeBase: z.any().optional(),
});

/**
 * ⚡ مخطط إدارة سير العمل
 */
export const workflowManagerSchema = z.object({
  activeWorkflows: z.array(z.object({
    id: z.string(),
    name: z.string(),
    status: z.enum(['active', 'paused', 'completed']),
    progress: z.number().min(0).max(100),
  })),
  onOpenWorkflowManager: z.any().optional(),
});

/**
 * ✅ مخطط فحص الامتثال
 */
export const complianceCheckerSchema = z.object({
  complianceStatus: z.enum(['compliant', 'non-compliant', 'partial', 'unknown']),
  totalRequirements: z.number().min(0),
  metRequirements: z.number().min(0),
  onOpenComplianceChecker: z.any().optional(),
});

/**
 * 📊 مخطط تخصيص الموارد
 */
export const resourceAllocationSchema = z.object({
  allocatedResources: z.number().min(0),
  usedResources: z.number().min(0),
  allocationEfficiency: z.number().min(0).max(100),
  onOpenResourceAllocation: z.any().optional(),
});

/**
 * 👥 مخطط إدارة أصحاب المصلحة
 */
export const stakeholderManagerSchema = z.object({
  keyStakeholders: z.array(z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    influence: z.number().min(0).max(10),
    engagement: z.number().min(0).max(10),
  })),
  onOpenStakeholderManager: z.any().optional(),
});

/**
 * 📈 مخطط لوحة التقارير
 */
export const reportingDashboardSchema = z.object({
  availableReports: z.array(z.object({
    id: z.string(),
    name: z.string(),
    type: z.enum(['summary', 'detailed', 'analytical']),
    lastGenerated: z.string(),
  })),
  onOpenReportingDashboard: z.any().optional(),
});

/**
 * 🎛️ مخطط إعدادات الميزات العامة
 */
export const baseFeatureSchema = z.object({
  isLoading: z.boolean().default(false),
  error: z.string().nullable().optional(),
  className: z.string().optional(),
});

/**
 * 🔧 مخطط تحديث البيانات المشتركة
 */
export const sharedDataUpdateSchema = z.object({
  stats: z.object({
    total: z.number().optional(),
    approved: z.number().optional(),
    draft: z.number().optional(),
    review: z.number().optional(),
    implemented: z.number().optional(),
    cancelled: z.number().optional(),
    totalBudget: z.number().optional(),
    usedBudget: z.number().optional(),
    remainingBudget: z.number().optional(),
    budgetUtilizationRate: z.number().optional(),
    efficiencyRate: z.number().optional(),
    averageResponseTime: z.string().optional(),
    successRate: z.number().optional(),
    priorityCounts: z.object({
      high: z.number().optional(),
      medium: z.number().optional(),
      low: z.number().optional(),
      urgent: z.number().optional(),
    }).optional(),
  }).optional(),
  filters: z.object({
    priorityFilter: z.string().optional(),
    statusFilter: z.string().optional(),
    searchQuery: z.string().optional(),
  }).optional(),
  recentActivity: z.array(z.unknown()).optional(),
  scheduledDecisions: z.array(z.unknown()).optional(),
  activeTeamMembers: z.array(z.unknown()).optional(),
  unreadMessages: z.number().optional(),
  newNotifications: z.number().optional(),
  recentNotifications: z.array(z.unknown()).optional(),
  aiInsights: z.array(z.unknown()).optional(),
  upcomingEvents: z.array(z.unknown()).optional(),
  assignedTeamMembers: z.array(z.unknown()).optional(),
  overallProgress: z.number().optional(),
  completedTasks: z.number().optional(),
  totalTasks: z.number().optional(),
  decisionQuality: z.number().optional(),
  requiredReviews: z.number().optional(),
  completedReviews: z.number().optional(),
  recentAudits: z.array(z.unknown()).optional(),
  relatedArticles: z.array(z.unknown()).optional(),
  activeWorkflows: z.array(z.unknown()).optional(),
  complianceStatus: z.string().optional(),
  totalRequirements: z.number().optional(),
  metRequirements: z.number().optional(),
  allocatedResources: z.number().optional(),
  usedResources: z.number().optional(),
  allocationEfficiency: z.number().optional(),
  keyStakeholders: z.array(z.unknown()).optional(),
  availableReports: z.array(z.unknown()).optional(),
});
