/**
 * مكون متتبع الميزانية
 * يعرض حالة الميزانية المخصصة للقرارات
 * مع مؤشرات بصرية وتحليلات مالية تفاعلية
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Calculator
} from 'lucide-react'; // أيقونات من Lucide
import { BudgetTrackerProps } from './types'; // أنواع البيانات

/**
 * مكون متتبع الميزانية
 * @param props - خصائص المكون
 * @returns عنصر JSX لمتتبع الميزانية
 */
const BudgetTracker: React.FC<BudgetTrackerProps> = ({
  totalBudget,
  usedBudget,
  remainingBudget,
  utilizationRate,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب حالة الميزانية
  const getBudgetStatus = () => {
    if (utilizationRate >= 90) return { status: 'critical', color: 'text-red-600', bgColor: 'bg-red-100', borderColor: 'border-red-200' };
    if (utilizationRate >= 75) return { status: 'warning', color: 'text-yellow-600', bgColor: 'bg-yellow-100', borderColor: 'border-yellow-200' };
    if (utilizationRate >= 50) return { status: 'normal', color: 'text-blue-600', bgColor: 'bg-blue-100', borderColor: 'border-blue-200' };
    return { status: 'good', color: 'text-green-600', bgColor: 'bg-green-100', borderColor: 'border-green-200' };
  };

  const budgetStatus = getBudgetStatus();

  // تنسيق العملة بالعربية السعودية
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // بيانات الميزانية للعرض
  const budgetData = [
    {
      id: 'total',
      title: 'إجمالي الميزانية',
      value: formatCurrency(totalBudget),
      icon: Calculator,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'المبلغ المخصص بالكامل'
    },
    {
      id: 'used',
      title: 'المبلغ المستخدم',
      value: formatCurrency(usedBudget),
      icon: TrendingDown,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      description: 'المبلغ المصروف حتى الآن'
    },
    {
      id: 'remaining',
      title: 'المبلغ المتبقي',
      value: formatCurrency(remainingBudget),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'المبلغ المتاح للاستخدام'
    }
  ];

  return (
    // الحاوي الرئيسي لمتتبع الميزانية
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال
      className={`space-y-4 ${className}`} // أصناف CSS مع المساحات
    >
      {/* رأس متتبع الميزانية */}
      <div className="flex items-center gap-2 mb-3">
        <DollarSign className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">
          متتبع الميزانية
        </h4>
        <span className={`text-xs px-2 py-1 rounded-full ${budgetStatus.bgColor} ${budgetStatus.color} font-medium`}>
          {utilizationRate.toFixed(1)}% مستخدم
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

      {/* مؤشر الحالة العامة */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className={`p-3 rounded-lg border ${budgetStatus.bgColor} ${budgetStatus.borderColor}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {budgetStatus.status === 'critical' && <AlertCircle className={`w-4 h-4 ${budgetStatus.color}`} />}
            {budgetStatus.status === 'warning' && <AlertCircle className={`w-4 h-4 ${budgetStatus.color}`} />}
            {budgetStatus.status === 'normal' && <CheckCircle className={`w-4 h-4 ${budgetStatus.color}`} />}
            {budgetStatus.status === 'good' && <CheckCircle className={`w-4 h-4 ${budgetStatus.color}`} />}
            <span className={`text-sm font-medium ${budgetStatus.color}`}>
              {utilizationRate >= 90 ? 'تحذير: تجاوز الحد المسموح' :
               utilizationRate >= 75 ? 'تحذير: اقتراب الحد الأقصى' :
               utilizationRate >= 50 ? 'استخدام طبيعي' : 'استخدام منخفض'}
            </span>
          </div>
          <span className={`text-sm font-bold ${budgetStatus.color}`}>
            {formatCurrency(totalBudget)}
          </span>
        </div>
      </motion.div>

      {/* تفاصيل الميزانية */}
      <div className="grid grid-cols-1 gap-3">
        {budgetData.map((budget, index) => {
          const IconComponent = budget.icon;

          return (
            <motion.div
              key={budget.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }} // بداية الرسم المتحرك
              animate={{ opacity: 1, x: 0, scale: 1 }} // نهاية الرسم المتحرك
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: 'easeOut'
              }} // إعدادات الانتقال
              whileHover={{
                scale: 1.02,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }} // تأثيرات التمرير
              className="bg-white rounded-lg border border-gray-200 p-3 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${budget.bgColor}`}>
                    <IconComponent className={`w-4 h-4 ${budget.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {budget.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {budget.description}
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p className={`text-lg font-bold ${budget.color}`}>
                    {budget.value}
                  </p>
                  {budget.id === 'used' && (
                    <p className="text-xs text-gray-500">
                      {utilizationRate.toFixed(1)}% من الإجمالي
                    </p>
                  )}
                  {budget.id === 'remaining' && (
                    <p className="text-xs text-gray-500">
                      {remainingBudget > 0 ? 'متاح للاستخدام' : 'تم استنفاد الميزانية'}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* شريط التقدم البصري */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="space-y-2"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">نسبة الاستخدام</span>
          <span className={`font-medium ${budgetStatus.color}`}>
            {utilizationRate.toFixed(1)}%
          </span>
        </div>

        {/* شريط التقدم */}
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(utilizationRate, 100)}%` }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className={`h-full rounded-full transition-colors ${
              budgetStatus.status === 'critical' ? 'bg-red-500' :
              budgetStatus.status === 'warning' ? 'bg-yellow-500' :
              budgetStatus.status === 'normal' ? 'bg-blue-500' : 'bg-green-500'
            }`}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>0 ريال</span>
          <span>{formatCurrency(totalBudget)}</span>
        </div>
      </motion.div>

      {/* توصيات إضافية */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="bg-gray-50 rounded-lg p-3 border border-gray-200"
      >
        <div className="text-xs text-gray-600">
          <p className="font-medium mb-1">💡 توصيات:</p>
          <ul className="space-y-1">
            {utilizationRate >= 90 && (
              <li>• يُنصح بمراجعة الميزانية وإعادة التخصيص</li>
            )}
            {utilizationRate >= 75 && utilizationRate < 90 && (
              <li>• مراقبة الإنفاق عن كثب خلال الفترة القادمة</li>
            )}
            {utilizationRate < 50 && (
              <li>• يمكن النظر في استثمار المبلغ المتبقي</li>
            )}
          </ul>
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
            <span className="text-sm">جاري تحديث بيانات الميزانية...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BudgetTracker;
