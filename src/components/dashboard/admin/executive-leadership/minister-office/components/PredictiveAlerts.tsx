'use client';

// تعريف واجهة Props للمكون الرئيسي
interface PredictiveAlertsProps {
  className?: string; // فئة CSS إضافية اختيارية
}

// مكتبة React لإنشاء المكونات التفاعلية
import React, { useState, useEffect, useCallback } from 'react';
// مكتبة Framer Motion للحركات والانتقالات السلسة
import { motion, AnimatePresence } from 'framer-motion';
// مكتبة Date-fns للتعامل مع التواريخ
import { format, addDays, differenceInDays } from 'date-fns';
// أيقونات من مكتبة Lucide React
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  Clock,
  Target,
  Calendar,
  Brain,
  Eye,
  Zap,
  AlertCircle,
  RefreshCw,
  Plus,
  Edit,
  Trash2,
  Settings,
  Filter,
  Download,
  Upload,
  Database,
  TrendingUp,
  Activity,
  Shield
} from 'lucide-react';
// مكتبة Sonner للإشعارات
import { toast } from 'sonner';
// مكتبة UUID لتوليد معرفات فريدة
import { v4 as uuidv4 } from 'uuid';

// مكونات واجهة المستخدم من المشروع
import {
  PredictiveAlertsHeader, // مكون الرأس والتحكم
  PredictiveAlertsStats, // مكون الإحصائيات
  PredictiveAlertsFilters, // مكون الفلاتر والتحكم
  PredictiveAlertsList, // مكون قائمة التنبيهات
  PredictiveAlertsInfo // مكون معلومات النظام
} from './PredictiveAlerts/';

// مكونات واجهة المستخدم الأساسية
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';

// استيراد الأنواع والخدمات
import { PredictiveAlert, AlertFilters, AlertStats } from '@/types/predictive-alerts';
import AlertFormModal from './AlertFormModal';
import predictiveAlertsApi from '@/lib/predictive-alerts-api';

// =================== ثوابت النظام ===================
// ثوابت النظام هي القيم الثابتة المستخدمة في المكون
const ALERT_PRIORITIES = {
  critical: 'حرج',
  high: 'عالي',
  medium: 'متوسط',
  low: 'منخفض'
} as const;

const ALERT_TYPES = {
  risk: 'مخاطر',
  opportunity: 'فرصة',
  maintenance: 'صيانة',
  security: 'أمان'
} as const;

const ALERT_STATUSES = {
  active: 'نشط',
  acknowledged: 'معترف به',
  resolved: 'محلول',
  dismissed: 'مرفوض'
} as const;

