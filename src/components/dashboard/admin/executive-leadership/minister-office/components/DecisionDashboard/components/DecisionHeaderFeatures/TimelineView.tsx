/**
 * مكون العرض الزمني
 * يعرض القرارات في شكل زمني تفاعلي
 * مع إمكانيات التصفح والفلترة الزمنية
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Calendar, Clock, Filter } from 'lucide-react'; // أيقونات من Lucide
import { TimelineViewProps } from './types'; // أنواع البيانات

/**
 * مكون العرض الزمني
 */
const TimelineView: React.FC<TimelineViewProps> = ({
  scheduledDecisions,
  viewMode,
  onViewModeChange,
  className = '',
  isLoading = false,
  error = null
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-4 ${className}`}
    >
      {/* رأس العرض الزمني */}
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">العرض الزمني</h4>
      </div>

      {/* التحكم في وضع العرض */}
      <div className="flex items-center gap-2 mb-4">
        {(['day', 'week', 'month'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => onViewModeChange(mode)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
              viewMode === mode
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {mode === 'day' ? 'يومي' : mode === 'week' ? 'أسبوعي' : 'شهري'}
          </button>
        ))}
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* قائمة القرارات المجدولة */}
      <div className="space-y-2">
        {scheduledDecisions.map((decision, index) => (
          <motion.div
            key={decision.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-gray-200 rounded-lg p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                <div>
                  <p className="font-medium text-sm">{decision.title}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(decision.date).toLocaleDateString('ar-SA')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  decision.status === 'approved' ? 'bg-green-100 text-green-700' :
                  decision.status === 'review' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {decision.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحميل الجدول الزمني...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default TimelineView;
