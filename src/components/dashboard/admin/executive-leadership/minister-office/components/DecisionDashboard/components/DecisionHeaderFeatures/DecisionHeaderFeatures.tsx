/**
 * مكون ميزات رأس تبويب القرارات الرئيسي
 * يدير وعرض جميع الميزات التفاعلية الـ 20 في رأس القرارات
 * مع دعم كامل للحركات والتفاعل والتخصيص
 */

import React, { useState } from 'react'; // مكتبة React و hooks لإدارة الحالة
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import {
  DecisionHeaderFeaturesProps,
  QuickStatsProps,
  PriorityFilterProps,
  StatusOverviewProps,
  RecentActivityProps,
  BudgetTrackerProps,
  TimelineViewProps,
  CollaborationHubProps,
  DocumentManagerProps,
  NotificationCenterProps,
  PerformanceMetricsProps,
  RiskAssessmentProps,
  AIInsightsProps,
  ExportOptionsProps,
  SearchFilterProps,
  CalendarIntegrationProps,
  TeamManagementProps,
  ProgressTrackingProps,
  QualityControlProps,
  AuditTrailProps,
  KnowledgeBaseProps,
  WorkflowManagerProps,
  ComplianceCheckerProps,
  ResourceAllocationProps,
  StakeholderManagerProps,
  ReportingDashboardProps
} from './types'; // أنواع البيانات المحددة

// استيراد المكونات الفرعية
import QuickStats from './QuickStats'; // مكون الإحصائيات السريعة
import PriorityFilter from './PriorityFilter'; // مكون فلتر الأولوية
import StatusOverview from './StatusOverview'; // مكون نظرة عامة على الحالات
import RecentActivity from './RecentActivity'; // مكون الأنشطة الحديثة
import BudgetTracker from './BudgetTracker'; // مكون متتبع الميزانية
import TimelineView from './TimelineView'; // مكون العرض الزمني
import CollaborationHub from './CollaborationHub'; // مكون مركز التعاون
import DocumentManager from './DocumentManager'; // مكون إدارة الوثائق
import NotificationCenter from './NotificationCenter'; // مكون مركز الإشعارات
import PerformanceMetrics from './PerformanceMetrics'; // مكون مقاييس الأداء
import RiskAssessment from './RiskAssessment'; // مكون تقييم المخاطر
import AIInsights from './AIInsights'; // مكون رؤى الذكاء الاصطناعي
import ExportOptions from './ExportOptions'; // مكون خيارات التصدير
import SearchFilter from './SearchFilter'; // مكون البحث والفلترة
import CalendarIntegration from './CalendarIntegration'; // مكون التكامل مع التقويم
import TeamManagement from './TeamManagement'; // مكون إدارة الفريق
import ProgressTracking from './ProgressTracking'; // مكون تتبع التقدم
import QualityControl from './QualityControl'; // مكون مراقبة الجودة
import AuditTrail from './AuditTrail'; // مكون سجل التدقيق
import KnowledgeBase from './KnowledgeBase'; // مكون قاعدة المعرفة
import WorkflowManager from './WorkflowManager'; // مكون إدارة سير العمل
import ComplianceChecker from './ComplianceChecker'; // مكون فحص الامتثال
import ResourceAllocation from './ResourceAllocation'; // مكون تخصيص الموارد
import StakeholderManager from './StakeholderManager'; // مكون إدارة أصحاب المصلحة
import ReportingDashboard from './ReportingDashboard'; // مكون لوحة التقارير

// استيراد الـ hooks المخصصة
import { useDecisionHeaderFeatures } from './hooks';

