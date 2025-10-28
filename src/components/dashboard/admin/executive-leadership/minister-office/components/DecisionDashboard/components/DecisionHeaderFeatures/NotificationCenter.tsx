/**
 * مكون مركز الإشعارات
 * يعرض الإشعارات والتنبيهات المهمة
 * مع إمكانيات التحكم في الإشعارات
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Bell, X, Check, AlertCircle, Info, CheckCircle } from 'lucide-react'; // أيقونات من Lucide
import { NotificationCenterProps } from './types'; // أنواع البيانات

// تعريف أيقونات أنواع الإشعارات
const NOTIFICATION_ICONS = {
  info: Info,
  warning: AlertCircle,
  error: AlertCircle,
  success: CheckCircle
} as const;

/**
 * مكون مركز الإشعارات
 */
const NotificationCenter: React.FC<NotificationCenterProps> = ({
  newNotifications,
  recentNotifications,
  onMarkAsRead,
  className = '',
  isLoading = false,
  error = null
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-3 ${className}`}
    >
      {/* رأس مركز الإشعارات */}
      <div className="flex items-center gap-2 mb-3">
        <Bell className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">الإشعارات</h4>
        {newNotifications > 0 && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {newNotifications}
          </span>
        )}
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* قائمة الإشعارات */}
      <div className="space-y-2">
        <AnimatePresence>
          {recentNotifications.length > 0 ? (
            recentNotifications.map((notification) => {
              const IconComponent = NOTIFICATION_ICONS[notification.type];

              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  className={`p-3 rounded-lg border transition-all ${
                    notification.read
                      ? 'bg-gray-50 border-gray-200'
                      : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <IconComponent className={`w-4 h-4 mt-0.5 ${
                      notification.type === 'error' ? 'text-red-600' :
                      notification.type === 'warning' ? 'text-yellow-600' :
                      notification.type === 'success' ? 'text-green-600' : 'text-blue-600'
                    }`} />

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(notification.timestamp).toLocaleString('ar-SA')}
                      </p>
                    </div>

                    {!notification.read && (
                      <button
                        onClick={() => onMarkAsRead(notification.id)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Check className="w-3 h-3 text-gray-600" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-6 text-gray-500">
              <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">لا توجد إشعارات جديدة</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث الإشعارات...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default NotificationCenter;
