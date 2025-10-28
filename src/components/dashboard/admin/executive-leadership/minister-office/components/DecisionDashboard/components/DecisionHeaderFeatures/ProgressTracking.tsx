/**
 * مكون تتبع التقدم
 * يراقب تقدم تنفيذ القرارات والمهام
 * مع عرض النسب المئوية والإحصائيات
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { TrendingUp, CheckCircle, Clock, ExternalLink, Target } from 'lucide-react'; // أيقونات من Lucide
import { ProgressTrackingProps } from './types'; // أنواع البيانات

/**
 * مكون تتبع التقدم
 * @param props - خصائص المكون
 * @returns عنصر JSX لتتبع التقدم
 */
const ProgressTracking: React.FC<ProgressTrackingProps> = ({
  overallProgress = 0,
  completedTasks = 0,
  totalTasks = 0,
  onOpenProgressTracker,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب النسبة المئوية للمهام المكتملة
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // دالة الحصول على لون التقدم
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 60) return 'text-blue-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  // دالة الحصول على لون شريط التقدم
  const getProgressBarColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // دالة الحصول على نص الحالة
  const getStatusText = (progress: number) => {
    if (progress >= 80) return 'ممتاز';
    if (progress >= 60) return 'جيد';
    if (progress >= 40) return 'متوسط';
    return 'ضعيف';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">تتبع التقدم</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenProgressTracker}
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

      {/* مؤشر التقدم الرئيسي */}
      {!isLoading && !error && (
        <div className="space-y-4">
          {/* التقدم العام */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-4 bg-gray-50 rounded-lg"
          >
            <div className="text-3xl font-bold mb-2">
              <span className={getProgressColor(overallProgress)}>
                {overallProgress}%
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-3">
              إنجاز عام • {getStatusText(overallProgress)}
            </div>

            {/* شريط التقدم */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-3 rounded-full ${getProgressBarColor(overallProgress)}`}
              />
            </div>
          </motion.div>

          {/* تفاصيل المهام */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center p-3 bg-green-50 rounded-lg"
            >
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-lg font-semibold text-green-600">
                {completedTasks}
              </div>
              <div className="text-xs text-gray-600">مكتملة</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center p-3 bg-blue-50 rounded-lg"
            >
              <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-lg font-semibold text-blue-600">
                {totalTasks - completedTasks}
              </div>
              <div className="text-xs text-gray-600">متبقية</div>
            </motion.div>
          </div>

          {/* نسبة الإنجاز */}
          {totalTasks > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">
                  معدل الإنجاز
                </span>
              </div>
              <div className="text-xl font-bold text-gray-900">
                {completionRate.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-600">
                {completedTasks} من {totalTasks} مهمة
              </div>
            </motion.div>
          )}

          {/* حالة عدم وجود مهام */}
          {totalTasks === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Target className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد مهام للتتبع</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenProgressTracker}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                إضافة مهمة
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات إضافية */}
      {totalTasks > 0 && (
        <div className="pt-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {completionRate.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-600">معدل الإنجاز</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {totalTasks - completedTasks}
              </div>
              <div className="text-xs text-gray-600">مهام متبقية</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressTracking;
