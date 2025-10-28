/**
 * Hooks مخصصة لميزات رأس القرارات
 * تستخدم tRPC لجلب البيانات وإدارة العمليات
 */

import { trpc } from '@/trpc/client';

/**
 * 🎯 Hook لجلب إحصائيات القرارات السريعة
 */
export const useQuickStats = (options?: {
  dateFrom?: Date;
  dateTo?: Date;
}) => {
  return trpc.decisionHeaderFeatures.getQuickStats.useQuery(options || {}, {
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 30 * 1000, // Refetch every 30 seconds
  });
};

/**
 * 🔍 Hook لجلب توزيع الأولويات
 */
export const usePriorityDistribution = () => {
  return trpc.decisionHeaderFeatures.getPriorityDistribution.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * 📊 Hook لجلب توزيع الحالات
 */
export const useStatusDistribution = () => {
  return trpc.decisionHeaderFeatures.getStatusDistribution.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * 🕐 Hook لجلب الأنشطة الحديثة
 */
export const useRecentActivities = (limit: number = 10) => {
  return trpc.decisionHeaderFeatures.getRecentActivities.useQuery({ limit }, {
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

/**
 * 💰 Hook لجلب بيانات الميزانية
 */
export const useBudgetData = () => {
  return trpc.decisionHeaderFeatures.getBudgetData.useQuery(undefined, {
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

/**
 * 📅 Hook لجلب القرارات المجدولة
 */
export const useScheduledDecisions = (options?: {
  dateFrom?: Date;
  dateTo?: Date;
}) => {
  return trpc.decisionHeaderFeatures.getScheduledDecisions.useQuery(options || {}, {
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * 👥 Hook لجلب بيانات التعاون
 */
export const useCollaborationData = () => {
  return trpc.decisionHeaderFeatures.getCollaborationData.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * 📄 Hook لجلب بيانات الوثائق
 */
export const useDocumentData = () => {
  return trpc.decisionHeaderFeatures.getDocumentData.useQuery(undefined, {
    staleTime: 10 * 60 * 1000,
  });
};

/**
 * 🔔 Hook لجلب بيانات الإشعارات
 */
export const useNotificationData = (limit: number = 10) => {
  return trpc.decisionHeaderFeatures.getNotificationData.useQuery({ limit }, {
    staleTime: 2 * 60 * 1000,
  });
};

/**
 * 📈 Hook لجلب مقاييس الأداء
 */
export const usePerformanceMetrics = () => {
  return trpc.decisionHeaderFeatures.getPerformanceMetrics.useQuery(undefined, {
    staleTime: 10 * 60 * 1000,
  });
};

/**
 * 🔄 Hook لتحديث البيانات المشتركة
 */
export const useUpdateSharedData = () => {
  const utils = trpc.useUtils();

  return trpc.decisionHeaderFeatures.updateSharedData.useMutation({
    onSuccess: () => {
      // إعادة جلب جميع البيانات بعد التحديث
      utils.decisionHeaderFeatures.invalidate();
    },
  });
};

/**
 * 🎛️ Hook شامل لإدارة حالة الميزات
 */
export const useDecisionHeaderFeatures = () => {
  // جلب جميع البيانات المطلوبة
  const quickStats = useQuickStats();
  const priorityDistribution = usePriorityDistribution();
  const statusDistribution = useStatusDistribution();
  const recentActivities = useRecentActivities();
  const budgetData = useBudgetData();
  const scheduledDecisions = useScheduledDecisions();
  const collaborationData = useCollaborationData();
  const documentData = useDocumentData();
  const notificationData = useNotificationData();
  const performanceMetrics = usePerformanceMetrics();

  // دالة تحديث البيانات المشتركة
  const updateSharedData = useUpdateSharedData();

  // دالة إعادة تعيين جميع الميزات
  const resetFeatures = trpc.decisionHeaderFeatures.resetFeatures.useMutation({
    onSuccess: () => {
      // إعادة جلب جميع البيانات
      window.location.reload();
    },
  });

  // البيانات المشتركة المُحسّنة
  const sharedData = {
    stats: {
      total: quickStats.data?.totalDecisions || 0,
      approved: quickStats.data?.approvedDecisions || 0,
      draft: statusDistribution.data?.statusDistribution?.draft || 0,
      review: statusDistribution.data?.statusDistribution?.review || 0,
      implemented: statusDistribution.data?.statusDistribution?.implemented || 0,
      cancelled: statusDistribution.data?.statusDistribution?.cancelled || 0,
      totalBudget: budgetData.data?.totalBudget || 0,
      usedBudget: budgetData.data?.usedBudget || 0,
      remainingBudget: budgetData.data?.remainingBudget || 0,
      budgetUtilizationRate: budgetData.data?.utilizationRate || 0,
      efficiencyRate: performanceMetrics.data?.efficiencyRate || 0,
      averageResponseTime: performanceMetrics.data?.averageResponseTime || '0 يوم',
      successRate: performanceMetrics.data?.successRate || 0,
      priorityCounts: priorityDistribution.data?.priorityCounts || {
        high: 0,
        medium: 0,
        low: 0,
        urgent: 0,
      },
    },
    filters: {
      priorityFilter: priorityDistribution.data?.selectedPriority || 'all',
      statusFilter: statusDistribution.data?.onStatusFilter ? 'all' : 'all',
      searchQuery: '',
    },
    recentActivity: recentActivities.data?.activities || [],
    scheduledDecisions: scheduledDecisions.data?.scheduledDecisions || [],
    activeTeamMembers: collaborationData.data?.activeTeamMembers || [],
    unreadMessages: collaborationData.data?.unreadMessages || 0,
    attachedDocuments: documentData.data?.attachedDocuments || 0,
    pendingDocuments: documentData.data?.pendingDocuments || 0,
    newNotifications: notificationData.data?.newNotifications || 0,
    recentNotifications: notificationData.data?.recentNotifications || [],
    overallProgress: 0,
    completedTasks: 0,
    totalTasks: 0,
    decisionQuality: 0,
    requiredReviews: 0,
    completedReviews: 0,
    recentAudits: [],
    relatedArticles: [],
    activeWorkflows: [],
    complianceStatus: 'unknown',
    totalRequirements: 0,
    metRequirements: 0,
    allocatedResources: 0,
    usedResources: 0,
    allocationEfficiency: 0,
    keyStakeholders: [],
    availableReports: [],
    aiInsights: [],
    upcomingEvents: [],
    assignedTeamMembers: [],
  };

  // حالة التحميل العامة
  const isLoading = quickStats.isLoading ||
           priorityDistribution.isLoading ||
           statusDistribution.isLoading ||
           recentActivities.isLoading ||
           budgetData.isLoading ||
           scheduledDecisions.isLoading ||
           collaborationData.isLoading ||
           documentData.isLoading ||
           notificationData.isLoading ||
           performanceMetrics.isLoading;

  // الأخطاء العامة
  const errors: string[] = [];
  if (quickStats.error) errors.push('خطأ في الإحصائيات');
  if (priorityDistribution.error) errors.push('خطأ في توزيع الأولويات');
  if (statusDistribution.error) errors.push('خطأ في توزيع الحالات');
  if (recentActivities.error) errors.push('خطأ في الأنشطة الحديثة');
  if (budgetData.error) errors.push('خطأ في بيانات الميزانية');
  if (scheduledDecisions.error) errors.push('خطأ في القرارات المجدولة');
  if (collaborationData.error) errors.push('خطأ في بيانات التعاون');
  if (documentData.error) errors.push('خطأ في بيانات الوثائق');
  if (notificationData.error) errors.push('خطأ في الإشعارات');
  if (performanceMetrics.error) errors.push('خطأ في مقاييس الأداء');

  return {
    // البيانات
    sharedData,
    isLoading,
    errors,

    // العمليات
    updateSharedData,
    resetFeatures,

    // البيانات المفردة لكل ميزة
    quickStats: quickStats.data,
    priorityDistribution: priorityDistribution.data,
    statusDistribution: statusDistribution.data,
    recentActivities: recentActivities.data,
    budgetData: budgetData.data,
    scheduledDecisions: scheduledDecisions.data,
    collaborationData: collaborationData.data,
    documentData: documentData.data,
    notificationData: notificationData.data,
    performanceMetrics: performanceMetrics.data,

    // إعادة الجلب
    refetchAll: () => {
      quickStats.refetch();
      priorityDistribution.refetch();
      statusDistribution.refetch();
      recentActivities.refetch();
      budgetData.refetch();
      scheduledDecisions.refetch();
      collaborationData.refetch();
      documentData.refetch();
      notificationData.refetch();
      performanceMetrics.refetch();
    },
  };
};
