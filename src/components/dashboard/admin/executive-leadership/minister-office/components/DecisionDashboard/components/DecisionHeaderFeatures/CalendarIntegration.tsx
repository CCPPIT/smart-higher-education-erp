/**
 * مكون التكامل مع التقويم
 * يدير الأحداث والمواعيد المتعلقة بالقرارات
 * مع مزامنة مع التقويم الشخصي
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Calendar, Clock, Plus, ExternalLink } from 'lucide-react'; // أيقونات من Lucide
import { CalendarIntegrationProps } from './types'; // أنواع البيانات

/**
 * مكون التكامل مع التقويم
 * @param props - خصائص المكون
 * @returns عنصر JSX للتكامل مع التقويم
 */
const CalendarIntegration: React.FC<CalendarIntegrationProps> = ({
  upcomingEvents = [],
  onOpenCalendar,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على لون الحدث حسب النوع
  const getEventColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'text-blue-600 bg-blue-100';
      case 'deadline': return 'text-red-600 bg-red-100';
      case 'review': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // دالة تنسيق التاريخ
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      month: 'short',
      day: 'numeric'
    });
  };

  // دالة تنسيق الوقت
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">الأحداث القادمة</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenCalendar}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </motion.button>
      </div>

      {/* حالة الخطأ */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-red-50 border border-red-200 rounded-lg"
        >
          <p className="text-sm text-red-700">⚠️ {error}</p>
        </motion.div>
      )}

      {/* حالة التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="mr-2 text-sm text-gray-600">جاري التحميل...</span>
        </div>
      )}

      {/* قائمة الأحداث */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {upcomingEvents.length > 0 ? (
            <>
              {upcomingEvents.slice(0, 3).map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onOpenCalendar?.()}
                >
                  {/* أيقونة نوع الحدث */}
                  <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                    {event.type === 'meeting' && <Clock className="w-4 h-4" />}
                    {event.type === 'deadline' && <Calendar className="w-4 h-4" />}
                    {event.type === 'review' && <Clock className="w-4 h-4" />}
                  </div>

                  {/* تفاصيل الحدث */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">
                      {event.title}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>{formatDate(event.date)}</span>
                      <span>•</span>
                      <span>{formatTime(event.date)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {upcomingEvents.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenCalendar}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع الأحداث ({upcomingEvents.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود أحداث */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد أحداث قادمة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenCalendar}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                إضافة حدث
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات سريعة */}
      <div className="pt-3 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {upcomingEvents.length}
            </div>
            <div className="text-xs text-gray-600">أحداث قادمة</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {upcomingEvents.filter(e => e.type === 'meeting').length}
            </div>
            <div className="text-xs text-gray-600">اجتماعات</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarIntegration;