// تعريف الميزات المتاحة مع إعداداتها
const FEATURE_CONFIG = {
  // الميزة 1: الإحصائيات السريعة
  quickStats: {
    id: 'quickStats',
    title: 'الإحصائيات السريعة',
    icon: '📊',
    description: 'نظرة سريعة على أداء القرارات',
    component: QuickStats,
    defaultEnabled: true,
    gridCols: 2
  },

  // الميزة 2: فلتر الأولوية
  priorityFilter: {
    id: 'priorityFilter',
    title: 'فلتر الأولوية',
    icon: '🔥',
    description: 'تصفية القرارات حسب الأولوية',
    component: PriorityFilter,
    defaultEnabled: true,
    gridCols: 1
  },

  // الميزة 3: نظرة عامة على الحالات
  statusOverview: {
    id: 'statusOverview',
    title: 'نظرة عامة على الحالات',
    icon: '📈',
    description: 'توزيع القرارات حسب الحالة',
    component: StatusOverview,
    defaultEnabled: true,
    gridCols: 2
  },

  // الميزة 4: الأنشطة الحديثة
  recentActivity: {
    id: 'recentActivity',
    title: 'الأنشطة الحديثة',
    icon: '🕐',
    description: 'أحدث التغييرات والأنشطة',
    component: RecentActivity,
    defaultEnabled: true,
    gridCols: 1
  },

  // الميزة 5: متتبع الميزانية
  budgetTracker: {
    id: 'budgetTracker',
    title: 'متتبع الميزانية',
    icon: '💰',
    description: 'مراقبة الميزانية والإنفاق',
    component: BudgetTracker,
    defaultEnabled: true,
    gridCols: 2
  },

  // الميزة 6: العرض الزمني
  timelineView: {
    id: 'timelineView',
    title: 'العرض الزمني',
    icon: '📅',
    description: 'جدولة القرارات والمواعيد',
    component: TimelineView,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 7: مركز التعاون
  collaborationHub: {
    id: 'collaborationHub',
    title: 'مركز التعاون',
    icon: '👥',
    description: 'تواصل وتعاون الفريق',
    component: CollaborationHub,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 8: إدارة الوثائق
  documentManager: {
    id: 'documentManager',
    title: 'إدارة الوثائق',
    icon: '📄',
    description: 'تنظيم وإدارة الوثائق',
    component: DocumentManager,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 9: مركز الإشعارات
  notificationCenter: {
    id: 'notificationCenter',
    title: 'مركز الإشعارات',
    icon: '🔔',
    description: 'التنبيهات والإشعارات المهمة',
    component: NotificationCenter,
    defaultEnabled: true,
    gridCols: 1
  },

  // الميزة 10: مقاييس الأداء
  performanceMetrics: {
    id: 'performanceMetrics',
    title: 'مقاييس الأداء',
    icon: '📊',
    description: 'تحليلات الأداء والكفاءة',
    component: PerformanceMetrics,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 11: تقييم المخاطر
  riskAssessment: {
    id: 'riskAssessment',
    title: 'تقييم المخاطر',
    icon: '🛡️',
    description: 'تحليل وتقييم المخاطر',
    component: RiskAssessment,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 12: رؤى الذكاء الاصطناعي
  aiInsights: {
    id: 'aiInsights',
    title: 'رؤى الذكاء الاصطناعي',
    icon: '🤖',
    description: 'توصيات وتحليلات ذكية',
    component: AIInsights,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 13: خيارات التصدير
  exportOptions: {
    id: 'exportOptions',
    title: 'خيارات التصدير',
    icon: '📤',
    description: 'تصدير البيانات بتنسيقات متعددة',
    component: ExportOptions,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 14: البحث والفلترة
  searchFilter: {
    id: 'searchFilter',
    title: 'البحث والفلترة',
    icon: '🔍',
    description: 'بحث متقدم وفلترة ذكية',
    component: SearchFilter,
    defaultEnabled: true,
    gridCols: 2
  },

  // الميزة 15: التكامل مع التقويم
  calendarIntegration: {
    id: 'calendarIntegration',
    title: 'التكامل مع التقويم',
    icon: '📆',
    description: 'مزامنة مع التقويم الشخصي',
    component: CalendarIntegration,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 16: إدارة الفريق
  teamManagement: {
    id: 'teamManagement',
    title: 'إدارة الفريق',
    icon: '👨‍💼',
    description: 'إدارة أعضاء الفريق والمهام',
    component: TeamManagement,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 17: تتبع التقدم
  progressTracking: {
    id: 'progressTracking',
    title: 'تتبع التقدم',
    icon: '📈',
    description: 'مراقبة تقدم التنفيذ',
    component: ProgressTracking,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 18: مراقبة الجودة
  qualityControl: {
    id: 'qualityControl',
    title: 'مراقبة الجودة',
    icon: '🏆',
    description: 'ضمان الجودة والمعايير',
    component: QualityControl,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 19: سجل التدقيق
  auditTrail: {
    id: 'auditTrail',
    title: 'سجل التدقيق',
    icon: '📋',
    description: 'تتبع العمليات والتغييرات',
    component: AuditTrail,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 20: قاعدة المعرفة
  knowledgeBase: {
    id: 'knowledgeBase',
    title: 'قاعدة المعرفة',
    icon: '📚',
    description: 'المقالات والموارد ذات الصلة',
    component: KnowledgeBase,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 21: إدارة سير العمل
  workflowManager: {
    id: 'workflowManager',
    title: 'إدارة سير العمل',
    icon: '⚡',
    description: 'إدارة العمليات والأتمتة',
    component: WorkflowManager,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 22: فحص الامتثال
  complianceChecker: {
    id: 'complianceChecker',
    title: 'فحص الامتثال',
    icon: '✅',
    description: 'التأكد من الامتثال للمعايير',
    component: ComplianceChecker,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 23: تخصيص الموارد
  resourceAllocation: {
    id: 'resourceAllocation',
    title: 'تخصيص الموارد',
    icon: '📊',
    description: 'توزيع وإدارة الموارد',
    component: ResourceAllocation,
    defaultEnabled: false,
    gridCols: 2
  },

  // الميزة 24: إدارة أصحاب المصلحة
  stakeholderManager: {
    id: 'stakeholderManager',
    title: 'إدارة أصحاب المصلحة',
    icon: '👥',
    description: 'إدارة العلاقات والتواصل',
    component: StakeholderManager,
    defaultEnabled: false,
    gridCols: 1
  },

  // الميزة 25: لوحة التقارير
  reportingDashboard: {
    id: 'reportingDashboard',
    title: 'لوحة التقارير',
    icon: '📈',
    description: 'تقارير شاملة وتحليلات',
    component: ReportingDashboard,
    defaultEnabled: false,
    gridCols: 2
  }
} as const;

// نوع البيانات الأساسية المشتركة
type BaseFeatureProps = {
  isLoading: boolean;
  error: string | null;
  className: string;
};

// نوع يربط كل معرف ميزة بنوع الخصائص الخاص بها
type LocalFeaturePropsMap = {
  quickStats: QuickStatsProps;
  priorityFilter: PriorityFilterProps;
  statusOverview: StatusOverviewProps;
  recentActivity: RecentActivityProps;
  budgetTracker: BudgetTrackerProps;
  timelineView: TimelineViewProps;
  collaborationHub: CollaborationHubProps;
  documentManager: DocumentManagerProps;
  notificationCenter: NotificationCenterProps;
  performanceMetrics: PerformanceMetricsProps;
  riskAssessment: RiskAssessmentProps;
  aiInsights: AIInsightsProps;
  exportOptions: ExportOptionsProps;
  searchFilter: SearchFilterProps;
  calendarIntegration: CalendarIntegrationProps;
  teamManagement: TeamManagementProps;
  progressTracking: ProgressTrackingProps;
  qualityControl: QualityControlProps;
  auditTrail: AuditTrailProps;
  knowledgeBase: KnowledgeBaseProps;
  workflowManager: WorkflowManagerProps;
  complianceChecker: ComplianceCheckerProps;
  resourceAllocation: ResourceAllocationProps;
  stakeholderManager: StakeholderManagerProps;
  reportingDashboard: ReportingDashboardProps;
};

// نوع قيم الميزات المتاحة
type LocalFeatureId = keyof typeof FEATURE_CONFIG;

/**
 * مكون ميزات رأس تبويب القرارات الرئيسي
 * يوفر واجهة شاملة لإدارة وعرض الميزات التفاعلية
 * @param props - خصائص المكون
 * @returns عنصر JSX للمكون الرئيسي
 */
const DecisionHeaderFeatures: React.FC<DecisionHeaderFeaturesProps> = ({
  className = '',
  enabledFeatures = Object.keys(FEATURE_CONFIG) as LocalFeatureId[],
  sharedData: initialSharedData = {},
  onDataUpdate
}) => {
  // استخدام الـ hooks المخصصة لجلب البيانات من tRPC
  const {
    sharedData,
    isLoading: isDataLoading,
    errors: dataErrors,
    updateSharedData,
    resetFeatures,
    refetchAll,
    // البيانات المفردة لكل ميزة
    quickStats,
    priorityDistribution,
    statusDistribution,
    recentActivities,
    budgetData,
    scheduledDecisions,
    collaborationData,
    documentData,
    notificationData,
    performanceMetrics,
  } = useDecisionHeaderFeatures();

  // إدارة حالة الميزات النشطة والمخفية
  const [activeFeatures, setActiveFeatures] = useState<LocalFeatureId[]>(enabledFeatures as LocalFeatureId[]);
  const [collapsedFeatures, setCollapsedFeatures] = useState<LocalFeatureId[]>([]);
  const [featureData, setFeatureData] = useState<Record<string, any>>(initialSharedData);

  // إدارة حالة التحميل والأخطاء
  const [loadingFeatures, setLoadingFeatures] = useState<LocalFeatureId[]>([]);
  const [errorFeatures, setErrorFeatures] = useState<Record<string, string>>({});

  // استخراج البيانات المطلوبة لكل ميزة
  const getFeatureProps = (featureId: LocalFeatureId) => {
    const baseProps = {
      isLoading: loadingFeatures.includes(featureId) || isDataLoading,
      error: errorFeatures[featureId] || dataErrors.join(', ') || null,
      className: "w-full"
    };

    switch (featureId) {
      case 'quickStats':
        return {
          ...baseProps,
          totalDecisions: quickStats?.totalDecisions || 0,
          approvedDecisions: quickStats?.approvedDecisions || 0,
          pendingDecisions: quickStats?.pendingDecisions || 0,
          averageApprovalTime: quickStats?.averageApprovalTime || '15 يوماً'
        } as QuickStatsProps;

      case 'priorityFilter':
        return {
          ...baseProps,
          selectedPriority: priorityDistribution?.selectedPriority || 'all',
          priorityCounts: priorityDistribution?.priorityCounts || {
            high: 0,
            medium: 0,
            low: 0,
            urgent: 0
          },
          onPriorityChange: (priority: string) => {
            if (onDataUpdate) {
              onDataUpdate({
                ...sharedData,
                filters: { ...sharedData.filters, priorityFilter: priority }
              });
            }
          }
        } as PriorityFilterProps;

      case 'statusOverview':
        return {
          ...baseProps,
          statusDistribution: statusDistribution?.statusDistribution || {
            draft: 0,
            review: 0,
            approved: 0,
            implemented: 0,
            cancelled: 0
          },
          totalDecisions: statusDistribution?.totalDecisions || 0,
          onStatusFilter: (status: string) => {
            if (onDataUpdate) {
              onDataUpdate({
                ...sharedData,
                filters: { ...sharedData.filters, statusFilter: status }
              });
            }
          }
        } as StatusOverviewProps;

      case 'recentActivity':
        return {
          ...baseProps,
          activities: recentActivities?.activities || []
        } as RecentActivityProps;

      case 'budgetTracker':
        return {
          ...baseProps,
          totalBudget: budgetData?.totalBudget || 0,
          usedBudget: budgetData?.usedBudget || 0,
          remainingBudget: budgetData?.remainingBudget || 0,
          utilizationRate: budgetData?.utilizationRate || 0
        } as BudgetTrackerProps;

      case 'timelineView':
        return {
          ...baseProps,
          scheduledDecisions: scheduledDecisions?.scheduledDecisions || [],
          viewMode: 'month' as const,
          onViewModeChange: (mode: 'day' | 'week' | 'month') => {
            console.log('View mode changed:', mode);
          }
        } as TimelineViewProps;

      case 'collaborationHub':
        return {
          ...baseProps,
          activeTeamMembers: collaborationData?.activeTeamMembers || [],
          unreadMessages: collaborationData?.unreadMessages || 0,
          onOpenChat: () => console.log('Open chat')
        } as CollaborationHubProps;

      case 'documentManager':
        return {
          ...baseProps,
          attachedDocuments: documentData?.attachedDocuments || 0,
          pendingDocuments: documentData?.pendingDocuments || 0,
          onOpenDocumentManager: () => console.log('Open document manager')
        } as DocumentManagerProps;

      case 'notificationCenter':
        return {
          ...baseProps,
          newNotifications: notificationData?.newNotifications || 0,
          recentNotifications: notificationData?.recentNotifications || [],
          onMarkAsRead: (id: string) => console.log('Mark as read:', id)
        } as NotificationCenterProps;

      case 'performanceMetrics':
        return {
          ...baseProps,
          efficiencyRate: performanceMetrics?.efficiencyRate || 0,
          averageResponseTime: performanceMetrics?.averageResponseTime || '0 يوم',
          successRate: performanceMetrics?.successRate || 0,
          onViewDetails: () => console.log('View performance details')
        } as PerformanceMetricsProps;

      case 'riskAssessment':
        return {
          ...baseProps,
          overallRisk: 'low' as const,
          identifiedRisks: 0,
          managedRisks: 0,
          onOpenRiskAssessment: () => console.log('Open risk assessment')
        } as RiskAssessmentProps;

      case 'aiInsights':
        return {
          ...baseProps,
          insights: [],
          onApplyInsight: (id: string) => console.log('Apply insight:', id)
        } as AIInsightsProps;

      case 'exportOptions':
        return {
          ...baseProps,
          supportedFormats: [
            { format: 'pdf', label: 'PDF', icon: '📄' },
            { format: 'excel', label: 'Excel', icon: '📊' },
            { format: 'csv', label: 'CSV', icon: '📋' }
          ],
          onExport: (format: string) => console.log('Export:', format)
        } as ExportOptionsProps;

      case 'searchFilter':
        return {
          ...baseProps,
          searchQuery: sharedData.filters?.searchQuery || '',
          activeFilters: sharedData.filters || {},
          onSearchChange: (query: string) => {
            if (onDataUpdate) {
              onDataUpdate({
                ...sharedData,
                filters: { ...sharedData.filters, searchQuery: query }
              });
            }
          },
          onFiltersChange: (filters: Record<string, any>) => {
            if (onDataUpdate) {
              onDataUpdate({
                ...sharedData,
                filters: { ...sharedData.filters, ...filters }
              });
            }
          }
        } as SearchFilterProps;

      case 'calendarIntegration':
        return {
          ...baseProps,
          upcomingEvents: [],
          onOpenCalendar: () => console.log('Open calendar')
        } as CalendarIntegrationProps;

      case 'teamManagement':
        return {
          ...baseProps,
          assignedTeamMembers: [],
          onOpenTeamManager: () => console.log('Open team manager')
        } as TeamManagementProps;

      case 'progressTracking':
        return {
          ...baseProps,
          overallProgress: 0,
          completedTasks: 0,
          totalTasks: 0,
          onOpenProgressTracker: () => console.log('Open progress tracker')
        } as ProgressTrackingProps;

      case 'qualityControl':
        return {
          ...baseProps,
          decisionQuality: 0,
          requiredReviews: 0,
          completedReviews: 0,
          onOpenQualityControl: () => console.log('Open quality control')
        } as QualityControlProps;

      case 'auditTrail':
        return {
          ...baseProps,
          recentAudits: [],
          onOpenAuditTrail: () => console.log('Open audit trail')
        } as AuditTrailProps;

      case 'knowledgeBase':
        return {
          ...baseProps,
          relatedArticles: [],
          onOpenKnowledgeBase: () => console.log('Open knowledge base')
        } as KnowledgeBaseProps;

      case 'workflowManager':
        return {
          ...baseProps,
          activeWorkflows: [],
          onOpenWorkflowManager: () => console.log('Open workflow manager')
        } as WorkflowManagerProps;

      case 'complianceChecker':
        return {
          ...baseProps,
          complianceStatus: 'unknown' as const,
          totalRequirements: 0,
          metRequirements: 0,
          onOpenComplianceChecker: () => console.log('Open compliance checker')
        } as ComplianceCheckerProps;

      case 'resourceAllocation':
        return {
          ...baseProps,
          allocatedResources: 0,
          usedResources: 0,
          allocationEfficiency: 0,
          onOpenResourceAllocation: () => console.log('Open resource allocation')
        } as ResourceAllocationProps;

      case 'stakeholderManager':
        return {
          ...baseProps,
          keyStakeholders: [],
          onOpenStakeholderManager: () => console.log('Open stakeholder manager')
        } as StakeholderManagerProps;

      case 'reportingDashboard':
        return {
          ...baseProps,
          availableReports: [],
          onOpenReportingDashboard: () => console.log('Open reporting dashboard')
        } as ReportingDashboardProps;

      default:
        // This should never happen since all feature IDs are properly typed
        return baseProps as any;
    }
  };

  /**
   * دالة تبديل حالة الميزة (إظهار/إخفاء)
   * تتحكم في عرض الميزات في الواجهة
   * @param featureId - معرف الميزة
   */
  const toggleFeature = (featureId: LocalFeatureId) => {
    setActiveFeatures(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    );
  };

  /**
   * دالة تبديل حالة الطي/التوسع للميزة
   * تتحكم في عرض المحتوى المفصل للميزة
   * @param featureId - معرف الميزة
   */
  const toggleFeatureCollapse = (featureId: LocalFeatureId) => {
    setCollapsedFeatures(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    );
  };

  /**
   * دالة تعيين حالة التحميل لميزة
   * تُستخدم لإظهار مؤشر التحميل أثناء العمليات
   * @param featureId - معرف الميزة
   * @param isLoading - حالة التحميل
   */
  const setFeatureLoading = (featureId: LocalFeatureId, isLoading: boolean) => {
    setLoadingFeatures(prev =>
      isLoading
        ? [...prev, featureId]
        : prev.filter(id => id !== featureId)
    );
  };

  /**
   * دالة تعيين رسالة خطأ لميزة
   * تُستخدم لعرض رسائل الخطأ للمستخدم
   * @param featureId - معرف الميزة
   * @param error - رسالة الخطأ
   */
  const setFeatureError = (featureId: LocalFeatureId, error: string | null) => {
    setErrorFeatures(prev => ({
      ...prev,
      [featureId]: error || ''
    }));
  };
  const getResponsiveColSpan = (gridCols: number) => {
    if (gridCols === 1) {
      return 'col-span-1';
    } else if (gridCols === 2) {
      return 'col-span-1 sm:col-span-2 lg:col-span-2';
    } else {
      return `col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-${Math.min(gridCols, 4)} 2xl:col-span-${Math.min(gridCols, 5)}`;
    }
  };
  const activeFeatureConfigs = activeFeatures
    .map(featureId => FEATURE_CONFIG[featureId as LocalFeatureId])
    .filter(Boolean);

  // حساب عدد الأعمدة المطلوبة للشبكة مع تحسين الاستجابة
  const totalGridCols = activeFeatureConfigs.reduce((total, config) => total + config.gridCols, 0);
  const getResponsiveGridClass = () => {
    if (totalGridCols <= 2) {
      return 'grid-cols-1 sm:grid-cols-2';
    } else if (totalGridCols <= 4) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
    } else if (totalGridCols <= 6) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5';
    } else {
      return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6';
    }
  };

  return (
    // الحاوي الرئيسي مع الرسوم المتحركة
    <motion.div
      initial={{ opacity: 0, y: -20 }} // بداية الرسم المتحرك - شفاف ومرتفع
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك - معتم وفي المكان الصحيح
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال السلس
      className={`space-y-4 sm:space-y-6 lg:space-y-8 ${className}`} // أصناف CSS مع المساحات الرأسية المتجاوبة
    >
      {/* رأس الميزات مع التحكم */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} // بداية الرسم المتحرك للرأس
        animate={{ opacity: 1, scale: 1 }} // نهاية الرسم المتحرك للرأس
        transition={{ delay: 0.1, duration: 0.4 }} // تأخير ومدة الانتقال
        className="flex flex-col sm:flex-row sm:items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 lg:p-6 rounded-lg border border-blue-200 gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-lg sm:text-xl">🚀</span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 truncate">
              ميزات القرارات المتقدمة
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              {activeFeatures.length} ميزة نشطة من أصل {Object.keys(FEATURE_CONFIG).length} متاحة
            </p>
          </div>
        </div>

        {/* أدوات التحكم في الميزات */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.05 }} // تأثير التكبير عند التمرير
            whileTap={{ scale: 0.95 }} // تأثير الضغط عند النقر
            onClick={() => {
              // إعادة تعيين جميع الميزات إلى الافتراضي
              setActiveFeatures(Object.keys(FEATURE_CONFIG) as LocalFeatureId[]);
              setCollapsedFeatures([]);
              resetFeatures.mutate();
            }}
            className="px-2 py-1.5 sm:px-3 sm:py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-md hover:bg-blue-700 transition-colors font-medium whitespace-nowrap"
          >
            إعادة تعيين
          </motion.button>
        </div>
      </motion.div>

      {/* شبكة الميزات التفاعلية */}
      <motion.div
        layout // تمكين إعادة ترتيب العناصر تلقائياً
        className={`grid ${getResponsiveGridClass()} gap-3 sm:gap-4 lg:gap-6 auto-rows-fr`}
      >
        <AnimatePresence mode="popLayout">
          {activeFeatureConfigs.map((featureConfig, index) => {
            const FeatureComponent = featureConfig.component;
            const isCollapsed = collapsedFeatures.includes(featureConfig.id);
            const isLoading = loadingFeatures.includes(featureConfig.id);
            const error = errorFeatures[featureConfig.id];

            return (
              <motion.div
                key={featureConfig.id}
                layout // إعادة ترتيب العنصر تلقائياً
                initial={{ opacity: 0, scale: 0.8, y: 20 }} // بداية الرسم المتحرك
                animate={{ opacity: 1, scale: 1, y: 0 }} // نهاية الرسم المتحرك
                exit={{ opacity: 0, scale: 0.8, y: -20 }} // رسم متحرك للخروج
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                  ease: 'easeOut'
                }} // إعدادات الانتقال
                className={getResponsiveColSpan(featureConfig.gridCols)}
              >
                {/* بطاقة الميزة */}
                <motion.div
                  whileHover={{ y: -2 }} // رفع البطاقة عند التمرير
                  className="h-full bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  {/* رأس البطاقة */}
                  <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                      <span className="text-base sm:text-lg flex-shrink-0">{featureConfig.icon}</span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">
                          {featureConfig.title}
                        </h4>
                        <p className="text-xs text-gray-500 truncate">
                          {featureConfig.description}
                        </p>
                      </div>
                    </div>

                    {/* أزرار التحكم في البطاقة */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <motion.button
                        whileHover={{ scale: 1.1 }} // تكبير الزر عند التمرير
                        whileTap={{ scale: 0.9 }} // تصغير الزر عند النقر
                        onClick={() => toggleFeatureCollapse(featureConfig.id)}
                        className="p-1 sm:p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                      >
                        {isCollapsed ? '📖' : '🔽'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleFeature(featureConfig.id)}
                        className="p-1 sm:p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                      >
                        ❌
                      </motion.button>
                    </div>
                  </div>

                  {/* محتوى البطاقة */}
                  <AnimatePresence mode="wait">
                    {!isCollapsed && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} // بداية الرسم المتحرك للمحتوى
                        animate={{ height: 'auto', opacity: 1 }} // نهاية الرسم المتحرك للمحتوى
                        exit={{ height: 0, opacity: 0 }} // رسم متحرك للإغلاق
                        transition={{ duration: 0.3 }} // إعدادات الانتقال
                        className="p-3 sm:p-4"
                      >
                        {/* عرض المكون الخاص بالميزة */}
                        <FeatureComponent
                          {...getFeatureProps(featureConfig.id)}
                        />

                        {/* عرض رسالة الخطأ إذا وُجدت */}
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-xs sm:text-sm text-red-700"
                          >
                            ⚠️ {error}
                          </motion.div>
                        )}

                        {/* مؤشر التحميل */}
                        {isLoading && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-3 flex items-center justify-center py-2"
                          >
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                            <span className="mr-2 text-xs sm:text-sm text-gray-600">جاري التحميل...</span>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* رسالة عدم وجود ميزات نشطة */}
      {activeFeatures.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 sm:py-12 lg:py-16 text-gray-500"
        >
          <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">🎯</div>
          <h3 className="text-base sm:text-lg lg:text-xl font-medium mb-2">لا توجد ميزات نشطة</h3>
          <p className="text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 max-w-md mx-auto px-4">
            فعل الميزات التي تحتاجها لتحسين تجربتك في إدارة القرارات
          </p>
          <button
            onClick={() => {
              setActiveFeatures(Object.keys(FEATURE_CONFIG) as LocalFeatureId[]);
              resetFeatures.mutate();
            }}
            className="px-4 py-2 sm:px-6 sm:py-3 bg-blue-600 text-white text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            تفعيل جميع الميزات
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DecisionHeaderFeatures;