// =================== حالات إدارة البيانات ===================
// حالات إدارة البيانات هي المتغيرات التي يتم استخدامها لتحديث البيانات في المكون
const PredictiveAlerts: React.FC<PredictiveAlertsProps> = ({ className }) => {
  const [alerts, setAlerts] = useState<PredictiveAlert[]>([]); // قائمة جميع التنبيهات من قاعدة البيانات
  const [filteredAlerts, setFilteredAlerts] = useState<PredictiveAlert[]>([]); // التنبيهات بعد التصفية
  const [isLoading, setIsLoading] = useState<boolean>(false); // حالة التحميل من قاعدة البيانات
  const [stats, setStats] = useState<AlertStats>({
    total: 0, // إجمالي التنبيهات
    active: 0, // التنبيهات النشطة
    acknowledged: 0, // التنبيهات المعترف بها
    resolved: 0, // التنبيهات المحلولة
    critical: 0 // التنبيهات الحرجة
  });

  // =================== حالات إدارة النماذج والتفاعل ===================
  // حالات إدارة النماذج والتفاعل هي المتغيرات التي يتم استخدامها لتحديث النماذج والتفاعل في المكون
  const [showAddModal, setShowAddModal] = useState<boolean>(false); // عرض نافذة إضافة تنبيه جديد
  const [editingAlert, setEditingAlert] = useState<PredictiveAlert | null>(null); // التنبيه المحدد للتعديل
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false); // حالة حفظ البيانات

  // =================== حالات التصفية والفلترة ===================
  // حالات التصفية والفلترة هي المتغيرات التي يتم استخدامها لتحديث الفلاتر في المكون
  const [priorityFilter, setPriorityFilter] = useState<string>('all'); // فلتر الأولوية
  const [typeFilter, setTypeFilter] = useState<string>('all'); // فلتر النوع
  const [statusFilter, setStatusFilter] = useState<string>('all'); // فلتر الحالة
  const [searchTerm, setSearchTerm] = useState<string>(''); // مصطلح البحث

  // =================== حالات إعدادات النظام ===================
  // حالات إعدادات النظام هي المتغيرات التي يتم استخدامها لتحديث إعدادات النظام في المكون
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true); // التحديث التلقائي
  const [refreshInterval, setRefreshInterval] = useState<number>(300000); // فترة التحديث (5 دقائق)
  const [lastUpdate, setLastUpdate] = useState<string>(''); // آخر تحديث للبيانات

  // =================== تحميل البيانات عند بدء التشغيل ===================
  // يتم تحميل البيانات عند بدء تشغيل المكون
  useEffect(() => {
    loadAlerts(); // تحميل البيانات عند بدء التشغيل

    // إعداد التحديث التلقائي إذا كان مفعلاً
    if (autoRefresh) {
      const interval = setInterval(() => {
        loadAlerts(true); // تحديث صامت في الخلفية
      }, refreshInterval);

      return () => clearInterval(interval); // تنظيف المؤقت عند إلغاء التحديث
    }
  }, [autoRefresh, refreshInterval]); // إعادة التشغيل عند تغيير الإعدادات

  // =================== تطبيق الفلاتر على البيانات ===================
  // يتم تطبيق الفلاتر على البيانات عند تغيير الفلاتر
  useEffect(() => {
    applyFilters(); // تطبيق الفلاتر على البيانات
  }, [alerts, priorityFilter, typeFilter, statusFilter, searchTerm]); // إعادة التشغيل عند تغيير البيانات أو الفلاتر

  // =================== دوال إدارة البيانات ===================
  // دوال إدارة البيانات هي الدوال التي يتم استخدامها لإدارة البيانات في المكون
  const loadAlerts = async (silent = false) => {
    setIsLoading(true);
    try {
      const filters: AlertFilters = {};

      if (priorityFilter !== 'all') filters.priority = priorityFilter;
      if (typeFilter !== 'all') filters.type = typeFilter;
      if (statusFilter !== 'all') filters.status = statusFilter;
      if (searchTerm) filters.search = searchTerm;

      const response = await predictiveAlertsApi.getAllAlerts(filters);

      setAlerts(response.alerts);
      setStats(response.stats);
      setLastUpdate(new Date().toLocaleTimeString('ar-SA'));

      if (!silent) {
        toast.success(`تم تحميل ${response.alerts.length} تنبيه بنجاح`);
      }
    } catch (error) {
      console.error('خطأ في تحميل التنبيهات:', error);
      toast.error('فشل في تحميل التنبيهات من قاعدة البيانات');
      loadMockData();
    } finally {
      setIsLoading(false);
    }
  };

  // =================== بيانات تجريبية للاختبار ===================
  // يتم استخدام بيانات تجريبية للاختبار إذا لم تكن هناك بيانات في قاعدة البيانات
  const loadMockData = () => {
    const now = new Date();
    const mockAlerts: PredictiveAlert[] = [
      {
        id: uuidv4(),
        title: 'تأخير محتمل في مشروع التعليم الرقمي',
        description: 'بناءً على تحليل البيانات، هناك احتمالية تأخير بنسبة 78% في إنجاز مشروع التعليم الرقمي بسبب نقص الموارد البشرية.',
        type: 'risk',
        priority: 'high',
        status: 'active',
        predictedDate: addDays(now, 7).toISOString(),
        confidence: 0.78,
        impact: 'high',
        affectedArea: 'قسم التعليم الرقمي',
        recommendedAction: 'تعيين مطورين إضافيين أو الاستعانة بشركاء خارجيين لتسريع عملية التطوير.',
        aiGenerated: true,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        scheduledFor: addDays(now, 5).toISOString(),
        notificationSent: false,
        category: 'تطوير تقني'
      },
      {
        id: uuidv4(),
        title: 'فرصة لتحسين كفاءة العمليات الإدارية',
        description: 'يمكن تحسين كفاءة العمليات الإدارية بنسبة 35% من خلال تطبيق نظام إدارة الوثائق الذكي مع تكامل الذكاء الاصطناعي.',
        type: 'opportunity',
        priority: 'medium',
        status: 'active',
        predictedDate: addDays(now, 14).toISOString(),
        confidence: 0.92,
        impact: 'medium',
        affectedArea: 'جميع الإدارات',
        recommendedAction: 'تطبيق نظام إدارة الوثائق الذكي وتدريب الموظفين على استخدامه بشكل فعال.',
        aiGenerated: true,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        scheduledFor: addDays(now, 10).toISOString(),
        notificationSent: true,
        category: 'تحسين عمليات'
      }
    ];

    setAlerts(mockAlerts);
    setStats({
      total: mockAlerts.length,
      active: mockAlerts.filter(a => a.status === 'active').length,
      acknowledged: mockAlerts.filter(a => a.status === 'acknowledged').length,
      resolved: mockAlerts.filter(a => a.status === 'resolved').length,
      critical: mockAlerts.filter(a => a.priority === 'critical').length
    });
  };

  // =================== دوال الفلترة ===================
  // دوال الفلترة هي الدوال التي يتم استخدامها لفلترة البيانات في المكون
  const applyFilters = () => {
    let filtered = [...alerts];

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(alert => alert.priority === priorityFilter);
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(alert => alert.type === typeFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(alert => alert.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(alert =>
        alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.affectedArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredAlerts(filtered);
  };

  // =================== دوال إدارة التنبيهات ===================
  // دوال إدارة التنبيهات هي الدوال التي يتم استخدامها لإدارة التنبيهات في المكون
  const handleAcknowledgeAlert = async (alertId: string) => {
    setIsSubmitting(true);
    try {
      await predictiveAlertsApi.updateAlertStatus(alertId, 'acknowledged');
      await loadAlerts();
      toast.success('تم تأكيد التنبيه بنجاح');
    } catch (error) {
      toast.error('فشل في تأكيد التنبيه');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResolveAlert = async (alertId: string) => {
    setIsSubmitting(true);
    try {
      await predictiveAlertsApi.updateAlertStatus(alertId, 'resolved');
      await loadAlerts();
      toast.success('تم حل التنبيه بنجاح');
    } catch (error) {
      toast.error('فشل في حل التنبيه');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAlert = async (alertId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا التنبيه؟ لا يمكن التراجع عن هذا الإجراء.')) {
      return;
    }

    setIsSubmitting(true);
    try {
      await predictiveAlertsApi.deleteAlert(alertId);
      await loadAlerts();
      toast.success('تم حذف التنبيه بنجاح');
    } catch (error) {
      toast.error('فشل في حذف التنبيه');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddAlert = async (newAlert: any) => {
    setIsSubmitting(true);
    try {
      await predictiveAlertsApi.createAlert(newAlert);
      await loadAlerts();
      setShowAddModal(false);
    } catch (error) {
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateAlert = async (updatedAlert: any) => {
    setIsSubmitting(true);
    try {
      await predictiveAlertsApi.updateAlert(updatedAlert);
      await loadAlerts();
      setEditingAlert(null);
    } catch (error) {
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  // =================== دوال التصدير والاستيراد ===================
  // دوال التصدير والاستيراد هي الدوال التي يتم استخدامها لتصدير واستيراد البيانات في المكون
  const handleExportAlerts = () => {
    try {
      const dataStr = JSON.stringify(alerts, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = `predictive-alerts-${format(new Date(), 'yyyy-MM-dd')}.json`;
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      toast.success('تم تصدير التنبيهات بنجاح');
    } catch (error) {
      toast.error('فشل في تصدير التنبيهات');
    }
  };

  const handleImportAlerts = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const importedAlerts = JSON.parse(e.target?.result as string);

        if (!Array.isArray(importedAlerts)) {
          throw new Error('تنسيق البيانات غير صحيح');
        }

        for (const alert of importedAlerts) {
          await predictiveAlertsApi.createAlert(alert);
        }

        await loadAlerts();
        toast.success(`تم استيراد ${importedAlerts.length} تنبيه بنجاح`);
      } catch (error) {
        toast.error('خطأ في استيراد الملف. تأكد من صحة تنسيق البيانات.');
      }
    };
    reader.readAsText(file);
  };

  // =================== دوال البحث ===================
  // دوال البحث هي الدوال التي يتم استخدامها للبحث في البيانات في المكون
  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      await loadAlerts();
      return;
    }

    setIsLoading(true);
    try {
      const searchResults = await predictiveAlertsApi.searchAlerts(query);
      setAlerts(searchResults);
      setFilteredAlerts(searchResults);
    } catch (error) {
      toast.error('فشل في البحث في التنبيهات');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setTimeout(() => {
      if (value === searchTerm) {
        handleSearch(value);
      }
    }, 300);
  };

  return (
    <Card className={`h-full lg:min-h-[500px] ${className}`}>
      <CardContent className="p-0">
        <div className="w-full max-w-7xl mx-auto px-1 xs:px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8" style={{ containerType: 'inline-size' }}>
          <motion.div
            className="space-y-2 xs:space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              ease: "easeOut"
            }}
          >

            {/* رأس النظام مع الإحصائيات والتحكم - محسن للتجاوب */}
            <div className="animate-fade-in">
              <PredictiveAlertsHeader
                isLoading={isLoading}
                lastUpdate={lastUpdate}
                onRefresh={() => loadAlerts()}
                onAddAlert={() => setShowAddModal(true)}
              />
            </div>

            {/* لوحة الإحصائيات المطورة - متجاوبة بالكامل */}
            <div className="animate-fade-in animation-delay-100">
              <PredictiveAlertsStats stats={stats} />
            </div>

            {/* أدوات التحكم والفلترة المطورة - متجاوبة بالكامل */}
            <div className="animate-fade-in animation-delay-200">
              <PredictiveAlertsFilters
                searchTerm={searchTerm}
                priorityFilter={priorityFilter}
                typeFilter={typeFilter}
                statusFilter={statusFilter}
                onSearchChange={handleSearchChange}
                onPriorityChange={setPriorityFilter}
                onTypeChange={setTypeFilter}
                onStatusChange={setStatusFilter}
                onExport={handleExportAlerts}
                onImport={handleImportAlerts}
              />
            </div>

            {/* قائمة التنبيهات المطورة - متجاوبة بالكامل */}
            <div className="animate-fade-in animation-delay-300">
              <PredictiveAlertsList
                alerts={filteredAlerts}
                isLoading={isLoading}
                isSubmitting={isSubmitting}
                onAcknowledge={handleAcknowledgeAlert}
                onResolve={handleResolveAlert}
                onDelete={handleDeleteAlert}
                onEdit={setEditingAlert}
              />
            </div>

            {/* معلومات النظام المطورة - متجاوبة بالكامل */}
            <div className="animate-fade-in animation-delay-400">
              <PredictiveAlertsInfo />
            </div>

            {/* نموذج إضافة وتعديل التنبيهات - متجاوب بالكامل */}
            <div className="animate-fade-in animation-delay-500">
              <AlertFormModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSave={handleAddAlert}
                editingAlert={editingAlert}
                isLoading={isSubmitting}
              />
            </div>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
};

// تصدير المكون كمكون افتراضي
export default PredictiveAlerts;
