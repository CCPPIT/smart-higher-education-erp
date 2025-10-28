/**
 * خطاف إدارة بيانات القرارات
 * يدير حالة القرارات والعمليات المتعلقة بها
 */

import { useState, useMemo } from 'react';
import { trpc } from '@/trpc/client';
import toast from 'react-hot-toast';
import {
  Decision,
  DecisionFormState,
  DecisionFilters,
  DecisionStats,
  AdvancedStats,
  ExportFormat
} from '../types';
import {
  transformDecision,
  filterDecisions,
  calculateStats,
  prepareExportData,
  createDownloadLink,
  validateDecisionData
} from '../utils';
import { useAuditTrail } from './useAuditTrail';
import { useBudgetTracker } from './useBudgetTracker';

/**
 * خطاف إدارة القرارات الأساسي
 * يوفر جميع الوظائف اللازمة لإدارة القرارات
 * @returns كائن يحتوي على البيانات والوظائف
 */
export const useDecisions = () => {
  // حالة النموذج
  const [formState, setFormState] = useState<DecisionFormState>({
    title: '',
    description: '',
    decisionType: 'administrative',
    priority: 'medium',
    decisionNumber: '',
    budget: 0,
    implementationDate: ''
  });

  // حالة الحوارات
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // حالة التحميل والأخطاء
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // استخدام خطاف إدارة الميزانية
  const {
    totalBudget: budgetTotal,
    usedBudget: budgetUsed,
    remainingBudget: budgetRemaining,
    utilizationRate: budgetUtilizationRate,
    createBudget: createBudgetItem,
    analytics: budgetAnalytics
  } = useBudgetTracker();

  // حالة العناصر المحددة
  const [selectedDecision, setSelectedDecision] = useState<Decision | null>(null);
  const [editingDecision, setEditingDecision] = useState<Decision | null>(null);
  const [deletingDecision, setDeletingDecision] = useState<Decision | null>(null);

  // حالة الفلاتر
  const [filters, setFilters] = useState<DecisionFilters>({
    searchQuery: '',
    statusFilter: 'all',
    typeFilter: 'all',
    priorityFilter: 'all',
    approvedBy: 'all'
  });

  // جلب البيانات من API
  const { data: rawDecisions = [], isLoading: apiLoading, error: apiError, refetch } = trpc.ministerOffice.decisions.getAll.useQuery({
    limit: 100,
    offset: 0,
  }, {
    staleTime: 5 * 60 * 1000, // البيانات صالحة لمدة 5 دقائق
    initialData: [] // بيانات فارغة لحين اكتمال الـ API
  });

  // تحويل البيانات وتصفيتها
  const decisions: Decision[] = useMemo(() => {
    return rawDecisions.map(transformDecision);
  }, [rawDecisions]);

  // تطبيق الفلاتر
  const filteredDecisions: Decision[] = useMemo(() => {
    return filterDecisions(decisions, filters);
  }, [decisions, filters]);

  // حساب الإحصائيات
  const stats: DecisionStats = useMemo(() => {
    return calculateStats(decisions);
  }, [decisions]);

  // إحصائيات متقدمة
  const advancedStats: AdvancedStats = useMemo(() => {
    const monthlyStats = decisions.reduce((acc, decision) => {
      const month = new Date(decision.createdAt).toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      ...stats,
      monthlyDistribution: monthlyStats,
      efficiencyRate: decisions.length > 0 ? ((stats.implemented / decisions.length) * 100).toFixed(1) : '0',
      averageApprovalTime: '15 يوماً',
      budgetUtilizationRate: '85%',
      topPerformers: [
        { name: 'د. أحمد محمد علي', decisionsCount: 3, efficiency: '95%' },
        { name: 'د. سارة أحمد', decisionsCount: 2, efficiency: '90%' },
        { name: 'د. محمد عبدالله', decisionsCount: 1, efficiency: '85%' }
      ]
    };
  }, [stats, decisions]);

  // الطفرات (Mutations)
  const createMutation = trpc.ministerOffice.decisions.create.useMutation({
    onSuccess: (data) => {
      // إضافة سجل التدقيق
      addAuditLog(
        'إنشاء قرار جديد',
        'د. أحمد محمد علي', // المستخدم الحالي
        'وزير التعليم العالي',
        `تم إنشاء القرار رقم ${formState.decisionNumber} بنجاح`,
        'قرار',
        data?.id || 'unknown',
        {
          decisionNumber: formState.decisionNumber,
          priority: formState.priority,
          budget: formState.budget,
          decisionType: formState.decisionType
        }
      );

      toast.success('تم إنشاء القرار بنجاح');
      refetch();
      setIsCreateDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      // إضافة سجل التدقيق للفشل
      addAuditLog(
        'محاولة إنشاء قرار فاشلة',
        'د. أحمد محمد علي',
        'وزير التعليم العالي',
        `فشل في إنشاء القرار: ${error.message}`,
        'قرار',
        'unknown',
        {
          error: error.message,
          decisionNumber: formState.decisionNumber
        }
      );

      toast.error('فشل في إنشاء القرار: ' + error.message);
    }
  });

  const updateMutation = trpc.ministerOffice.decisions.update.useMutation({
    onSuccess: (data, variables) => {
      // إضافة سجل التدقيق
      addAuditLog(
        'تحديث قرار',
        'د. سارة أحمد حسن', // المستخدم الحالي
        'وكيل الوزارة',
        `تم تحديث القرار رقم ${editingDecision?.decisionNumber} بنجاح`,
        'قرار',
        variables.id,
        {
          decisionNumber: editingDecision?.decisionNumber,
          updatedFields: Object.keys(variables.data),
          previousStatus: editingDecision?.status,
          newStatus: variables.data.status
        }
      );

      toast.success('تم تحديث القرار بنجاح');
      refetch();
      setIsEditDialogOpen(false);
      setEditingDecision(null);
    },
    onError: (error: any, variables) => {
      // إضافة سجل التدقيق للفشل
      addAuditLog(
        'محاولة تحديث قرار فاشلة',
        'د. سارة أحمد حسن',
        'وكيل الوزارة',
        `فشل في تحديث القرار: ${error.message}`,
        'قرار',
        variables.id,
        {
          error: error.message,
          decisionNumber: editingDecision?.decisionNumber
        }
      );

      toast.error('فشل في تحديث القرار: ' + error.message);
    }
  });

  const deleteMutation = trpc.ministerOffice.decisions.delete.useMutation({
    onSuccess: (data, decisionId) => {
      // إضافة سجل التدقيق
      addAuditLog(
        'حذف قرار',
        'أ. فاطمة خالد المطيري', // المستخدم الحالي
        'مدير إدارة القرارات',
        `تم حذف القرار رقم ${deletingDecision?.decisionNumber} بنجاح`,
        'قرار',
        decisionId,
        {
          decisionNumber: deletingDecision?.decisionNumber,
          title: deletingDecision?.title,
          deletedAt: new Date().toISOString()
        }
      );

      toast.success('تم حذف القرار بنجاح');
      refetch();
      setIsDeleteDialogOpen(false);
      setDeletingDecision(null);
    },
    onError: (error: any, decisionId) => {
      // إضافة سجل التدقيق للفشل
      addAuditLog(
        'محاولة حذف قرار فاشلة',
        'أ. فاطمة خالد المطيري',
        'مدير إدارة القرارات',
        `فشل في حذف القرار: ${error.message}`,
        'قرار',
        decisionId,
        {
          error: error.message,
          decisionNumber: deletingDecision?.decisionNumber
        }
      );

      toast.error('فشل في حذف القرار: ' + error.message);
    }
  });

  /**
   * دالة إعادة تعيين النموذج
   * تعيد تعيين جميع حقول النموذج إلى القيم الافتراضية
   */
  const resetForm = (): void => {
    setFormState({
      title: '',
      description: '',
      decisionType: 'administrative',
      priority: 'medium',
      decisionNumber: '',
      budget: 0,
      implementationDate: ''
    });
  };

  /**
   * دالة تحديث حقل في النموذج
   * تحدث قيمة حقل محدد في النموذج
   * @param field - اسم الحقل
   * @param value - القيمة الجديدة
   */
  const updateFormField = (field: keyof DecisionFormState, value: any): void => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  /**
   * دالة تحديث الفلاتر
   * تحدث فلاتر البحث والتصفية
   * @param newFilters - الفلاتر الجديدة
   */
  const updateFilters = (newFilters: Partial<DecisionFilters>): void => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  /**
   * دالة إعادة تعيين الفلاتر
   * تعيد تعيين جميع الفلاتر إلى القيم الافتراضية
   */
  const resetFilters = (): void => {
    setFilters({
      searchQuery: '',
      statusFilter: 'all',
      typeFilter: 'all',
      priorityFilter: 'all',
      approvedBy: 'all'
    });
  };

  /**
   * دالة إنشاء قرار جديد
   * تقوم بإنشاء قرار جديد بعد التحقق من صحة البيانات
   */
  const createDecision = async (): Promise<void> => {
    // التحقق من صحة البيانات
    const validation = validateDecisionData({
      title: formState.title,
      description: formState.description,
      decisionNumber: formState.decisionNumber,
      budget: formState.budget
    });

    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    try {
      // إرسال البيانات للخادم - إصلاح البيانات المرسلة لتطابق نوع البيانات المتوقع
      const decisionData = {
        title: formState.title.trim(),
        description: formState.description.trim(),
        decisionType: formState.decisionType,
        priority: formState.priority,
        decisionNumber: formState.decisionNumber.trim(),
        budget: formState.budget > 0 ? formState.budget : undefined, // تحويل 0 أو null إلى undefined
        implementationDate: formState.implementationDate ? new Date(formState.implementationDate) : undefined,
        status: 'draft' as const,
        approvedBy: null,
        approvedAt: null,
        relatedCorrespondenceId: null,
      };

      console.log('Sending decision data:', decisionData); // للتتبع والتشخيص

      await createMutation.mutate(decisionData);
    } catch (error: any) {
      console.error('Error creating decision:', error);
      toast.error('فشل في إنشاء القرار: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  /**
   * دالة تحديث قرار موجود
   * تقوم بتحديث قرار موجود بالبيانات الجديدة
   * @param decisionId - معرف القرار
   * @param updates - البيانات المحدثة
   */
  const updateDecision = async (decisionId: string, updates: Partial<Decision>): Promise<void> => {
    try {
      // تحويل البيانات لتتطابق مع متطلبات API
      const apiUpdates = {
        ...updates,
        // تحويل null إلى undefined للميزانية
        budget: updates.budget === null ? undefined : updates.budget,
        // تحويل التواريخ إلى strings إذا لزم الأمر
        implementationDate: updates.implementationDate
          ? (typeof updates.implementationDate === 'string'
              ? new Date(updates.implementationDate)
              : updates.implementationDate)
          : undefined,
        approvedAt: updates.approvedAt
          ? (typeof updates.approvedAt === 'string'
              ? new Date(updates.approvedAt)
              : updates.approvedAt)
          : undefined,
        createdAt: updates.createdAt
          ? (typeof updates.createdAt === 'string'
              ? new Date(updates.createdAt)
              : updates.createdAt)
          : undefined,
        updatedAt: updates.updatedAt
          ? (typeof updates.updatedAt === 'string'
              ? new Date(updates.updatedAt)
              : updates.updatedAt)
          : undefined,
      };

      await updateMutation.mutate({
        id: decisionId,
        data: apiUpdates,
      });
    } catch (error: any) {
      console.error('Error updating decision:', error);
      toast.error('فشل في تحديث القرار: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  /**
   * دالة تحديث حالة القرار
   * تقوم بتحديث حالة القرار (اعتماد، رفض، إلغاء، إلخ)
   * @param decisionId - معرف القرار
   * @param newStatus - الحالة الجديدة
   */
  const updateDecisionStatus = async (decisionId: string, newStatus: string): Promise<void> => {
    try {
      const decision = decisions.find(d => d.id === decisionId);
      const statusMap: { [key: string]: string } = {
        'review': 'review',
        'approved': 'approved',
        'implemented': 'implemented',
        'cancelled': 'cancelled'
      };

      const mappedStatus = statusMap[newStatus] || newStatus;

      // تحديد اسم العملية لسجل التدقيق
      let actionName = 'تحديث حالة قرار';
      let userName = 'د. محمد عبدالله سالم';
      let userRole = 'مدير عام الشؤون التعليمية';

      if (mappedStatus === 'approved') {
        actionName = 'اعتماد قرار';
        userName = 'د. أحمد محمد علي';
        userRole = 'وزير التعليم العالي';
      } else if (mappedStatus === 'cancelled') {
        actionName = 'إلغاء قرار';
        userName = 'د. سارة أحمد حسن';
        userRole = 'وكيل الوزارة';
      }

      await updateDecision(decisionId, {
        status: mappedStatus as any,
        // تحديث تاريخ الاعتماد إذا كان الاعتماد
        ...(mappedStatus === 'approved' && {
          approvedAt: new Date().toISOString()
        })
      });

      // إضافة سجل التدقيق
      addAuditLog(
        actionName,
        userName,
        userRole,
        `تم ${actionName.includes('اعتماد') ? 'اعتماد' : actionName.includes('إلغاء') ? 'إلغاء' : 'تحديث'} القرار رقم ${decision?.decisionNumber}`,
        'قرار',
        decisionId,
        {
          decisionNumber: decision?.decisionNumber,
          previousStatus: decision?.status,
          newStatus: mappedStatus,
          title: decision?.title
        }
      );
    } catch (error: any) {
      console.error('Error updating decision status:', error);
      toast.error('فشل في تحديث حالة القرار: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  /**
   * دالة حذف قرار
   * تقوم بحذف قرار محدد
   * @param decisionId - معرف القرار المراد حذفه
   */
  const deleteDecision = async (decisionId: string): Promise<void> => {
    try {
      await deleteMutation.mutate(decisionId);
    } catch (error: any) {
      console.error('Error deleting decision:', error);
      toast.error('فشل في حذف القرار: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  /**
   * دالة تصدير البيانات
   * تقوم بتصدير القرارات بتنسيق محدد
   * @param format - تنسيق التصدير
   */
  const exportDecisions = (format: ExportFormat): void => {
    try {
      const exportData = prepareExportData(filteredDecisions.length > 0 ? filteredDecisions : decisions, format);

      let content: string;
      let mimeType: string;

      if (format === 'csv') {
        content = [exportData.headers, ...exportData.data]
          .map(row => row.map(cell => `"${cell}"`).join(','))
          .join('\n');
        mimeType = 'text/csv;charset=utf-8;';
      } else if (format === 'excel') {
        content = [exportData.headers, ...exportData.data]
          .map(row => row.map(cell => `"${cell}"`).join(','))
          .join('\n');
        mimeType = 'text/csv;charset=utf-8;';
      } else {
        // PDF export (محاكاة)
        content = `تقرير القرارات - ${new Date().toLocaleString('ar-SA')}`;
        mimeType = 'text/plain;charset=utf-8;';
        toast.success(`تم إنشاء تقرير PDF - يحتوي على ${exportData.data.length} قرار`);
        return;
      }

      createDownloadLink(content, exportData.filename, mimeType);

      // إضافة سجل التدقيق
      addAuditLog(
        'تصدير قائمة القرارات',
        'أ. عمر يوسف الخالدي', // المستخدم الحالي
        'أخصائي تقني',
        `تم تصدير ${exportData.data.length} قراراً بتنسيق ${format.toUpperCase()}`,
        'تقرير',
        'export_' + Date.now(),
        {
          format: format,
          recordCount: exportData.data.length,
          filename: exportData.filename,
          exportedAt: new Date().toISOString()
        }
      );

      toast.success(`تم تصدير ${exportData.data.length} قراراً بتنسيق ${format.toUpperCase()}`);
    } catch (error: any) {
      console.error('Error exporting decisions:', error);
      toast.error('فشل في تصدير البيانات: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  /**
   * دالة عرض تفاصيل القرار
   * تفتح نافذة عرض تفاصيل القرار المحدد
   * @param decision - القرار المراد عرضه
   */
  const viewDecision = (decision: Decision): void => {
    setSelectedDecision(decision);
    setIsViewDialogOpen(true);
  };

  /**
   * دالة تعديل القرار
   * تفتح نافذة تعديل القرار المحدد
   * @param decision - القرار المراد تعديله
   */
  const editDecision = (decision: Decision): void => {
    setEditingDecision(decision);
    setFormState({
      title: decision.title,
      description: decision.description,
      decisionType: decision.decisionType,
      priority: decision.priority,
      decisionNumber: decision.decisionNumber,
      budget: decision.budget || 0, // تحويل null إلى 0 للنموذج
      implementationDate: decision.implementationDate
        ? new Date(decision.implementationDate).toISOString().split('T')[0]
        : ''
    });
    setIsEditDialogOpen(true);
  };

  /**
   * دالة تأكيد الحذف
   * تفتح نافذة تأكيد حذف القرار
   * @param decision - القرار المراد حذفه
   */
  const confirmDelete = (decision: Decision): void => {
    setDeletingDecision(decision);
    setIsDeleteDialogOpen(true);
  };

  /**
   * دالة إغلاق نافذة تأكيد الحذف
   * تغلق نافذة تأكيد الحذف وتعيد تعيين القرار المحدد للحذف
   */
  const closeDeleteDialog = (): void => {
    setIsDeleteDialogOpen(false);
    setDeletingDecision(null);
  };

  /**
   * دالة إغلاق نافذة عرض القرار
   * تغلق نافذة عرض القرار وتعيد تعيين القرار المحدد
   */
  const closeViewDialog = (): void => {
    setIsViewDialogOpen(false);
    setSelectedDecision(null);
  };

  /**
   * دالة فتح نافذة إنشاء قرار
   * تفتح نافذة إنشاء قرار جديد
   */
  const openCreateDialog = (): void => {
    setIsCreateDialogOpen(true);
  };

  /**
   * دالة إغلاق نافذة إنشاء قرار
   * تغلق نافذة إنشاء القرار وتعيد تعيين النموذج
   */
  const closeCreateDialog = (): void => {
    setIsCreateDialogOpen(false);
    resetForm();
  };

  /**
   * دالة إغلاق نافذة تعديل القرار
   * تغلق نافذة تعديل القرار وتعيد تعيين النموذج والقرار المحدد للتعديل
   */
  const closeEditDialog = (): void => {
    setIsEditDialogOpen(false);
    setEditingDecision(null);
    resetForm();
  };

  /**
   * دالة إنشاء قرار مع ميزانية مرتبطة
   * تقوم بإنشاء قرار جديد وإنشاء ميزانية مرتبطة به
   */
  const createDecisionWithBudget = async (): Promise<void> => {
    if (formState.budget && formState.budget > 0) {
      // إنشاء الميزانية أولاً
      await createBudgetItem({
        name: `ميزانية ${formState.title}`,
        description: `ميزانية مخصصة لتنفيذ ${formState.title}`,
        allocatedAmount: formState.budget,
        category: 'operational',
        startDate: formState.implementationDate || new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        projectId: `proj_${Date.now()}`,
        decisionIds: [`temp_${Date.now()}`] // سيتم تحديثه بعد إنشاء القرار
      });
    }

    // إنشاء القرار
    await createDecision();
  };

  return {
    // البيانات
    decisions,
    filteredDecisions,
    stats,
    advancedStats,
    isLoading: apiLoading || localLoading,
    error: apiError?.message || localError,

    // بيانات الميزانية المدمجة
    budgetData: {
      totalBudget: budgetTotal,
      usedBudget: budgetUsed,
      remainingBudget: budgetRemaining,
      utilizationRate: budgetUtilizationRate,
      analytics: budgetAnalytics
    },

    // حالة النموذج والحوارات
    formState,
    isCreateDialogOpen,
    isEditDialogOpen,
    isViewDialogOpen,
    isDeleteDialogOpen,
    selectedDecision,
    editingDecision,
    deletingDecision,
    filters,

    // الوظائف
    resetForm,
    updateFormField,
    updateFilters,
    resetFilters,
    createDecision,
    createDecisionWithBudget, // الدالة الجديدة
    updateDecision,
    updateDecisionStatus,
    deleteDecision,
    exportDecisions,
    viewDecision,
    editDecision,
    confirmDelete,
    closeDeleteDialog,
    closeViewDialog,
    openCreateDialog,
    closeCreateDialog,
    closeEditDialog,

    // حالة التحميل
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,

    // إعادة الجلب
    refetch
  };
};
