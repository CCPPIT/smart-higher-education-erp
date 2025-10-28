/**
 * خطاف إدارة سجل التدقيق
 * يتتبع العمليات والتغييرات في نظام القرارات
 * مع إمكانية البحث والفلترة والتصدير
 */

import { useState, useMemo, useCallback, useEffect } from 'react';
import { generateMockAuditData, generateTodayAuditData, generateSpecificScenarios } from '../utils/auditData';

// أنواع البيانات
export interface AuditLog {
  id: string;
  action: string;
  user: string;
  userRole: string;
  timestamp: string;
  details: string;
  entityType: string;
  entityId: string;
  ipAddress: string;
  userAgent: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'user_action' | 'system' | 'security' | 'data_change' | 'access';
  metadata?: Record<string, any>;
}

// أنواع الفلاتر
export interface AuditFilters {
  searchQuery: string;
  userFilter: string;
  actionFilter: string;
  categoryFilter: string;
  severityFilter: string;
  dateFrom: string;
  dateTo: string;
}

// إحصائيات التدقيق
export interface AuditStats {
  totalLogs: number;
  todayLogs: number;
  uniqueUsers: number;
  criticalEvents: number;
  topActions: Array<{ action: string; count: number }>;
  recentActivity: Array<{ hour: string; count: number }>;
}

/**
 * خطاف إدارة سجل التدقيق
 * يوفر جميع الوظائف اللازمة لتتبع العمليات في النظام
 */
