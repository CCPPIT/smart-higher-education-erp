/**
 * مكون الأنشطة الحديثة
 * يعرض أحدث الأنشطة والتغييرات على القرارات
 * مع تفاصيل زمنية وتأثيرات بصرية تفاعلية
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import {
  Activity,
  User,
  Plus,
  Edit,
  CheckCircle,
  Trash2,
  Clock
} from 'lucide-react'; // أيقونات من Lucide
import { RecentActivityProps } from './types'; // أنواع البيانات

// تعريف أنواع الأنشطة
const ACTIVITY_CONFIG = {
  created: {
    label: 'تم إنشاء قرار',
    icon: Plus,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-200',
    actionColor: 'text-green-700'
  },
  updated: {
    label: 'تم تحديث قرار',
    icon: Edit,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-200',
    actionColor: 'text-blue-700'
  },
  approved: {
    label: 'تم اعتماد قرار',
    icon: CheckCircle,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-200',
    actionColor: 'text-purple-700'
  },
  deleted: {
    label: 'تم حذف قرار',
    icon: Trash2,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-200',
    actionColor: 'text-red-700'
  }
} as const;

/**
 * مكون الأنشطة الحديثة
 * @param props - خصائص المكون
 * @returns عنصر JSX للأنشطة الحديثة
 */
const RecentActivity: React.FC<RecentActivityProps> = ({
  activities,
  maxItems = 5,
  className = '',
  isLoading = false,
  error = null
}) => {
  // تقييد عدد العناصر المعروضة
  const displayActivities = activities.slice(0, maxItems);

  // تنسيق التاريخ بالعربية
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'الآن';
    if (diffInMinutes < 60) return `منذ ${diffInMinutes} دقيقة`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `منذ ${diffInDays} يوم`;
  };

  return (
    // الحاوي الرئيسي للأنشطة الحديثة
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال
      className={`space-y-3 ${className}`} // أصناف CSS مع المساحات
    >
      {/* رأس الأنشطة */}
      <div className="flex items-center gap-2 mb-3">
        <Activity className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">
          الأنشطة الحديثة
        </h4>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
          {activities.length} نشاط
        </span>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
        >
          ⚠️ {error}
        </motion.div>
      )}

      {/* قائمة الأنشطة */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {displayActivities.length > 0 ? (
            displayActivities.map((activity, index) => {
              const activityConfig = ACTIVITY_CONFIG[activity.type];
              const IconComponent = activityConfig.icon;

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20, scale: 0.95 }} // بداية الرسم المتحرك
                  animate={{ opacity: 1, x: 0, scale: 1 }} // نهاية الرسم المتحرك
                  exit={{ opacity: 0, x: 20, scale: 0.95 }} // رسم متحرك للخروج
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: 'easeOut'
                  }} // إعدادات الانتقال
                  whileHover={{
                    scale: 1.02,
                    x: 4,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }} // تأثيرات التمرير
                  className="bg-white rounded-lg border border-gray-200 p-3 hover:border-gray-300 transition-all duration-200"
                >
                  {/* محتوى النشاط */}
                  <div className="flex items-start gap-3">
                    {/* أيقونة النشاط */}
                    <div className={`p-2 rounded-lg ${activityConfig.bgColor} group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`w-4 h-4 ${activityConfig.color}`} />
                    </div>

                    {/* تفاصيل النشاط */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {activity.title}
                        </p>
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${activityConfig.bgColor} ${activityConfig.actionColor}`}>
                          {activityConfig.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <User className="w-3 h-3" />
                        <span>{activity.user}</span>
                        <span>•</span>
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(activity.timestamp)}</span>
                      </div>
                    </div>

                    {/* مؤشر الوقت */}
                    <div className="text-xs text-gray-400">
                      {new Date(activity.timestamp).toLocaleTimeString('ar-SA', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            // رسالة عدم وجود أنشطة
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Activity className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">لا توجد أنشطة حديثة</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* عرض المزيد */}
      {activities.length > maxItems && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="text-center pt-2 border-t border-gray-200"
        >
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
            عرض المزيد ({activities.length - maxItems} أنشطة أخرى)
          </button>
        </motion.div>
      )}

      {/* مؤشر التحميل */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center py-4"
        >
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحميل الأنشطة...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default RecentActivity;
