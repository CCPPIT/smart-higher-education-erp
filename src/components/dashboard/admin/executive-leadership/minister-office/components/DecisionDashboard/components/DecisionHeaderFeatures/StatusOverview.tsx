/**
 * مكون نظرة عامة على حالات القرارات
 * يعرض توزيع القرارات حسب حالاتها المختلفة
 * مع رسوم بيانية تفاعلية ومؤشرات مرئية
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import {
  BarChart3,
  FileText,
  Clock,
  CheckCircle,
  CheckSquare,
  XCircle
} from 'lucide-react'; // أيقونات من Lucide
import { StatusOverviewProps } from './types'; // أنواع البيانات

// تعريف حالات القرارات
const STATUS_CONFIG = {
  draft: {
    label: 'مسودة',
    icon: FileText,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-200',
    progressColor: 'bg-gray-400'
  },
  review: {
    label: 'مراجعة',
    icon: Clock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-200',
    progressColor: 'bg-blue-500'
  },
  approved: {
    label: 'معتمد',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-200',
    progressColor: 'bg-green-500'
  },
  implemented: {
    label: 'منفذ',
    icon: CheckSquare,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-200',
    progressColor: 'bg-purple-500'
  },
  cancelled: {
    label: 'ملغي',
    icon: XCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-200',
    progressColor: 'bg-red-500'
  }
} as const;

/**
 * مكون نظرة عامة على الحالات
 * @param props - خصائص المكون
 * @returns عنصر JSX لنظرة عامة على الحالات
 */
const StatusOverview: React.FC<StatusOverviewProps> = ({
  statusDistribution,
  totalDecisions,
  onStatusFilter,
  className = '',
  isLoading = false,
  error = null
}) => {
  // تحويل توزيع الحالات إلى مصفوفة للعرض
  const statusItems = Object.entries(STATUS_CONFIG).map(([key, config]) => ({
    key,
    ...config,
    count: statusDistribution[key] || 0,
    percentage: totalDecisions > 0 ? ((statusDistribution[key] || 0) / totalDecisions) * 100 : 0
  }));

  // حساب أكثر حالة شيوعاً
  const mostCommonStatus = statusItems.reduce((prev, current) =>
    prev.count > current.count ? prev : current
  );

  return (
    // الحاوي الرئيسي لنظرة عامة على الحالات
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال
      className={`space-y-4 ${className}`} // أصناف CSS مع المساحات
    >
      {/* رأس النظرة العامة */}
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">
          توزيع حالات القرارات
        </h4>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
          {totalDecisions} إجمالي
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

      {/* قائمة حالات القرارات */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {statusItems.map((status, index) => {
            const IconComponent = status.icon;

            return (
              <motion.div
                key={status.key}
                initial={{ opacity: 0, x: -20, scale: 0.95 }} // بداية الرسم المتحرك
                animate={{ opacity: 1, x: 0, scale: 1 }} // نهاية الرسم المتحرك
                exit={{ opacity: 0, x: 20, scale: 0.95 }} // رسم متحرك للخروج
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: 'easeOut'
                }} // إعدادات الانتقال
                className="group"
              >
                <motion.button
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} // تأثيرات التمرير
                  whileTap={{ scale: 0.98 }} // تأثير النقر
                  onClick={() => onStatusFilter(status.key)}
                  disabled={isLoading}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                    status.count > 0
                      ? `${status.bgColor} ${status.borderColor} hover:shadow-md`
                      : 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
                  } ${isLoading ? 'opacity-50' : ''}`}
                >
                  {/* معلومات الحالة */}
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${status.bgColor} group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`w-4 h-4 ${status.color}`} />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-sm">
                        {status.label}
                      </p>
                      <p className="text-xs text-gray-500">
                        {status.count} قرار ({status.percentage.toFixed(1)}%)
                      </p>
                    </div>
                  </div>

                  {/* شريط التقدم والعدد */}
                  <div className="flex items-center gap-3">
                    {/* شريط التقدم البصري */}
                    <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${status.percentage}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                        className={`h-full ${status.progressColor} rounded-full`}
                      />
                    </div>

                    {/* عدد القرارات */}
                    <span className={`text-sm font-bold min-w-[2rem] text-center ${status.color}`}>
                      {status.count}
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* ملخص إضافي */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <mostCommonStatus.icon className={`w-4 h-4 ${mostCommonStatus.color}`} />
            <span className="text-sm font-medium text-gray-700">
              الحالة الأكثر شيوعاً:
            </span>
          </div>
          <div className="text-left">
            <p className={`text-sm font-bold ${mostCommonStatus.color}`}>
              {mostCommonStatus.label}
            </p>
            <p className="text-xs text-gray-500">
              {mostCommonStatus.count} قرار ({mostCommonStatus.percentage.toFixed(1)}%)
            </p>
          </div>
        </div>
      </motion.div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center py-4"
        >
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث البيانات...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StatusOverview;
