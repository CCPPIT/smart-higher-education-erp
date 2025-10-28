/**
 * خطاف إدارة متتبع الميزانية
 * يدير الميزانيات والعمليات المالية المتعلقة بالقرارات
 * مع إمكانيات التحليل والتنبؤ والتكامل مع النظام المالي
 */

import { useState, useMemo, useCallback, useEffect } from 'react';
import { BudgetItem, BudgetTransaction } from '../utils/budgetData';
import { generateMockBudgetData } from '../utils/budgetData';
import { toast } from 'react-hot-toast';

export interface BudgetAnalytics {
  totalAllocated: number;
  totalUsed: number;
  totalRemaining: number;
  overallUtilizationRate: number;
  categoryBreakdown: Record<string, number>;
  monthlyTrends: Array<{ month: string; allocated: number; used: number }>;
  topSpenders: Array<{ category: string; amount: number; percentage: number }>;
  projectedExpenditure: number;
  budgetHealth: 'excellent' | 'good' | 'warning' | 'critical';
  alerts: Array<{ type: 'warning' | 'error' | 'info'; message: string; threshold: number }>;
}

export interface BudgetFilters {
  searchQuery: string;
  categoryFilter: string;
  statusFilter: string;
  dateFrom: string;
  dateTo: string;
  amountMin: number;
  amountMax: number;
}

/**
 * خطاف إدارة متتبع الميزانية
 * يوفر جميع الوظائف اللازمة لإدارة الميزانيات المالية
 */
