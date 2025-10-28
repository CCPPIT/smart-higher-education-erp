/**
 * ملف الوظائف المساعدة لـ DecisionDashboard
 * يحتوي على جميع الوظائف المساعدة للتنسيق والتحقق والمعالجة
 */

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { STATUS_CONFIG, PRIORITY_CONFIG, DECISION_TYPE_CONFIG } from '../constants';
import { DecisionStatus, DecisionPriority, DecisionType, Decision } from '../types';

/**
 * دالة إنشاء شارتة حالة القرار
 * تقوم بإنشاء عنصر Badge يعرض حالة القرار مع التنسيق المناسب
 * @param status - حالة القرار
 * @returns عنصر Badge منقول
 */
export const getStatusBadge = (status: DecisionStatus): React.ReactElement => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.draft;
  return React.createElement(Badge, {
    className: `${config.color} border-0 font-medium`,
    children: config.label
  });
};

/**
 * دالة إنشاء شارتة أولوية القرار
 * تقوم بإنشاء عنصر Badge يعرض أولوية القرار مع التنسيق المناسب
 * @param priority - أولوية القرار
 * @returns عنصر Badge منقول
 */
export const getPriorityBadge = (priority: DecisionPriority): React.ReactElement => {
  const config = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.medium;
  return React.createElement(Badge, {
    className: `${config.color} border-0 font-medium`,
    children: config.label
  });
};

/**
 * دالة إرجاع أيقونة نوع القرار
 * تقوم بإرجاع الأيقونة المناسبة لكل نوع من أنواع القرارات
 * @param type - نوع القرار
 * @returns عنصر الأيقونة
 */
export const getTypeIcon = (type: DecisionType): React.ReactElement => {
  const config = DECISION_TYPE_CONFIG[type];
  if (!config) return React.createElement('div', { className: 'w-4 h-4' });

  const IconComponent = config.icon;
  return React.createElement(IconComponent, { className: 'w-4 h-4' });
};

/**
 * دالة إرجاع لون خلفية نوع القرار
 * تقوم بإرجاع صنف CSS للون الخلفية المناسب لنوع القرار
 * @param type - نوع القرار
 * @returns نص أصناف CSS
 */
export const getTypeColor = (type: DecisionType): string => {
  const config = DECISION_TYPE_CONFIG[type];
  return config ? config.color : 'bg-gray-50 border-gray-200';
};

/**
 * دالة إرجاع اسم نوع القرار بالعربية
 * تقوم بتحويل نوع القرار من الإنجليزية إلى العربية
 * @param type - نوع القرار بالإنجليزية
 * @returns اسم النوع بالعربية
 */
export const getTypeName = (type: DecisionType): string => {
  const config = DECISION_TYPE_CONFIG[type];
  return config ? config.label : 'غير محدد';
};

/**
 * دالة تنسيق العملة
 * تقوم بتنسيق المبلغ المالي حسب العملة السعودية
 * @param amount - المبلغ المالي
 * @returns النص المنسق للعملة
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * دالة تنسيق التاريخ
 * تقوم بتنسيق التاريخ حسب اللغة العربية
 * @param dateString - نص التاريخ أو كائن التاريخ
 * @param format - نوع التنسيق (اختياري)
 * @returns النص المنسق للتاريخ
 */
export const formatDate = (dateString: string | Date, format: 'short' | 'long' | 'full' = 'long'): string => {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  return date.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...(format === 'full' && { hour: '2-digit', minute: '2-digit' })
  });
};

/**
 * دالة تنسيق التاريخ والوقت الكامل
 * تقوم بتنسيق التاريخ والوقت معاً
 * @param dateString - نص التاريخ أو كائن التاريخ
 * @returns النص المنسق للتاريخ والوقت
 */
export const formatDateTime = (dateString: string | Date): string => {
  return formatDate(dateString, 'full');
};

/**
 * دالة حساب نسبة التقدم حسب حالة القرار
 * تحسب النسبة المئوية للتقدم بناءً على حالة القرار
 * @param status - حالة القرار
 * @returns النسبة المئوية للتقدم
 */
export const getProgressPercentage = (status: DecisionStatus): number => {
  switch (status) {
    case 'implemented':
      return 100;
    case 'approved':
      return 75;
    case 'review':
      return 50;
    case 'draft':
      return 25;
    case 'cancelled':
      return 0;
    default:
      return 0;
  }
};

