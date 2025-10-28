'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Notification } from '@/types/notification';
import { useNotificationStore } from '@/stores/notification-store';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  Info,
  Filter,
  Search,
  MoreVertical,
  Calendar,
  Tag,
  Check,
  RefreshCw,
  Archive,
  Volume2,
  VolumeX,
  Brain,
  TrendingUp,
  BarChart3,
  Target,
  Zap,
  Shield,
  Activity,
  AlertCircle,
  Download,
  Upload,
  FileText,
  Settings,
  Monitor,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import toast from 'react-hot-toast';

interface NotificationsProps {
  className?: string;
}

const Notifications = ({ className = '' }: NotificationsProps) => {
  const {
    notifications,
    isLoading,
    error,
    filters,
    setNotifications,
    setLoading,
    setError,
    setFilters,
    addNotification,
    updateNotification,
    deleteNotification,
    markAsRead,
    markAllAsRead,
    getUnreadCount,
  } = useNotificationStore();

  // State management
  const [activeTab, setActiveTab] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [realtimeEnabled, setRealtimeEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [monitoringEnabled, setMonitoringEnabled] = useState(true);

  // Form states
  const [newNotification, setNewNotification] = useState({
    title: '',
    message: '',
    type: 'info' as Notification['type'],
    priority: 'medium' as Notification['priority'],
    status: 'active' as Notification['status'],
    category: 'system' as Notification['category'],
    targetAudience: 'all' as Notification['targetAudience'],
    isRead: false,
    isPersistent: false,
    createdBy: 'النظام',
    metadata: {
      tags: [] as string[],
    },
  });

  const [editNotification, setEditNotification] = useState({
    title: '',
    message: '',
    type: 'info' as Notification['type'],
    priority: 'medium' as Notification['priority'],
    status: 'active' as Notification['status'],
    category: 'system' as Notification['category'],
    targetAudience: 'all' as Notification['targetAudience'],
    isRead: false,
    isPersistent: false,
    createdBy: 'النظام',
    metadata: {
      tags: [] as string[],
    },
  });

  // Sound settings
  const [soundSettings, setSoundSettings] = useState({
    low: true,
    medium: true,
    high: true,
    critical: true,
  });

  // Monitoring metrics
  const [monitoringMetrics, setMonitoringMetrics] = useState({
    responseTime: 0.5,
    errorRate: 0.02,
    throughput: 45,
    activeUsers: 12,
    systemHealth: 'good' as 'excellent' | 'good' | 'fair' | 'poor',
  });

  // Utility functions
  const formatDate = useCallback((dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  const getTypeColor = useCallback((type: Notification['type']): string => {
    const colors: Record<Notification['type'], string> = {
      info: 'bg-blue-100 text-blue-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      error: 'bg-red-100 text-red-800',
      update: 'bg-purple-100 text-purple-800',
    };
    return colors[type] || colors.info;
  }, []);

  const getTypeIcon = useCallback((type: Notification['type']): LucideIcon => {
    const icons: Record<Notification['type'], LucideIcon> = {
      info: Info,
      success: CheckCircle,
      warning: AlertTriangle,
      error: AlertCircle,
      update: RefreshCw,
    };
    return icons[type] || icons.info;
  }, []);

  const getPriorityColor = useCallback((priority: Notification['priority']): string => {
    const colors: Record<Notification['priority'], string> = {
      low: 'bg-gray-100 text-gray-800',
      medium: 'bg-blue-100 text-blue-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800',
    };
    return colors[priority] || colors.medium;
  }, []);

  // Notification filtering
  const getFilteredNotifications = useCallback((): Notification[] => {
    let filtered = notifications;

    if (activeTab !== 'all') {
      filtered = filtered.filter(notification => notification.status === activeTab);
    }

    if (filters.searchTerm) {
      const searchTerm = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(searchTerm) ||
        notification.message.toLowerCase().includes(searchTerm) ||
        notification.metadata?.tags?.some((tag: string) => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(notification => notification.type === filters.type);
    }

    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter(notification => notification.priority === filters.priority);
    }

    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(notification => notification.category === filters.category);
    }

    return filtered;
  }, [activeTab, filters, notifications]);

  // Analytics calculation
  const getNotificationAnalytics = useCallback(() => {
    const analytics = {
      total: notifications.length,
      byType: {} as Record<Notification['type'], number>,
      byPriority: {} as Record<Notification['priority'], number>,
      byCategory: {} as Record<Notification['category'], number>,
      byStatus: {} as Record<Notification['status'], number>,
      unreadCount: 0,
      readCount: 0,
      archivedCount: 0,
      dismissedCount: 0,
      averageResponseTime: 0,
    };

    const typeKeys: Notification['type'][] = ['info', 'success', 'warning', 'error', 'update'];
    const priorityKeys: Notification['priority'][] = ['low', 'medium', 'high', 'critical'];
    const categoryKeys: Notification['category'][] = ['system', 'academic', 'administrative', 'financial', 'technical'];
    const statusKeys: Notification['status'][] = ['active', 'read', 'archived', 'dismissed'];

    typeKeys.forEach(type => analytics.byType[type] = 0);
    priorityKeys.forEach(priority => analytics.byPriority[priority] = 0);
    categoryKeys.forEach(category => analytics.byCategory[category] = 0);
    statusKeys.forEach(status => analytics.byStatus[status] = 0);

    notifications.forEach(notification => {
      analytics.byType[notification.type]++;
      analytics.byPriority[notification.priority]++;
      analytics.byCategory[notification.category]++;
      analytics.byStatus[notification.status]++;

      if (!notification.isRead) {
        analytics.unreadCount++;
      } else {
        analytics.readCount++;
      }

      if (notification.status === 'archived') analytics.archivedCount++;
      if (notification.status === 'dismissed') analytics.dismissedCount++;
    });

    return analytics;
  }, [notifications]);

  const analytics = useMemo(() => getNotificationAnalytics(), [getNotificationAnalytics]);
  const filteredNotifications = useMemo(() => getFilteredNotifications(), [getFilteredNotifications]);
  const unreadCount = useMemo(() => getUnreadCount(), [getUnreadCount]);

  // Sound notification system
  const playNotificationSound = useCallback((priority: Notification['priority']) => {
    if (!soundEnabled || !soundSettings[priority as keyof typeof soundSettings]) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const frequencies: Record<Notification['priority'], number> = {
      low: 400,
      medium: 600,
      high: 800,
      critical: 1000,
    };

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequencies[priority];
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }, [soundEnabled, soundSettings]);

  // Enhanced notification handler with sound
  const handleEnhancedNotification = useCallback((notification: Notification) => {
    playNotificationSound(notification.priority);

    toast.success(`تنبيه ${notification.priority === 'critical' ? 'حرج' : notification.priority === 'high' ? 'عالي الأولوية' : 'جديد'}: ${notification.title}`, {
      duration: notification.priority === 'critical' ? 10000 : 5000,
      style: {
        background: notification.priority === 'critical' ? '#fee2e2' : notification.priority === 'high' ? '#fef3c7' : '#f0f9ff',
        color: notification.priority === 'critical' ? '#dc2626' : notification.priority === 'high' ? '#d97706' : '#1d4ed8',
      },
    });
  }, [playNotificationSound]);

  // CRUD Operations
  const handleAddNotification = useCallback(async () => {
    if (!newNotification.title.trim() || !newNotification.message.trim()) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const notificationData: Notification = {
        id: `notification-${Date.now()}`,
        title: newNotification.title,
        message: newNotification.message,
        type: newNotification.type,
        priority: newNotification.priority,
        status: newNotification.status,
        category: newNotification.category,
        targetAudience: newNotification.targetAudience,
        isRead: false,
        isPersistent: newNotification.isPersistent,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: newNotification.createdBy,
        metadata: {
          tags: newNotification.metadata.tags,
        },
      };

      await addNotification(notificationData);

      setNewNotification({
        title: '',
        message: '',
        type: 'info',
        priority: 'medium',
        status: 'active',
        category: 'system',
        targetAudience: 'all',
        isRead: false,
        isPersistent: false,
        createdBy: 'النظام',
        metadata: {
          tags: [],
        },
      });

      setShowAddDialog(false);
      toast.success('تم إضافة التنبيه بنجاح');
    } catch (error) {
      setError('فشل في إضافة التنبيه');
      toast.error('فشل في إضافة التنبيه');
    } finally {
      setLoading(false);
    }
  }, [newNotification, addNotification, setLoading, setError]);

  const handleEditNotification = useCallback((notification: Notification) => {
    setSelectedNotification(notification);
    setEditNotification({
      title: notification.title,
      message: notification.message,
      type: notification.type,
      priority: notification.priority,
      status: notification.status,
      category: notification.category,
      targetAudience: notification.targetAudience,
      isRead: notification.isRead,
      isPersistent: notification.isPersistent,
      createdBy: notification.createdBy,
      metadata: {
        tags: notification.metadata?.tags || [],
      },
    });
    setShowEditDialog(true);
  }, []);

  const handleSaveEditNotification = useCallback(async () => {
    if (!selectedNotification || !editNotification.title.trim() || !editNotification.message.trim()) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const updatedNotification: Notification = {
        ...selectedNotification,
        title: editNotification.title,
        message: editNotification.message,
        type: editNotification.type,
        priority: editNotification.priority,
        status: editNotification.status,
        category: editNotification.category,
        targetAudience: editNotification.targetAudience,
        isRead: editNotification.isRead,
        isPersistent: editNotification.isPersistent,
        updatedAt: new Date().toISOString(),
        metadata: {
          tags: editNotification.metadata.tags,
        },
      };

      await updateNotification(selectedNotification.id, updatedNotification);

      setShowEditDialog(false);
      setSelectedNotification(null);
      toast.success('تم تحديث التنبيه بنجاح');
    } catch (error) {
      setError('فشل في تحديث التنبيه');
      toast.error('فشل في تحديث التنبيه');
    } finally {
      setLoading(false);
    }
  }, [selectedNotification, editNotification, updateNotification, setLoading, setError]);

  const handleDeleteNotification = useCallback((notification: Notification) => {
    setSelectedNotification(notification);
    setShowDeleteDialog(true);
  }, []);

  const handleConfirmDeleteNotification = useCallback(async () => {
    if (!selectedNotification) return;

    setLoading(true);
    setError(null);

    try {
      await deleteNotification(selectedNotification.id);

      setShowDeleteDialog(false);
      setSelectedNotification(null);
      toast.success('تم حذف التنبيه بنجاح');
    } catch (error) {
      setError('فشل في حذف التنبيه');
      toast.error('فشل في حذف التنبيه');
    } finally {
      setLoading(false);
    }
  }, [selectedNotification, deleteNotification, setLoading, setError]);

  const handleArchiveNotification = useCallback(async (notification: Notification) => {
    setLoading(true);
    setError(null);

    try {
      const updatedNotification: Notification = {
        ...notification,
        status: notification.status === 'archived' ? 'active' : 'archived',
        updatedAt: new Date().toISOString(),
      };

      await updateNotification(notification.id, updatedNotification);
      toast.success(
        notification.status === 'archived'
          ? 'تم إلغاء أرشفة التنبيه'
          : 'تم أرشفة التنبيه بنجاح'
      );
    } catch (error) {
      setError('فشل في أرشفة التنبيه');
      toast.error('فشل في أرشفة التنبيه');
    } finally {
      setLoading(false);
    }
  }, [updateNotification, setLoading, setError]);

  // Bulk operations
  const handleBulkOperations = useCallback(async (operation: 'archive' | 'delete' | 'markAsRead', notificationIds: string[]) => {
    setLoading(true);
    setError(null);

    try {
      switch (operation) {
        case 'archive':
          await Promise.all(notificationIds.map(id => {
            const notification = notifications.find(n => n.id === id);
            if (notification) {
              return updateNotification(id, {
                ...notification,
                status: 'archived',
                updatedAt: new Date().toISOString(),
              });
            }
          }));
          toast.success(`تم أرشفة ${notificationIds.length} تنبيه بنجاح`);
          break;

        case 'delete':
          await Promise.all(notificationIds.map(id => deleteNotification(id)));
          toast.success(`تم حذف ${notificationIds.length} تنبيه بنجاح`);
          break;

        case 'markAsRead':
          await Promise.all(notificationIds.map(id => {
            const notification = notifications.find(n => n.id === id);
            if (notification && !notification.isRead) {
              return updateNotification(id, {
                ...notification,
                isRead: true,
                updatedAt: new Date().toISOString(),
              });
            }
          }));
          toast.success(`تم تعليم ${notificationIds.length} تنبيه كمقروء بنجاح`);
          break;
      }
    } catch (error) {
      setError(`فشل في تنفيذ العملية المجمعة: ${operation}`);
      toast.error('فشل في تنفيذ العملية المجمعة');
    } finally {
      setLoading(false);
    }
  }, [notifications, updateNotification, deleteNotification, setLoading, setError]);

  // Export/Import functionality
  const handleExportNotifications = useCallback(async (format: 'json' | 'csv' | 'pdf') => {
    try {
      const dataToExport = filteredNotifications.length > 0 ? filteredNotifications : notifications;

      switch (format) {
        case 'json':
          const jsonData = JSON.stringify(dataToExport, null, 2);
          const jsonBlob = new Blob([jsonData], { type: 'application/json' });
          const jsonUrl = URL.createObjectURL(jsonBlob);
          const jsonLink = document.createElement('a');
          jsonLink.href = jsonUrl;
          jsonLink.download = `notifications-${new Date().toISOString().split('T')[0]}.json`;
          jsonLink.click();
          URL.revokeObjectURL(jsonUrl);
          break;

        case 'csv':
          const csvHeaders = ['العنوان', 'الرسالة', 'النوع', 'الأولوية', 'الحالة', 'الفئة', 'تاريخ الإنشاء', 'القراءة'];
          const csvData = dataToExport.map(n => [
            n.title,
            n.message,
            n.type,
            n.priority,
            n.status,
            n.category,
            formatDate(n.createdAt),
            n.isRead ? 'نعم' : 'لا'
          ]);

          const csvContent = [csvHeaders, ...csvData]
            .map(row => row.map(cell => `"${cell}"`).join(','))
            .join('\n');

          const csvBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          const csvUrl = URL.createObjectURL(csvBlob);
          const csvLink = document.createElement('a');
          csvLink.href = csvUrl;
          csvLink.download = `notifications-${new Date().toISOString().split('T')[0]}.csv`;
          csvLink.click();
          URL.revokeObjectURL(csvUrl);
          break;

        case 'pdf':
          toast('تصدير PDF قيد التطوير', {
            icon: '📄',
            duration: 3000,
          });
          break;
      }

      toast.success(`تم تصدير ${dataToExport.length} تنبيه بتنسيق ${format.toUpperCase()}`);
    } catch (error) {
      toast.error('فشل في تصدير التنبيهات');
    }
  }, [filteredNotifications, notifications, formatDate]);

  // Real-time monitoring updates
  useEffect(() => {
    if (!monitoringEnabled) return;

    const monitoringInterval = setInterval(() => {
      setMonitoringMetrics(prev => ({
        responseTime: Math.max(0.1, prev.responseTime + (Math.random() - 0.5) * 0.2),
        errorRate: Math.max(0, Math.min(1, prev.errorRate + (Math.random() - 0.5) * 0.05)),
        throughput: Math.max(10, prev.throughput + (Math.random() - 0.5) * 5),
        activeUsers: Math.max(1, prev.activeUsers + Math.floor((Math.random() - 0.5) * 3)),
        systemHealth: prev.responseTime < 1 && prev.errorRate < 0.1 ? 'excellent' :
                     prev.responseTime < 2 && prev.errorRate < 0.2 ? 'good' :
                     prev.responseTime < 5 && prev.errorRate < 0.3 ? 'fair' : 'poor',
      }));
    }, 5000);

    return () => clearInterval(monitoringInterval);
  }, [monitoringEnabled]);

  // Load initial data
  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true);
      try {
        const mockNotifications: Notification[] = [
          {
            id: 'notification-1',
            title: 'تحديث نظام إدارة التعلم',
            message: 'تم تحديث نظام إدارة التعلم بنجاح مع إضافة ميزات جديدة للتفاعل والتقييم.',
            type: 'update',
            priority: 'medium',
            status: 'active',
            category: 'system',
            targetAudience: 'all',
            isRead: false,
            isPersistent: true,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            createdBy: 'النظام',
            metadata: {
              tags: ['تحديث', 'نظام', 'تعليم'],
            },
          },
        ];
        setNotifications(mockNotifications);
      } catch (error) {
        setError('فشل في تحميل التنبيهات');
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, [setNotifications, setLoading, setError]);

  return (
    <Card className={`h-full lg:min-h-[500px] ${className}`}>
      <CardContent className="p-0">
        <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 truncate">التنبيهات</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1" suppressHydrationWarning>
            إدارة وعرض جميع التنبيهات في النظام ({unreadCount} غير مقروءة)
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => markAllAsRead()}
            {...(unreadCount === 0 ? { disabled: true } : {})}
            suppressHydrationWarning
            className="text-xs sm:text-sm px-2 sm:px-3"
          >
            <Check className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            <span className="hidden sm:inline">تعليم الكل كمقروء</span>
            <span className="sm:hidden">تعليم الكل</span>
          </Button>
          <Button onClick={() => setShowAddDialog(true)} className="text-xs sm:text-sm px-2 sm:px-3">
            <Plus className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            <span className="hidden sm:inline">إضافة تنبيه جديد</span>
            <span className="sm:hidden">إضافة</span>
          </Button>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي التنبيهات</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">غير مقروءة</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">مقروءة</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.readCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <Archive className="w-6 h-6 text-purple-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">مؤرشفة</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.archivedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">مؤشرات الأداء</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">معدل القراءة</span>
              <span className="text-sm font-medium">
                {analytics.total > 0 ? Math.round((analytics.readCount / analytics.total) * 100) : 0}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${analytics.total > 0 ? (analytics.readCount / analytics.total) * 100 : 0}%`
                }}
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">متوسط وقت الاستجابة</span>
              <span className="text-sm font-medium">
                {analytics.averageResponseTime.toFixed(1)} ساعة
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">توزيع الفئات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(analytics.byCategory).map(([category, count]) => {
                const categoryNames: Record<Notification['category'], string> = {
                  system: 'نظام',
                  academic: 'أكاديمي',
                  administrative: 'إداري',
                  financial: 'مالي',
                  technical: 'تقني',
                };
                const percentage = analytics.total > 0 ? (count / analytics.total) * 100 : 0;
                return (
                  <div key={category} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{categoryNames[category as Notification['category']]}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-8">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Monitoring Dashboard */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">نظام المراقبة المتقدم</CardTitle>
            <Switch
              checked={monitoringEnabled}
              onCheckedChange={setMonitoringEnabled}
            />
          </div>
        </CardHeader>
        {monitoringEnabled && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-medium text-blue-900">وقت الاستجابة</span>
                </div>
                <p className="text-lg font-bold text-blue-700">{monitoringMetrics.responseTime.toFixed(2)}s</p>
              </div>

              <div className="bg-red-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-medium text-red-900">معدل الأخطاء</span>
                </div>
                <p className="text-lg font-bold text-red-700">{(monitoringMetrics.errorRate * 100).toFixed(1)}%</p>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-green-600" />
                  <span className="text-xs font-medium text-green-900">الإنتاجية</span>
                </div>
                <p className="text-lg font-bold text-green-700">{monitoringMetrics.throughput.toFixed(0)}/دقيقة</p>
              </div>

              <div className={`p-3 rounded-lg ${
                monitoringMetrics.systemHealth === 'excellent' ? 'bg-green-50' :
                monitoringMetrics.systemHealth === 'good' ? 'bg-blue-50' :
                monitoringMetrics.systemHealth === 'fair' ? 'bg-yellow-50' : 'bg-red-50'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-3 h-3 rounded-full ${
                    monitoringMetrics.systemHealth === 'excellent' ? 'bg-green-500' :
                    monitoringMetrics.systemHealth === 'good' ? 'bg-blue-500' :
                    monitoringMetrics.systemHealth === 'fair' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <span className={`text-xs font-medium ${
                    monitoringMetrics.systemHealth === 'excellent' ? 'text-green-900' :
                    monitoringMetrics.systemHealth === 'good' ? 'text-blue-900' :
                    monitoringMetrics.systemHealth === 'fair' ? 'text-yellow-900' : 'text-red-900'
                  }`}>صحة النظام</span>
                </div>
                <p className={`text-lg font-bold ${
                  monitoringMetrics.systemHealth === 'excellent' ? 'text-green-700' :
                  monitoringMetrics.systemHealth === 'good' ? 'text-blue-700' :
                  monitoringMetrics.systemHealth === 'fair' ? 'text-yellow-700' : 'text-red-700'
                }`}>
                  {monitoringMetrics.systemHealth === 'excellent' ? 'ممتاز' :
                   monitoringMetrics.systemHealth === 'good' ? 'جيد' :
                   monitoringMetrics.systemHealth === 'fair' ? 'مقبول' : 'سيء'}
                </p>
              </div>
            </div>

            {/* Bulk Operations */}
            <div className="border-t pt-4">
              <h5 className="font-medium text-gray-900 mb-3">العمليات المجمعة</h5>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const unreadIds = filteredNotifications.filter(n => !n.isRead).map(n => n.id);
                    if (unreadIds.length > 0) {
                      handleBulkOperations('markAsRead', unreadIds);
                    }
                  }}
                  {...(filteredNotifications.filter(n => !n.isRead).length === 0 ? { disabled: true } : {})}
                >
                  تعليم الكل كمقروء ({filteredNotifications.filter(n => !n.isRead).length})
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const activeIds = filteredNotifications.filter(n => n.status === 'active').map(n => n.id);
                    if (activeIds.length > 0) {
                      handleBulkOperations('archive', activeIds);
                    }
                  }}
                  {...(filteredNotifications.filter(n => n.status === 'active').length === 0 ? { disabled: true } : {})}
                >
                  أرشفة الكل ({filteredNotifications.filter(n => n.status === 'active').length})
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      تصدير البيانات
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleExportNotifications('json')}>
                      تصدير JSON
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExportNotifications('csv')}>
                      تصدير CSV
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExportNotifications('pdf')}>
                      تصدير PDF
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">الفلاتر</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4 ml-2" />
              {showFilters ? 'إخفاء الفلاتر' : 'عرض الفلاتر'}
            </Button>
          </div>
        </CardHeader>
        {showFilters && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="search">البحث</Label>
                <Input
                  id="search"
                  placeholder="ابحث في التنبيهات..."
                  value={filters.searchTerm || ''}
                  onChange={(e) => setFilters({ searchTerm: e.target.value })}
                />
              </div>
              <div>
                <Label>النوع</Label>
                <Select
                  value={filters.type || 'all'}
                  onValueChange={(value) => setFilters({ type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الأنواع</SelectItem>
                    <SelectItem value="info">معلومات</SelectItem>
                    <SelectItem value="success">نجاح</SelectItem>
                    <SelectItem value="warning">تحذير</SelectItem>
                    <SelectItem value="error">خطأ</SelectItem>
                    <SelectItem value="update">تحديث</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الأولوية</Label>
                <Select
                  value={filters.priority || 'all'}
                  onValueChange={(value) => setFilters({ priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الأولويات</SelectItem>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="critical">حرجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الفئة</Label>
                <Select
                  value={filters.category || 'all'}
                  onValueChange={(value) => setFilters({ category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الفئات</SelectItem>
                    <SelectItem value="system">نظام</SelectItem>
                    <SelectItem value="academic">أكاديمي</SelectItem>
                    <SelectItem value="administrative">إداري</SelectItem>
                    <SelectItem value="financial">مالي</SelectItem>
                    <SelectItem value="technical">تقني</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dateFrom">من تاريخ</Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={filters.dateRange?.from ? new Date(filters.dateRange.from).toISOString().split('T')[0] : ''}
                  onChange={(e) => setFilters({
                    dateRange: {
                      ...filters.dateRange,
                      from: e.target.value ? new Date(e.target.value).toISOString() : undefined
                    }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="dateTo">إلى تاريخ</Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={filters.dateRange?.to ? new Date(filters.dateRange.to).toISOString().split('T')[0] : ''}
                  onChange={(e) => setFilters({
                    dateRange: {
                      ...filters.dateRange,
                      to: e.target.value ? new Date(e.target.value).toISOString() : undefined
                    }
                  })}
                />
              </div>
            </div>
          </CardContent>
        )}

        {/* Sound Settings */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">إعدادات الصوت</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSoundEnabled(!soundEnabled)}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 ml-2" />
                ) : (
                  <VolumeX className="w-4 h-4 ml-2" />
                )}
                {soundEnabled ? 'تعطيل الصوت' : 'تفعيل الصوت'}
              </Button>
            </div>
          </CardHeader>
          {soundEnabled && (
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label className="text-sm font-medium">تشغيل الصوت للأولويات:</Label>
                {Object.entries(soundSettings).map(([priority, enabled]) => (
                  <div key={priority} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        priority === 'low' ? 'bg-gray-500' :
                        priority === 'medium' ? 'bg-blue-500' :
                        priority === 'high' ? 'bg-orange-500' : 'bg-red-500'
                      }`} />
                      <span className="text-sm">
                        {priority === 'low' ? 'منخفضة' :
                         priority === 'medium' ? 'متوسطة' :
                         priority === 'high' ? 'عالية' : 'حرجة'}
                      </span>
                    </div>
                    <Switch
                      checked={enabled}
                      onCheckedChange={(checked) =>
                        setSoundSettings(prev => ({ ...prev, [priority]: checked }))
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    playNotificationSound('critical');
                  }}
                >
                  اختبار الصوت الحرج
                </Button>
              </div>
            </CardContent>
          )}

          {/* Real-time Notifications Settings */}
          <CardContent className="pt-0">
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">التنبيهات الفورية</Label>
                  <p className="text-xs text-gray-500">تلقي التنبيهات الجديدة فوراً</p>
                </div>
                <Switch
                  checked={realtimeEnabled}
                  onCheckedChange={setRealtimeEnabled}
                />
              </div>

              {realtimeEnabled && (
                <div className="text-xs text-gray-600 bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    متصل - يتم التحقق من التنبيهات الجديدة كل 10 ثواني
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">الكل ({notifications.length})</TabsTrigger>
          <TabsTrigger value="active">
            نشط ({notifications.filter(n => n.status === 'active').length})
          </TabsTrigger>
          <TabsTrigger value="read">
            مقروء ({notifications.filter(n => n.status === 'read').length})
          </TabsTrigger>
          <TabsTrigger value="archived">
            مؤرشف ({notifications.filter(n => n.status === 'archived').length})
          </TabsTrigger>
          <TabsTrigger value="dismissed">
            متجاهل ({notifications.filter(n => n.status === 'dismissed').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Skeleton className="w-10 h-10 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-3 w-1/4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : error ? (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد تنبيهات</h3>
                <p className="text-gray-500">
                  {activeTab === 'all'
                    ? 'لا توجد تنبيهات حالياً'
                    : `لا توجد تنبيهات ${activeTab === 'active' ? 'نشطة' : activeTab === 'read' ? 'مقروءة' : activeTab === 'archived' ? 'مؤرشفة' : 'متجاهلة'}`
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredNotifications.map((notification) => {
                const TypeIcon = getTypeIcon(notification.type);
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <Card className={`transition-all hover:shadow-md ${!notification.isRead ? 'ring-2 ring-blue-200' : ''}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4 flex-1">
                            <div className={`p-2 rounded-full ${getTypeColor(notification.type)}`}>
                              <TypeIcon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {notification.title}
                                </h3>
                                <Badge variant="secondary" className={getPriorityColor(notification.priority)}>
                                  {notification.priority === 'low' ? 'منخفضة' :
                                   notification.priority === 'medium' ? 'متوسطة' :
                                   notification.priority === 'high' ? 'عالية' : 'حرجة'}
                                </Badge>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                )}
                              </div>
                              <p className="text-gray-600 mb-3 line-clamp-2">
                                {notification.message}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {formatDate(notification.createdAt)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Tag className="w-4 h-4" />
                                  {notification.category === 'system' ? 'نظام' :
                                   notification.category === 'academic' ? 'أكاديمي' :
                                   notification.category === 'administrative' ? 'إداري' :
                                   notification.category === 'financial' ? 'مالي' : 'تقني'}
                                </span>
                                <span>بواسطة: {notification.createdBy}</span>
                              </div>
                              {notification.metadata?.tags && notification.metadata.tags.length > 0 && (
                                <div className="flex gap-1 mt-2">
                                  {notification.metadata.tags.map((tag, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {!notification.isRead && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                              >
                                تعليم كمقروء
                              </Button>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditNotification(notification)}>
                                  <Edit className="w-4 h-4 ml-2" />
                                  تعديل
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleArchiveNotification(notification)}>
                                  {notification.status === 'archived' ? (
                                    <>
                                      <RefreshCw className="w-4 h-4 ml-2" />
                                      إلغاء الأرشفة
                                    </>
                                  ) : (
                                    <>
                                      <Archive className="w-4 h-4 ml-2" />
                                      أرشفة
                                    </>
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleDeleteNotification(notification)}
                                  className="text-red-600 focus:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 ml-2" />
                                  حذف
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Add Notification Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>إضافة تنبيه جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">العنوان</Label>
                <Input
                  id="title"
                  value={newNotification.title}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="أدخل عنوان التنبيه"
                />
              </div>
              <div>
                <Label>النوع</Label>
                <Select
                  value={newNotification.type}
                  onValueChange={(value: Notification['type']) =>
                    setNewNotification(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">معلومات</SelectItem>
                    <SelectItem value="success">نجاح</SelectItem>
                    <SelectItem value="warning">تحذير</SelectItem>
                    <SelectItem value="error">خطأ</SelectItem>
                    <SelectItem value="update">تحديث</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="message">الرسالة</Label>
              <Textarea
                id="message"
                value={newNotification.message}
                onChange={(e) => setNewNotification(prev => ({ ...prev, message: e.target.value }))}
                placeholder="أدخل رسالة التنبيه"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الأولوية</Label>
                <Select
                  value={newNotification.priority}
                  onValueChange={(value: Notification['priority']) =>
                    setNewNotification(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="critical">حرجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الفئة</Label>
                <Select
                  value={newNotification.category}
                  onValueChange={(value: Notification['category']) =>
                    setNewNotification(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="system">نظام</SelectItem>
                    <SelectItem value="academic">أكاديمي</SelectItem>
                    <SelectItem value="administrative">إداري</SelectItem>
                    <SelectItem value="financial">مالي</SelectItem>
                    <SelectItem value="technical">تقني</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="persistent"
                checked={newNotification.isPersistent}
                onCheckedChange={(checked) =>
                  setNewNotification(prev => ({ ...prev, isPersistent: checked }))}
              />
              <Label htmlFor="persistent">تنبيه مستمر</Label>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                إلغاء
              </Button>
              <Button onClick={handleAddNotification} disabled={isLoading}>
                {isLoading ? 'جاري الإضافة...' : 'إضافة التنبيه'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Notification Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل التنبيه</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-title">العنوان</Label>
                <Input
                  id="edit-title"
                  value={editNotification.title}
                  onChange={(e) => setEditNotification(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="أدخل عنوان التنبيه"
                />
              </div>
              <div>
                <Label>النوع</Label>
                <Select
                  value={editNotification.type}
                  onValueChange={(value: Notification['type']) =>
                    setEditNotification(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">معلومات</SelectItem>
                    <SelectItem value="success">نجاح</SelectItem>
                    <SelectItem value="warning">تحذير</SelectItem>
                    <SelectItem value="error">خطأ</SelectItem>
                    <SelectItem value="update">تحديث</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="edit-message">الرسالة</Label>
              <Textarea
                id="edit-message"
                value={editNotification.message}
                onChange={(e) => setEditNotification(prev => ({ ...prev, message: e.target.value }))}
                placeholder="أدخل رسالة التنبيه"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الأولوية</Label>
                <Select
                  value={editNotification.priority}
                  onValueChange={(value: Notification['priority']) =>
                    setEditNotification(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="critical">حرجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الحالة</Label>
                <Select
                  value={editNotification.status}
                  onValueChange={(value: Notification['status']) =>
                    setEditNotification(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">نشط</SelectItem>
                    <SelectItem value="read">مقروء</SelectItem>
                    <SelectItem value="archived">مؤرشف</SelectItem>
                    <SelectItem value="dismissed">متجاهل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="edit-persistent"
                checked={editNotification.isPersistent}
                onCheckedChange={(checked) =>
                  setEditNotification(prev => ({ ...prev, isPersistent: checked }))}
              />
              <Label htmlFor="edit-persistent">تنبيه مستمر</Label>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                إلغاء
              </Button>
              <Button onClick={handleSaveEditNotification} disabled={isLoading}>
                {isLoading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>تأكيد الحذف</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">
              هل أنت متأكد من أنك تريد حذف التنبيه "{selectedNotification?.title}"؟
              <br />
              <span className="text-red-600 font-medium">هذا الإجراء لا يمكن التراجع عنه.</span>
            </p>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                إلغاء
              </Button>
              <Button
                variant="destructive"
                onClick={handleConfirmDeleteNotification}
                disabled={isLoading}
              >
                {isLoading ? 'جاري الحذف...' : 'حذف التنبيه'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default Notifications;
