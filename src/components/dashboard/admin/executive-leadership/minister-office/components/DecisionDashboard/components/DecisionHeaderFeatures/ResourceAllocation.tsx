/**
 * مكون تخصيص الموارد
 * يدير الميزانية والموارد المخصصة للقرارات
 * مع تتبع الكفاءة والاستخدام الأمثل
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { DollarSign, TrendingUp, AlertTriangle, ExternalLink, Target } from 'lucide-react'; // أيقونات من Lucide
import { ResourceAllocationProps } from './types'; // أنواع البيانات

/**
 * مكون تخصيص الموارد
 * @param props - خصائص المكون
 * @returns عنصر JSX لتخصيص الموارد
 */
const ResourceAllocation: React.FC<ResourceAllocationProps> = ({
  allocatedResources = 0,
  usedResources = 0,
  allocationEfficiency = 0,
  onOpenResourceAllocation,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب الموارد المتبقية
  const remainingResources = allocatedResources - usedResources;

  // حساب نسبة الاستخدام
  const usageRate = allocatedResources > 0 ? (usedResources / allocatedResources) * 100 : 0;

  // دالة الحصول على لون الكفاءة
  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 70) return 'text-blue-600';
    if (efficiency >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  // دالة الحصول على لون شريط الاستخدام
  const getUsageBarColor = (rate: number) => {
    if (rate <= 70) return 'bg-green-500';
    if (rate <= 90) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // دالة الحصول على نص الحالة
  const getStatusText = (rate: number, efficiency: number) => {
    if (rate > 100) return 'تجاوز الميزانية';
    if (efficiency >= 90) return 'كفاءة عالية';
    if (efficiency >= 70) return 'كفاءة جيدة';
    if (efficiency >= 50) return 'كفاءة متوسطة';
    return 'كفاءة منخفضة';
  };

  // دالة تنسيق العملة
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  // تنبيهات الحالة
  const getAlerts = (rate: number, efficiency: number, remaining: number) => {
    const alerts = [];

    if (rate > 100) {
      alerts.push({
        type: 'error',
        icon: '🚨',
        message: 'تم تجاوز الميزانية المخصصة'
      });
    } else if (rate > 90) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        message: 'الميزانية على وشك النفاد'
      });
    }

    if (efficiency < 50) {
      alerts.push({
        type: 'info',
        icon: '💡',
        message: 'الكفاءة في استخدام الموارد منخفضة'
      });
    }

    return alerts;
  };

  const alerts = getAlerts(usageRate, allocationEfficiency, remainingResources);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">تخصيص الموارد</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenResourceAllocation}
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

      {/* الميزانية والاستخدام */}
      {!isLoading && !error && (
        <div className="space-y-4">
          {/* الميزانية المخصصة */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-4 bg-gray-50 rounded-lg"
          >
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {formatCurrency(allocatedResources)}
            </div>
            <div className="text-sm text-gray-600">
              إجمالي الموارد المخصصة
            </div>
          </motion.div>

          {/* تفاصيل الاستخدام */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-3 bg-gray-50 rounded-lg"
          >
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">
                  {formatCurrency(usedResources)}
                </div>
                <div className="text-xs text-gray-600">مستخدم</div>
              </div>
              <div className="text-center">
                <div className={`text-lg font-semibold ${remainingResources >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  {formatCurrency(Math.abs(remainingResources))}
                </div>
                <div className="text-xs text-gray-600">
                  {remainingResources >= 0 ? 'متبقي' : 'تجاوز'}
                </div>
              </div>
            </div>

            {/* شريط الاستخدام */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(usageRate, 100)}%` }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className={`h-3 rounded-full ${getUsageBarColor(usageRate)}`}
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">
                {usageRate.toFixed(1)}% من الميزانية
              </span>
              <span className="text-xs text-gray-500">
                {getStatusText(usageRate, allocationEfficiency)}
              </span>
            </div>
          </motion.div>

          {/* كفاءة التخصيص */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                كفاءة التخصيص
              </span>
            </div>
            <div className="text-xl font-bold">
              <span className={getEfficiencyColor(allocationEfficiency)}>
                {allocationEfficiency}%
              </span>
            </div>
          </motion.div>

          {/* تنبيهات */}
          {alerts.map((alert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-3 rounded-lg border ${
                alert.type === 'error' ? 'bg-red-50 border-red-200' :
                alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{alert.icon}</span>
                <span className={`text-sm ${
                  alert.type === 'error' ? 'text-red-700' :
                  alert.type === 'warning' ? 'text-yellow-700' :
                  'text-blue-700'
                }`}>
                  {alert.message}
                </span>
              </div>
            </motion.div>
          ))}

          {/* حالة عدم وجود موارد */}
          {allocatedResources === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Target className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد موارد مخصصة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenResourceAllocation}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <DollarSign className="w-4 h-4" />
                تخصيص موارد
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات إضافية */}
      {allocatedResources > 0 && (
        <div className="pt-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {usageRate.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-600">معدل الاستخدام</div>
            </div>
            <div>
              <div className={`text-sm font-semibold ${getEfficiencyColor(allocationEfficiency)}`}>
                {allocationEfficiency}%
              </div>
              <div className="text-xs text-gray-600">كفاءة التخصيص</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceAllocation;