/**
 * دالة تحويل البيانات من API إلى نوع Decision
 * تقوم بتحويل البيانات الخام من API إلى كائن Decision منسق
 * @param apiDecision - البيانات الخام من API
 * @returns كائن Decision منسق
 */
export const transformDecision = (apiDecision: any): Decision => {
  return {
    id: apiDecision.id,
    title: apiDecision.title,
    description: apiDecision.description,
    decisionNumber: apiDecision.decisionNumber,
    decisionType: apiDecision.decisionType as DecisionType,
    priority: apiDecision.priority as DecisionPriority,
    status: apiDecision.status as DecisionStatus,
    budget: apiDecision.budget,
    implementationDate: apiDecision.implementationDate instanceof Date
      ? apiDecision.implementationDate
      : apiDecision.implementationDate ? new Date(apiDecision.implementationDate) : null,
    approvedBy: apiDecision.approvedBy,
    approvedAt: apiDecision.approvedAt,
    createdAt: apiDecision.createdAt,
    updatedAt: apiDecision.updatedAt,
    relatedCorrespondenceId: apiDecision.relatedCorrespondenceId,
  };
};

/**
 * دالة التحقق من صحة رقم القرار
 * تتحقق من أن رقم القرار يتبع النمط الصحيح (رقم/سنة)
 * @param decisionNumber - رقم القرار
 * @returns صحة رقم القرار
 */
export const isValidDecisionNumber = (decisionNumber: string): boolean => {
  const pattern = /^[\w\-]+\/\d{4}$/;
  return pattern.test(decisionNumber);
};

/**
 * دالة التحقق من صحة البيانات المطلوبة
 * تتحقق من اكتمال جميع البيانات المطلوبة للقرار
 * @param data - بيانات القرار
 * @returns نتيجة التحقق والبيانات المفقودة
 */
