import React from 'react';
import { Bell, Plus, CheckCircle, Filter, Shield, Brain, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNotificationStore } from '@/stores/notification-store';

interface NotificationHeaderProps {
  onAddClick: () => void;
  onMarkAllRead: () => void;
  onToggleFilters: () => void;
  onAnalyzeRisks: () => void;
  onGenerateAlerts: () => void;
  onAnalyzeTrends: () => void;
  showFilters: boolean;
}

export const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  onAddClick,
  onMarkAllRead,
  onToggleFilters,
  onAnalyzeRisks,
  onGenerateAlerts,
  onAnalyzeTrends,
  showFilters,
}) => {
  const { notifications, getUnreadCount, getNotificationsByStatus } = useNotificationStore();

  return (
    <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 lg:p-8 border border-blue-100 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="w-5 h-5 text-orange-600" />
              {getUnreadCount() > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{getUnreadCount()}</span>
                </div>
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">التنبيهات والإشعارات</h1>
              <p className="text-gray-600 mt-1">إدارة شاملة وفعالة لجميع التنبيهات والإشعارات في النظام</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 font-medium">{notifications.length} تنبيه متاح</span>
            </div>
            <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg backdrop-blur-sm">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-700 font-medium">{getNotificationsByStatus('active').length} نشط</span>
            </div>
            <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg backdrop-blur-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700 font-medium">{getNotificationsByStatus('read').length} مقروء</span>
            </div>
            <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg backdrop-blur-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-gray-700 font-medium">{getUnreadCount()} غير مقروء</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onAddClick}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
            size="lg"
          >
            <Plus className="w-5 h-5 ml-2" />
            إضافة تنبيه جديد
          </Button>
          <Button
            onClick={onMarkAllRead}
            disabled={notifications.length === 0}
            variant="outline"
            size="lg"
            className="border-green-200 text-green-700 hover:bg-green-50 disabled:opacity-50"
          >
            <CheckCircle className="w-5 h-5 ml-2" />
            تعليم الكل كمقروء
          </Button>
          <Button
            onClick={onToggleFilters}
            variant="outline"
            size="lg"
            className="border-blue-200 text-blue-700 hover:bg-blue-50"
          >
            <Filter className="w-5 h-5 ml-2" />
            الفلاتر المتقدمة
          </Button>
          <Button
            onClick={onAnalyzeRisks}
            variant="outline"
            size="lg"
            className="border-red-200 text-red-700 hover:bg-red-50"
          >
            <Shield className="w-5 h-5 ml-2" />
            تحليل المخاطر
          </Button>
          <Button
            onClick={onGenerateAlerts}
            variant="outline"
            size="lg"
            className="border-purple-200 text-purple-700 hover:bg-purple-50"
          >
            <Brain className="w-5 h-5 ml-2" />
            تنبيهات استباقية
          </Button>
          <Button
            onClick={onAnalyzeTrends}
            variant="outline"
            size="lg"
            className="border-green-200 text-green-700 hover:bg-green-50"
          >
            <BarChart3 className="w-5 h-5 ml-2" />
            تحليل الاتجاهات
          </Button>
        </div>
      </div>
    </div>
  );
};