export const useBudgetTracker = () => {
  // حالة الميزانيات
  const [budgets, setBudgets] = useState<BudgetItem[]>([]);
  const [transactions, setTransactions] = useState<BudgetTransaction[]>([]);

  // حالة النماذج والحوارات
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<BudgetItem | null>(null);
  const [editingBudget, setEditingBudget] = useState<BudgetItem | null>(null);

  // حالة الفلاتر
  const [filters, setFilters] = useState<BudgetFilters>({
    searchQuery: '',
    categoryFilter: 'all',
    statusFilter: 'all',
    dateFrom: '',
    dateTo: '',
    amountMin: 0,
    amountMax: Infinity
  });

  // حالة النماذج
  const [budgetForm, setBudgetForm] = useState({
    name: '',
    description: '',
    allocatedAmount: 0,
    category: 'operational' as BudgetItem['category'],
    startDate: '',
    endDate: '',
    projectId: '',
    decisionIds: [] as string[]
  });

  const [transactionForm, setTransactionForm] = useState({
    budgetId: '',
    type: 'expense' as BudgetTransaction['type'],
    amount: 0,
    description: '',
    category: '',
    reference: '',
    attachments: [] as File[]
  });

  // حالة التحميل والأخطاء
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // جلب البيانات من API - تعطيل مؤقت لحل مشكلة tRPC
  // const { data: rawBudgets = [], isLoading: apiLoading, error: apiError, refetch } = trpc.ministerOffice.budget.getAll.useQuery({
  //   limit: 100,
  //   offset: 0
  // }, {
  //   staleTime: 2 * 60 * 1000, // البيانات صالحة لمدة دقيقتين
  // });

  // استخدام بيانات تجريبية مؤقتاً
  const rawBudgets = generateMockBudgetData(10);
  const apiLoading = false;
  const apiError = undefined;
  const refetch = () => {};

  // تحويل البيانات وتصفيتها
  const budgetItems: BudgetItem[] = useMemo(() => {
    return rawBudgets.map(transformBudgetItem);
  }, [rawBudgets]);

  // تطبيق الفلاتر
  const filteredBudgets = useMemo(() => {
    let filtered = [...budgetItems];

    // فلترة البحث
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(budget =>
        budget.name.toLowerCase().includes(query) ||
        budget.description.toLowerCase().includes(query) ||
        budget.category.toLowerCase().includes(query)
      );
    }

    // فلترة الفئة
    if (filters.categoryFilter !== 'all') {
      filtered = filtered.filter(budget => budget.category === filters.categoryFilter);
    }

    // فلترة الحالة
    if (filters.statusFilter !== 'all') {
      filtered = filtered.filter(budget => budget.status === filters.statusFilter);
    }

    // فلترة التاريخ
    if (filters.dateFrom) {
      filtered = filtered.filter(budget => budget.startDate >= filters.dateFrom);
    }
    if (filters.dateTo) {
      filtered = filtered.filter(budget => budget.endDate <= filters.dateTo);
    }

    // فلترة المبلغ
    filtered = filtered.filter(budget =>
      budget.allocatedAmount >= filters.amountMin &&
      budget.allocatedAmount <= filters.amountMax
    );

    return filtered;
  }, [budgetItems, filters]);

  // التحليلات المالية
  const analytics: BudgetAnalytics = useMemo(() => {
    const totalAllocated = filteredBudgets.reduce((sum, budget) => sum + budget.allocatedAmount, 0);
    const totalUsed = filteredBudgets.reduce((sum, budget) => sum + budget.usedAmount, 0);
    const totalRemaining = filteredBudgets.reduce((sum, budget) => sum + budget.remainingAmount, 0);
    const overallUtilizationRate = totalAllocated > 0 ? (totalUsed / totalAllocated) * 100 : 0;

    // تحليل حسب الفئة
    const categoryBreakdown = filteredBudgets.reduce((acc, budget) => {
      acc[budget.category] = (acc[budget.category] || 0) + budget.allocatedAmount;
      return acc;
    }, {} as Record<string, number>);

    // الاتجاهات الشهرية
    const monthlyTrends = generateMonthlyTrends(filteredBudgets);

    // أكبر المنفقين
    const topSpenders = Object.entries(categoryBreakdown)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalAllocated > 0 ? (amount / totalAllocated) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // التنبؤ بالإنفاق
    const projectedExpenditure = calculateProjectedExpenditure(filteredBudgets, transactions);

    // تقييم صحة الميزانية
    const budgetHealth = determineBudgetHealth(overallUtilizationRate, filteredBudgets);

    // التنبيهات
    const alerts = generateBudgetAlerts(filteredBudgets, overallUtilizationRate);

    return {
      totalAllocated,
      totalUsed,
      totalRemaining,
      overallUtilizationRate,
      categoryBreakdown,
      monthlyTrends,
      topSpenders,
      projectedExpenditure,
      budgetHealth,
      alerts
    };
  }, [filteredBudgets, transactions]);

  // تحويل عنصر الميزانية
  function transformBudgetItem(raw: any): BudgetItem {
    const allocatedAmount = raw.allocatedAmount || 0;
    const usedAmount = raw.usedAmount || 0;
    const utilizationRate = allocatedAmount > 0 ? (usedAmount / allocatedAmount) * 100 : 0;

    return {
      id: raw.id,
      name: raw.name,
      description: raw.description,
      allocatedAmount,
      usedAmount,
      remainingAmount: allocatedAmount - usedAmount,
      utilizationRate,
      category: raw.category || 'operational',
      status: raw.status || 'active',
      startDate: raw.startDate || new Date().toISOString().split('T')[0],
      endDate: raw.endDate || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: raw.createdAt || new Date().toISOString(),
      updatedAt: raw.updatedAt || new Date().toISOString(),
      createdBy: raw.createdBy || 'system',
      approvedBy: raw.approvedBy,
      approvedAt: raw.approvedAt,
      projectId: raw.projectId,
      decisionIds: raw.decisionIds || [],
      metadata: raw.metadata
    };
  }

  // إنشاء الاتجاهات الشهرية
  function generateMonthlyTrends(budgets: BudgetItem[]) {
    const trends: Array<{ month: string; allocated: number; used: number }> = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const month = date.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' });

      const monthBudgets = budgets.filter(budget => {
        const startDate = new Date(budget.startDate);
        return startDate.getMonth() === date.getMonth() &&
               startDate.getFullYear() === date.getFullYear();
      });

      const allocated = monthBudgets.reduce((sum, budget) => sum + budget.allocatedAmount, 0);
      const used = monthBudgets.reduce((sum, budget) => sum + budget.usedAmount, 0);

      trends.push({ month, allocated, used });
    }

    return trends;
  }

  // حساب الإنفاق المتوقع
  function calculateProjectedExpenditure(budgets: BudgetItem[], transactions: BudgetTransaction[]): number {
    const activeBudgets = budgets.filter(b => b.status === 'active');
    const avgMonthlySpend = transactions
      .filter(t => t.type === 'expense' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0) / 6; // متوسط 6 أشهر

    const remainingMonths = activeBudgets.reduce((sum, budget) => {
      const endDate = new Date(budget.endDate);
      const monthsRemaining = Math.max(0, (endDate.getTime() - Date.now()) / (30 * 24 * 60 * 60 * 1000));
      return sum + monthsRemaining;
    }, 0);

    return avgMonthlySpend * remainingMonths;
  }

  // تحديد صحة الميزانية
  function determineBudgetHealth(utilizationRate: number, budgets: BudgetItem[]): BudgetAnalytics['budgetHealth'] {
    if (utilizationRate > 95) return 'critical';
    if (utilizationRate > 85) return 'warning';
    if (utilizationRate > 70) return 'good';
    return 'excellent';
  }

  // إنشاء تنبيهات الميزانية
  function generateBudgetAlerts(budgets: BudgetItem[], utilizationRate: number): BudgetAnalytics['alerts'] {
    const alerts: BudgetAnalytics['alerts'] = [];

    // تنبيهات الاستخدام العالي
    if (utilizationRate > 90) {
      alerts.push({
        type: 'error',
        message: 'تم تجاوز 90% من الميزانية المخصصة',
        threshold: utilizationRate
      });
    } else if (utilizationRate > 75) {
      alerts.push({
        type: 'warning',
        message: 'تم استخدام أكثر من 75% من الميزانية',
        threshold: utilizationRate
      });
    }

    // تنبيهات الميزانيات المعرضة للانتهاء
    const expiringBudgets = budgets.filter(budget => {
      const endDate = new Date(budget.endDate);
      const daysRemaining = (endDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000);
      return daysRemaining < 30 && daysRemaining > 0;
    });

    if (expiringBudgets.length > 0) {
      alerts.push({
        type: 'warning',
        message: `${expiringBudgets.length} ميزانية ستنتهي خلال 30 يوماً`,
        threshold: expiringBudgets.length
      });
    }

    // تنبيهات الميزانيات غير المستخدمة
    const unusedBudgets = budgets.filter(budget => budget.utilizationRate < 10);
    if (unusedBudgets.length > 0) {
      alerts.push({
        type: 'info',
        message: `${unusedBudgets.length} ميزانية غير مستخدمة`,
        threshold: unusedBudgets.length
      });
    }

    return alerts;
  }

  // الطفرات (Mutations) - تعطيل مؤقت لحل مشكلة tRPC
  // const createBudgetMutation = trpc.ministerOffice.budget.create.useMutation({
  //   onSuccess: (data) => {
  //     toast.success('تم إنشاء الميزانية بنجاح');
  //     refetch();
  //     setIsCreateDialogOpen(false);
  //     resetBudgetForm();
  //   },
  //   onError: (error: any) => {
  //     toast.error('فشل في إنشاء الميزانية: ' + error.message);
  //   }
  // });

  // const updateBudgetMutation = trpc.ministerOffice.budget.update.useMutation({
  //   onSuccess: () => {
  //     toast.success('تم تحديث الميزانية بنجاح');
  //     refetch();
  //     setIsEditDialogOpen(false);
  //     setEditingBudget(null);
  //   },
  //   onError: (error: any) => {
  //     toast.error('فشل في تحديث الميزانية: ' + error.message);
  //   }
  // });

  // const deleteBudgetMutation = trpc.ministerOffice.budget.delete.useMutation({
  //   onSuccess: () => {
  //     toast.success('تم حذف الميزانية بنجاح');
  //     refetch();
  //   },
  //   onError: (error: any) => {
  //     toast.error('فشل في حذف الميزانية: ' + error.message);
  //   }
  // });

  // دالة إنشاء ميزانية جديدة
  const createBudget = async (): Promise<void> => {
    if (!validateBudgetForm()) return;

    try {
      const newBudget: BudgetItem = {
        id: `budget-${Date.now()}`,
        name: budgetForm.name.trim(),
        description: budgetForm.description.trim(),
        allocatedAmount: budgetForm.allocatedAmount,
        usedAmount: 0,
        remainingAmount: budgetForm.allocatedAmount,
        utilizationRate: 0,
        category: budgetForm.category,
        status: 'active',
        startDate: budgetForm.startDate,
        endDate: budgetForm.endDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'د. أحمد محمد علي',
        decisionIds: []
      };

      setBudgets(prev => [...prev, newBudget]);
      toast.success('تم إنشاء الميزانية بنجاح');
      setIsCreateDialogOpen(false);
      resetBudgetForm();
    } catch (error: any) {
      console.error('Error creating budget:', error);
      toast.error('فشل في إنشاء الميزانية: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  // دالة تحديث ميزانية
  const updateBudget = async (budgetId: string, updates: Partial<BudgetItem>): Promise<void> => {
    try {
      setBudgets(prev => prev.map(budget =>
        budget.id === budgetId
          ? { ...budget, ...updates, updatedAt: new Date().toISOString() }
          : budget
      ));
      toast.success('تم تحديث الميزانية بنجاح');
      setIsEditDialogOpen(false);
      setEditingBudget(null);
    } catch (error: any) {
      console.error('Error updating budget:', error);
      toast.error('فشل في تحديث الميزانية: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  // دالة حذف ميزانية
  const deleteBudget = async (budgetId: string): Promise<void> => {
    try {
      setBudgets(prev => prev.filter(budget => budget.id !== budgetId));
      toast.success('تم حذف الميزانية بنجاح');
    } catch (error: any) {
      console.error('Error deleting budget:', error);
      toast.error('فشل في حذف الميزانية: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  // دالة إضافة معاملة مالية
  const addTransaction = async (): Promise<void> => {
    if (!validateTransactionForm()) return;

    try {
      const transactionData = {
        budgetId: transactionForm.budgetId,
        type: transactionForm.type,
        amount: transactionForm.amount,
        description: transactionForm.description.trim(),
        category: transactionForm.category,
        reference: transactionForm.reference.trim() || undefined,
        createdBy: 'د. أحمد محمد علي',
        status: 'approved' as const,
        timestamp: new Date().toISOString()
      };

      // إضافة المعاملة للميزانية المحددة
      const budget = budgets.find(b => b.id === transactionForm.budgetId);
      if (budget) {
        const newUsedAmount = transactionForm.type === 'expense'
          ? budget.usedAmount + transactionForm.amount
          : budget.usedAmount - transactionForm.amount;

        await updateBudget(transactionForm.budgetId, {
          usedAmount: Math.max(0, newUsedAmount),
          updatedAt: new Date().toISOString()
        });
      }

      setIsTransactionDialogOpen(false);
      resetTransactionForm();
      toast.success('تم إضافة المعاملة المالية بنجاح');
    } catch (error: any) {
      console.error('Error adding transaction:', error);
      toast.error('فشل في إضافة المعاملة: ' + (error.message || 'خطأ غير محدد'));
    }
  };

  // دوال التحقق من صحة البيانات
  function validateBudgetForm(): boolean {
    if (!budgetForm.name.trim()) {
      toast.error('اسم الميزانية مطلوب');
      return false;
    }
    if (budgetForm.allocatedAmount <= 0) {
      toast.error('مبلغ الميزانية يجب أن يكون أكبر من صفر');
      return false;
    }
    if (!budgetForm.startDate || !budgetForm.endDate) {
      toast.error('تواريخ البداية والنهاية مطلوبة');
      return false;
    }
    if (new Date(budgetForm.startDate) >= new Date(budgetForm.endDate)) {
      toast.error('تاريخ البداية يجب أن يكون قبل تاريخ النهاية');
      return false;
    }
    return true;
  }

  function validateTransactionForm(): boolean {
    if (!transactionForm.budgetId) {
      toast.error('اختيار الميزانية مطلوب');
      return false;
    }
    if (transactionForm.amount <= 0) {
      toast.error('مبلغ المعاملة يجب أن يكون أكبر من صفر');
      return false;
    }
    if (!transactionForm.description.trim()) {
      toast.error('وصف المعاملة مطلوب');
      return false;
    }
    return true;
  }

  // دوال إعادة تعيين النماذج
  function resetBudgetForm() {
    setBudgetForm({
      name: '',
      description: '',
      allocatedAmount: 0,
      category: 'operational',
      startDate: '',
      endDate: '',
      projectId: '',
      decisionIds: []
    });
  }

  function resetTransactionForm() {
    setTransactionForm({
      budgetId: '',
      type: 'expense',
      amount: 0,
      description: '',
      category: '',
      reference: '',
      attachments: []
    });
  }

  // دوال تحديث النماذج
  const updateBudgetForm = (field: keyof typeof budgetForm, value: any) => {
    setBudgetForm(prev => ({ ...prev, [field]: value }));
  };

  const updateTransactionForm = (field: keyof typeof transactionForm, value: any) => {
    setTransactionForm(prev => ({ ...prev, [field]: value }));
  };

  // دوال التحكم في الحوارات
  const openCreateDialog = () => setIsCreateDialogOpen(true);
  const closeCreateDialog = () => {
    setIsCreateDialogOpen(false);
    resetBudgetForm();
  };

  const openEditDialog = (budget: BudgetItem) => {
    setEditingBudget(budget);
    setBudgetForm({
      name: budget.name,
      description: budget.description,
      allocatedAmount: budget.allocatedAmount,
      category: budget.category,
      startDate: budget.startDate,
      endDate: budget.endDate,
      projectId: budget.projectId || '',
      decisionIds: budget.decisionIds
    });
    setIsEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingBudget(null);
    resetBudgetForm();
  };

  const openTransactionDialog = (budgetId?: string) => {
    if (budgetId) {
      setTransactionForm(prev => ({ ...prev, budgetId }));
    }
    setIsTransactionDialogOpen(true);
  };

  const closeTransactionDialog = () => {
    setIsTransactionDialogOpen(false);
    resetTransactionForm();
  };

  return {
    // البيانات
    budgets: filteredBudgets,
    transactions,
    analytics,
    isLoading: apiLoading || isLoading,
    error: apiError?.message || error,

    // حالة النماذج والحوارات
    budgetForm,
    transactionForm,
    isCreateDialogOpen,
    isEditDialogOpen,
    isTransactionDialogOpen,
    selectedBudget,
    editingBudget,
    filters,

    // الوظائف
    createBudget,
    updateBudget,
    deleteBudget,
    addTransaction,

    // دوال النماذج
    updateBudgetForm,
    updateTransactionForm,
    resetBudgetForm,
    resetTransactionForm,

    // دوال الحوارات
    openCreateDialog,
    closeCreateDialog,
    openEditDialog,
    closeEditDialog,
    openTransactionDialog,
    closeTransactionDialog,

    // دوال الفلاتر
    updateFilters: (newFilters: Partial<BudgetFilters>) => setFilters(prev => ({ ...prev, ...newFilters })),
    resetFilters: () => setFilters({
      searchQuery: '',
      categoryFilter: 'all',
      statusFilter: 'all',
      dateFrom: '',
      dateTo: '',
      amountMin: 0,
      amountMax: Infinity
    }),

    // إحصائيات سريعة للمكون
    totalBudget: analytics.totalAllocated,
    usedBudget: analytics.totalUsed,
    remainingBudget: analytics.totalRemaining,
    utilizationRate: analytics.overallUtilizationRate,

    // حالة التحميل
    isCreating: false,
    isUpdating: false,
    isDeleting: false,

    // إعادة الجلب
    refetch
  };
};
