/**
 * خطاف إدارة فلاتر القرارات
 * يدير حالة الفلاتر والبحث في القرارات
 */

import { useState, useMemo } from 'react';
import { DecisionFilters } from '../types';
import { filterDecisions } from '../utils';

/**
 * خطاف إدارة فلاتر القرارات
 * يوفر وظائف إدارة الفلاتر والبحث والتصفية
 * @param decisions - قائمة القرارات الأساسية
 * @returns كائن يحتوي على الفلاتر والوظائف
 */
export const useDecisionFilters = (decisions: any[]) => {
  // حالة الفلاتر الأساسية
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // فلاتر متقدمة
  const [createdFrom, setCreatedFrom] = useState<string>('');
  const [createdTo, setCreatedTo] = useState<string>('');
  const [minBudget, setMinBudget] = useState<number | undefined>();
  const [maxBudget, setMaxBudget] = useState<number | undefined>();
  const [approvedBy, setApprovedBy] = useState<string>('');

  // تجميع الفلاتر في كائن واحد
  const filters: DecisionFilters = useMemo(() => ({
    searchQuery,
    statusFilter,
    typeFilter,
    priorityFilter,
    createdFrom,
    createdTo,
    minBudget,
    maxBudget,
    approvedBy
  }), [searchQuery, statusFilter, typeFilter, priorityFilter, createdFrom, createdTo, minBudget, maxBudget, approvedBy]);

  // تطبيق الفلاتر على القرارات
  const filteredDecisions = useMemo(() => {
    return filterDecisions(decisions, {
      searchQuery: searchQuery || undefined,
      statusFilter: statusFilter !== 'all' ? statusFilter : undefined,
      typeFilter: typeFilter !== 'all' ? typeFilter : undefined,
      priorityFilter: priorityFilter !== 'all' ? priorityFilter : undefined,
      minBudget,
      maxBudget
    });
  }, [decisions, filters]);

  // عدد النتائج
  const resultsCount = filteredDecisions.length;

  // الإحصائيات حسب الفلاتر الحالية
  const filteredStats = useMemo(() => {
    const totalBudget = filteredDecisions.reduce((sum, decision) => {
      return sum + (decision.budget || 0);
    }, 0);

    return {
      total: filteredDecisions.length,
      draft: filteredDecisions.filter((d: any) => d.status === 'draft').length,
      review: filteredDecisions.filter((d: any) => d.status === 'review').length,
      approved: filteredDecisions.filter((d: any) => d.status === 'approved').length,
      implemented: filteredDecisions.filter((d: any) => d.status === 'implemented').length,
      cancelled: filteredDecisions.filter((d: any) => d.status === 'cancelled').length,
      budget: totalBudget
    };
  }, [filteredDecisions]);

  /**
   * دالة تحديث الفلاتر
   * تحدث فلتر محدد بالقيمة الجديدة
   * @param filterType - نوع الفلتر
   * @param value - القيمة الجديدة
   */
  const updateFilter = (filterType: keyof DecisionFilters, value: any): void => {
    switch (filterType) {
      case 'searchQuery':
        setSearchQuery(value);
        break;
      case 'statusFilter':
        setStatusFilter(value);
        break;
      case 'typeFilter':
        setTypeFilter(value);
        break;
      case 'priorityFilter':
        setPriorityFilter(value);
        break;
      case 'createdFrom':
        setCreatedFrom(value);
        break;
      case 'createdTo':
        setCreatedTo(value);
        break;
      case 'minBudget':
        setMinBudget(value);
        break;
      case 'maxBudget':
        setMaxBudget(value);
        break;
      case 'approvedBy':
        setApprovedBy(value);
        break;
    }
  };

  /**
   * دالة تحديث عدة فلاتر معاً
   * تحدث مجموعة من الفلاتر في نفس الوقت
   * @param newFilters - الفلاتر الجديدة
   */
  const updateFilters = (newFilters: Partial<DecisionFilters>): void => {
    Object.entries(newFilters).forEach(([key, value]) => {
      updateFilter(key as keyof DecisionFilters, value);
    });
  };

  /**
   * دالة إعادة تعيين جميع الفلاتر
   * تعيد تعيين جميع الفلاتر إلى القيم الافتراضية
   */
  const resetFilters = (): void => {
    setSearchQuery('');
    setStatusFilter('all');
    setTypeFilter('all');
    setPriorityFilter('all');
    setCreatedFrom('');
    setCreatedTo('');
    setMinBudget(undefined);
    setMaxBudget(undefined);
    setApprovedBy('');
  };

  /**
   * دالة التحقق من وجود فلاتر نشطة
   * تتحقق من وجود أي فلاتر غير الافتراضية
   * @returns صحة وجود فلاتر نشطة
   */
  const hasActiveFilters = (): boolean => {
    return (
      searchQuery !== '' ||
      statusFilter !== 'all' ||
      typeFilter !== 'all' ||
      priorityFilter !== 'all' ||
      createdFrom !== '' ||
      createdTo !== '' ||
      minBudget !== undefined ||
      maxBudget !== undefined ||
      approvedBy !== ''
    );
  };

  /**
   * دالة الحصول على ملخص الفلاتر النشطة
   * ترجع نص ملخص للفلاتر النشطة حالياً
   * @returns نص ملخص الفلاتر
   */
  const getFiltersSummary = (): string => {
    const activeFilters: string[] = [];

    if (searchQuery) activeFilters.push(`بحث: "${searchQuery}"`);
    if (statusFilter !== 'all') activeFilters.push(`حالة: ${statusFilter}`);
    if (typeFilter !== 'all') activeFilters.push(`نوع: ${typeFilter}`);
    if (priorityFilter !== 'all') activeFilters.push(`أولوية: ${priorityFilter}`);
    if (createdFrom) activeFilters.push(`من: ${createdFrom}`);
    if (createdTo) activeFilters.push(`إلى: ${createdTo}`);
    if (minBudget !== undefined) activeFilters.push(`ميزانية من: ${minBudget}`);
    if (maxBudget !== undefined) activeFilters.push(`ميزانية إلى: ${maxBudget}`);
    if (approvedBy) activeFilters.push(`معتمد من: ${approvedBy}`);

    return activeFilters.length > 0 ? activeFilters.join(', ') : 'لا توجد فلاتر نشطة';
  };

  return {
    // حالة الفلاتر
    filters,
    filteredDecisions,
    resultsCount,
    filteredStats,

    // حالة الفلاتر الفردية
    searchQuery,
    statusFilter,
    typeFilter,
    priorityFilter,
    createdFrom,
    createdTo,
    minBudget,
    maxBudget,
    approvedBy,

    // الوظائف
    updateFilter,
    updateFilters,
    resetFilters,
    hasActiveFilters,
    getFiltersSummary
  };
};