export const useAuditTrail = () => {
  // حالة السجلات
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // حالة الفلاتر
  const [filters, setFilters] = useState<AuditFilters>({
    searchQuery: '',
    userFilter: 'all',
    actionFilter: 'all',
    categoryFilter: 'all',
    severityFilter: 'all',
    dateFrom: '',
    dateTo: ''
  });

  // حالة التحميل والأخطاء
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // تهيئة البيانات المحاكاة
  useEffect(() => {
    const initializeData = async () => {
      setIsLoading(true);
      try {
        // محاكاة تأخير التحميل
        await new Promise(resolve => setTimeout(resolve, 1000));

        // دمج البيانات المختلفة
        const mockData = generateMockAuditData(50);
        const todayData = generateTodayAuditData(8);
        const scenarios = generateSpecificScenarios();

        // دمج البيانات مع إزالة التكرارات
        const combinedData = [...scenarios, ...todayData, ...mockData];
        const uniqueData = combinedData.filter((log, index, self) =>
          index === self.findIndex(l => l.id === log.id)
        );

        setAuditLogs(uniqueData);
        setError(null);
      } catch (err) {
        setError('فشل في تحميل بيانات سجل التدقيق');
        console.error('Error loading audit data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();
  }, []);

  /**
   * إضافة سجل تدقيق جديد
   */
  const addAuditLog = useCallback((
    action: string,
    user: string,
    userRole: string,
    details: string,
    entityType: string,
    entityId: string,
    metadata?: Record<string, any>
  ) => {
    const newLog: AuditLog = {
      id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      action,
      user,
      userRole,
      timestamp: new Date().toISOString(),
      details,
      entityType,
      entityId,
      ipAddress: '192.168.1.100', // محاكاة عنوان IP
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      severity: determineSeverity(action),
      category: determineCategory(action, entityType),
      metadata
    };

    setAuditLogs(prev => [newLog, ...prev]);
    return newLog.id;
  }, []);

  /**
   * تحديد مستوى الخطورة بناءً على العملية
   */
  const determineSeverity = (action: string): 'low' | 'medium' | 'high' | 'critical' => {
    if (action.includes('حذف') || action.includes('إلغاء') || action.includes('رفض')) {
      return 'high';
    }
    if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('اعتماد')) {
      return 'medium';
    }
    if (action.includes('تسجيل دخول') || action.includes('تسجيل خروج')) {
      return 'low';
    }
    return 'low';
  };

  /**
   * تحديد فئة العملية
   */
  const determineCategory = (action: string, entityType: string): AuditLog['category'] => {
    if (action.includes('تسجيل') || action.includes('login') || action.includes('logout')) {
      return 'security';
    }
    if (action.includes('عرض') || action.includes('تصدير') || action.includes('طباعة')) {
      return 'access';
    }
    if (entityType === 'decision' || entityType === 'قرار') {
      return 'data_change';
    }
    if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('حذف')) {
      return 'user_action';
    }
    return 'system';
  };

  /**
   * تحديث الفلاتر
   */
  const updateFilters = useCallback((newFilters: Partial<AuditFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  /**
   * إعادة تعيين الفلاتر
   */
  const resetFilters = useCallback(() => {
    setFilters({
      searchQuery: '',
      userFilter: 'all',
      actionFilter: 'all',
      categoryFilter: 'all',
      severityFilter: 'all',
      dateFrom: '',
      dateTo: ''
    });
  }, []);

  /**
   * السجلات المفلترة
   */
  const filteredLogs = useMemo(() => {
    let filtered = [...auditLogs];

    // فلترة البحث
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(log =>
        log.action.toLowerCase().includes(query) ||
        log.user.toLowerCase().includes(query) ||
        log.details.toLowerCase().includes(query) ||
        log.entityType.toLowerCase().includes(query)
      );
    }

    // فلترة المستخدم
    if (filters.userFilter !== 'all') {
      filtered = filtered.filter(log => log.user === filters.userFilter);
    }

    // فلترة العملية
    if (filters.actionFilter !== 'all') {
      filtered = filtered.filter(log => log.action.includes(filters.actionFilter));
    }

    // فلترة الفئة
    if (filters.categoryFilter !== 'all') {
      filtered = filtered.filter(log => log.category === filters.categoryFilter);
    }

    // فلترة مستوى الخطورة
    if (filters.severityFilter !== 'all') {
      filtered = filtered.filter(log => log.severity === filters.severityFilter);
    }

    // فلترة التاريخ
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(log => new Date(log.timestamp) >= fromDate);
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter(log => new Date(log.timestamp) <= toDate);
    }

    return filtered;
  }, [auditLogs, filters]);

  /**
   * السجلات الحديثة (آخر 10 سجلات)
   */
  const recentAudits = useMemo(() => {
    return filteredLogs.slice(0, 10);
  }, [filteredLogs]);

  /**
   * إحصائيات التدقيق
   */
  const stats: AuditStats = useMemo(() => {
    const now = new Date();
    const today = now.toDateString();

    const todayLogs = auditLogs.filter(log =>
      new Date(log.timestamp).toDateString() === today
    );

    const uniqueUsers = new Set(auditLogs.map(log => log.user)).size;

    const criticalEvents = auditLogs.filter(log => log.severity === 'critical').length;

    // أكثر العمليات تكراراً
    const actionCounts = auditLogs.reduce((acc, log) => {
      acc[log.action] = (acc[log.action] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topActions = Object.entries(actionCounts)
      .map(([action, count]) => ({ action, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // نشاط كل ساعة في اليوم الحالي
    const hourlyActivity = Array.from({ length: 24 }, (_, hour) => {
      const hourLogs = todayLogs.filter(log => {
        const logHour = new Date(log.timestamp).getHours();
        return logHour === hour;
      });
      return { hour: `${hour}:00`, count: hourLogs.length };
    });

    return {
      totalLogs: auditLogs.length,
      todayLogs: todayLogs.length,
      uniqueUsers,
      criticalEvents,
      topActions,
      recentActivity: hourlyActivity
    };
  }, [auditLogs]);

  /**
   * تصدير سجلات التدقيق
   */
  const exportAuditLogs = useCallback((format: 'csv' | 'json' | 'pdf') => {
    const data = filteredLogs.map(log => ({
      'تاريخ العملية': new Date(log.timestamp).toLocaleString('ar-SA'),
      'المستخدم': log.user,
      'المنصب': log.userRole,
      'العملية': log.action,
      'التفاصيل': log.details,
      'نوع الكيان': log.entityType,
      'معرف الكيان': log.entityId,
      'عنوان IP': log.ipAddress,
      'مستوى الخطورة': log.severity,
      'الفئة': log.category
    }));

    if (format === 'csv') {
      const headers = Object.keys(data[0] || {});
      const csvContent = [
        headers.join(','),
        ...data.map(row =>
          headers.map(header => `"${row[header as keyof typeof row] || ''}"`).join(',')
        )
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `audit_logs_${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
    } else if (format === 'json') {
      const jsonContent = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `audit_logs_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
    }

    return data.length;
  }, [filteredLogs]);

  /**
   * حذف سجلات قديمة
   */
  const clearOldLogs = useCallback((daysToKeep: number = 90) => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    setAuditLogs(prev => prev.filter(log =>
      new Date(log.timestamp) > cutoffDate
    ));

    return auditLogs.length - filteredLogs.length;
  }, [auditLogs.length, filteredLogs.length]);

  /**
   * الحصول على تفاصيل سجل محدد
   */
  const getAuditLogDetails = useCallback((logId: string) => {
    return auditLogs.find(log => log.id === logId);
  }, [auditLogs]);

  return {
    // البيانات
    auditLogs: filteredLogs,
    recentAudits,
    stats,
    isLoading,
    error,

    // الفلاتر
    filters,
    updateFilters,
    resetFilters,

    // الوظائف
    addAuditLog,
    exportAuditLogs,
    clearOldLogs,
    getAuditLogDetails,

    // معلومات إضافية
    totalLogs: auditLogs.length,
    filteredCount: filteredLogs.length
  };
};