export const validateDecisionData = (data: {
  title: string;
  description: string;
  decisionNumber: string;
  budget?: number;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.title || data.title.trim().length < 5) {
    errors.push('عنوان القرار يجب أن يكون على الأقل 5 أحرف');
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.push('وصف القرار يجب أن يكون على الأقل 10 أحرف');
  }

  if (!data.decisionNumber || !isValidDecisionNumber(data.decisionNumber)) {
    errors.push('رقم القرار يجب أن يكون بالتنسيق: رقم/سنة (مثال: 123/2024)');
  }

  if (data.budget !== undefined && data.budget < 0) {
    errors.push('الميزانية لا يمكن أن تكون سالبة');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * دالة إنشاء معرف فريد
 * تولد معرفاً فريداً للقرارات الجديدة
 * @returns معرف فريد
 */
export const generateUniqueId = (): string => {
  return `decision_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * دالة تصفية القرارات حسب المعايير المحددة
 * تقوم بتصفية قائمة القرارات حسب معايير البحث والفلترة
 * @param decisions - قائمة القرارات
 * @param filters - معايير التصفية
 * @returns القرارات المصفاة
 */
export const filterDecisions = (
  decisions: Decision[],
  filters: {
    searchQuery?: string;
    statusFilter?: string;
    typeFilter?: string;
    priorityFilter?: string;
    minBudget?: number;
    maxBudget?: number;
    approvedBy?: string;
  }
): Decision[] => {
  return decisions.filter(decision => {
    // البحث في النصوص
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesSearch =
        decision.title.toLowerCase().includes(query) ||
        decision.description.toLowerCase().includes(query) ||
        decision.decisionNumber.toLowerCase().includes(query);

      if (!matchesSearch) return false;
    }

    // فلترة حسب الحالة
    if (filters.statusFilter && filters.statusFilter !== 'all') {
      if (decision.status !== filters.statusFilter) return false;
    }

    // فلترة حسب النوع
    if (filters.typeFilter && filters.typeFilter !== 'all') {
      if (decision.decisionType !== filters.typeFilter) return false;
    }

    // فلترة حسب المعتمد
    if (filters.approvedBy && filters.approvedBy !== 'all') {
      if (decision.approvedBy !== filters.approvedBy) return false;
    }

    // فلترة حسب الميزانية
    if (filters.minBudget !== undefined && decision.budget !== null) {
      if (decision.budget < filters.minBudget) return false;
    }

    if (filters.maxBudget !== undefined && decision.budget !== null) {
      if (decision.budget > filters.maxBudget) return false;
    }

    return true;
  });
};

/**
 * دالة ترتيب القرارات
 * ترتب القرارات حسب المعيار المحدد
 * @param decisions - قائمة القرارات
 * @param sortBy - معيار الترتيب
 * @param sortOrder - اتجاه الترتيب
 * @returns القرارات المرتبة
 */
export const sortDecisions = (
  decisions: Decision[],
  sortBy: 'createdAt' | 'updatedAt' | 'title' | 'budget' | 'priority',
  sortOrder: 'asc' | 'desc' = 'desc'
): Decision[] => {
  const sorted = [...decisions].sort((a, b) => {
    let aValue: any, bValue: any;

    switch (sortBy) {
      case 'title':
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case 'budget':
        aValue = a.budget || 0;
        bValue = b.budget || 0;
        break;
      case 'priority':
        const priorityOrder = { low: 1, medium: 2, high: 3, urgent: 4 };
        aValue = priorityOrder[a.priority];
        bValue = priorityOrder[b.priority];
        break;
      case 'createdAt':
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      case 'updatedAt':
        aValue = new Date(a.updatedAt);
        bValue = new Date(b.updatedAt);
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return sorted;
};

/**
 * دالة تجميع القرارات حسب المعيار
 * تقوم بتجميع القرارات في مجموعات حسب المعيار المحدد
 * @param decisions - قائمة القرارات
 * @param groupBy - معيار التجميع
 * @returns كائن يحتوي على المجموعات
 */
export const groupDecisions = (
  decisions: Decision[],
  groupBy: 'status' | 'type' | 'priority' | 'month'
): Record<string, Decision[]> => {
  return decisions.reduce((groups, decision) => {
    let key: string;

    switch (groupBy) {
      case 'status':
        key = decision.status;
        break;
      case 'type':
        key = decision.decisionType;
        break;
      case 'priority':
        key = decision.priority;
        break;
      case 'month':
        key = new Date(decision.createdAt).toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' });
        break;
      default:
        key = 'other';
    }

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(decision);

    return groups;
  }, {} as Record<string, Decision[]>);
};

/**
 * دالة حساب الإحصائيات
 * تحسب إحصائيات شاملة للقرارات
 * @param decisions - قائمة القرارات
 * @returns كائن الإحصائيات
 */
export const calculateStats = (decisions: Decision[]) => {
  const totalBudget = decisions.reduce((sum, decision) => {
    return sum + (decision.budget || 0);
  }, 0);

  return {
    total: decisions.length,
    draft: decisions.filter(d => d.status === 'draft').length,
    review: decisions.filter(d => d.status === 'review').length,
    approved: decisions.filter(d => d.status === 'approved').length,
    implemented: decisions.filter(d => d.status === 'implemented').length,
    cancelled: decisions.filter(d => d.status === 'cancelled').length,
    budget: totalBudget
  };
};

/**
 * دالة إنشاء بيانات التصدير
 * تحضر البيانات للتصدير بتنسيقات مختلفة
 * @param decisions - قائمة القرارات
 * @param format - تنسيق التصدير
 * @returns بيانات جاهزة للتصدير
 */
export const prepareExportData = (decisions: Decision[], format: 'csv' | 'excel' | 'pdf') => {
  const headers = [
    'رقم القرار',
    'العنوان',
    'الوصف',
    'النوع',
    'الحالة',
    'الأولوية',
    'الميزانية',
    'تاريخ التنفيذ',
    'معتمد من',
    'تاريخ الاعتماد',
    'تاريخ الإنشاء',
    'تاريخ التحديث'
  ];

  const data = decisions.map(decision => [
    decision.decisionNumber,
    decision.title,
    decision.description,
    getTypeName(decision.decisionType),
    STATUS_CONFIG[decision.status].label,
    PRIORITY_CONFIG[decision.priority].label,
    decision.budget ? formatCurrency(decision.budget) : 'غير محدد',
    decision.implementationDate ? formatDate(decision.implementationDate) : 'غير محدد',
    decision.approvedBy || 'غير محدد',
    decision.approvedAt ? formatDate(decision.approvedAt) : 'غير محدد',
    formatDate(decision.createdAt),
    formatDate(decision.updatedAt)
  ]);

  return {
    headers,
    data,
    filename: `قرارات-${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'csv' : format}`
  };
};

/**
 * دالة إنشاء رابط التحميل
 * تنشئ رابط تحميل للملف المصدر
 * @param content - محتوى الملف
 * @param filename - اسم الملف
 * @param mimeType - نوع الملف
 */
export const createDownloadLink = (content: string, filename: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
