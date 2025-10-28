/**
 * مكون مقاييس الأداء
 * يعرض مقاييس الأداء الرئيسية للقرارات
 * مع تحليلات ورؤى حول الكفاءة والإنتاجية
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { TrendingUp, Target, Zap } from 'lucide-react'; // أيقونات من Lucide
import { PerformanceMetricsProps } from './types'; // أنواع البيانات

/**
 * مكون مقاييس الأداء
 */
const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({
  efficiencyRate,
  averageResponseTime,
  successRate,
  onViewDetails,
  className = '',
  isLoading = false,
  error = null
}) => {
  const metrics = [
    {
      id: 'efficiency',
      title: 'معدل الكفاءة',
      value: `${efficiencyRate.toFixed(1)}%`,
      icon: Target,
      color: efficiencyRate >= 80 ? 'text-green-600' : efficiencyRate >= 60 ? 'text-yellow-600' : 'text-red-600',
      bgColor: efficiencyRate >= 80 ? 'bg-green-100' : efficiencyRate >= 60 ? 'bg-yellow-100' : 'bg-red-100'
    },
    {
      id: 'response',
      title: 'متوسط الاستجابة',
      value: averageResponseTime,
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      id: 'success',
      title: 'معدل النجاح',
      value: `${successRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: successRate >= 80 ? 'text-green-600' : successRate >= 60 ? 'text-yellow-600' : 'text-red-600',
      bgColor: successRate >= 80 ? 'bg-green-100' : successRate >= 60 ? 'bg-yellow-100' : 'bg-red-100'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-4 ${className}`}
    >
      {/* رأس مقاييس الأداء */}
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">مقاييس الأداء</h4>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* شبكة المقاييس */}
      <div className="grid grid-cols-1 gap-3">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon;

          return (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                    <IconComponent className={`w-4 h-4 ${metric.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {metric.title}
                    </p>
                    <p className={`text-lg font-bold ${metric.color}`}>
                      {metric.value}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onViewDetails}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  التفاصيل
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث المقاييس...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PerformanceMetrics;
