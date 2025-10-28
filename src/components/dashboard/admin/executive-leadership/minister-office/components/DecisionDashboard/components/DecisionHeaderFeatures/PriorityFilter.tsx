/**
 * مكون فلتر الأولوية
 * يتيح للمستخدم تصفية القرارات حسب مستوى الأولوية
 * مع عرض مرئي لتوزيع الأولويات وحركات تفاعلية
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Filter, Flame, AlertTriangle, Clock, CheckCircle } from 'lucide-react'; // أيقونات من Lucide
import { PriorityFilterProps } from './types'; // أنواع البيانات

// تعريف أولويات القرارات
const PRIORITY_CONFIG = {
  urgent: {
    label: 'عاجل',
    icon: Flame,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-200',
    countColor: 'text-red-700'
  },
  high: {
    label: 'عالية',
    icon: AlertTriangle,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    borderColor: 'border-orange-200',
    countColor: 'text-orange-700'
  },
  medium: {
    label: 'متوسطة',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    borderColor: 'border-yellow-200',
    countColor: 'text-yellow-700'
  },
  low: {
    label: 'منخفضة',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-200',
    countColor: 'text-green-700'
  },
  all: {
    label: 'الكل',
    icon: Filter,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-200',
    countColor: 'text-gray-700'
  }
} as const;

/**
 * مكون فلتر الأولوية
 * @param props - خصائص المكون
 * @returns عنصر JSX لفلتر الأولوية
 */
const PriorityFilter: React.FC<PriorityFilterProps> = ({
  selectedPriority,
  onPriorityChange,
  priorityCounts,
  className = '',
  isLoading = false,
  error = null
}) => {
  // تحويل عدد الأولويات إلى مصفوفة للعرض
  const priorities = Object.entries(PRIORITY_CONFIG).map(([key, config]) => ({
    key,
    ...config,
    count: priorityCounts[key] || 0
  }));

  // حساب إجمالي القرارات
  const totalCount = priorities.reduce((sum, priority) => sum + priority.count, 0);

  return (
    // الحاوي الرئيسي لفلتر الأولوية
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال
      className={`space-y-4 ${className}`} // أصناف CSS مع المساحات
    >
      {/* رأس الفلتر */}
      <div className="flex items-center gap-2 mb-3">
        <Filter className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">
          فلترة حسب الأولوية
        </h4>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
          {totalCount} قرار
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

      {/* قائمة خيارات الأولوية */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {priorities.map((priority, index) => {
            const IconComponent = priority.icon;
            const isSelected = selectedPriority === priority.key;

            return (
              <motion.button
                key={priority.key}
                initial={{ opacity: 0, x: -20, scale: 0.9 }} // بداية الرسم المتحرك لكل خيار
                animate={{ opacity: 1, x: 0, scale: 1 }} // نهاية الرسم المتحرك لكل خيار
                exit={{ opacity: 0, x: 20, scale: 0.9 }} // رسم متحرك للخروج
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: 'easeOut'
                }} // إعدادات الانتقال
                whileHover={{
                  scale: 1.02,
                  x: 4
                }} // تأثيرات التمرير
                whileTap={{ scale: 0.98 }} // تأثير النقر
                onClick={() => onPriorityChange(priority.key)}
                disabled={isLoading}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                  isSelected
                    ? `${priority.bgColor} ${priority.borderColor} ${priority.color} shadow-md`
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {/* معلومات الأولوية */}
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-md ${priority.bgColor}`}>
                    <IconComponent className={`w-4 h-4 ${priority.color}`} />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-sm">
                      {priority.label}
                    </p>
                    <p className="text-xs text-gray-500">
                      {priority.count} قرار
                    </p>
                  </div>
                </div>

                {/* عدد القرارات ومؤشر الاختيار */}
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${priority.countColor}`}>
                    {priority.count}
                  </span>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-2 h-2 bg-blue-600 rounded-full"
                    />
                  )}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* إحصائيات الأولوية */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="bg-gray-50 rounded-lg p-3 border border-gray-200"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            التوزيع الحالي:
          </span>
          <div className="flex items-center gap-3">
            {priorities
              .filter(p => p.key !== 'all' && p.count > 0)
              .map(priority => (
                <div key={priority.key} className="flex items-center gap-1">
                  <priority.icon className={`w-3 h-3 ${priority.color}`} />
                  <span className={`font-medium ${priority.countColor}`}>
                    {priority.count}
                  </span>
                </div>
              ))}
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
            <span className="text-sm">جاري تحديث الفلاتر...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PriorityFilter;
