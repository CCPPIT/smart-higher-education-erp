/**
 * مكون الإحصائيات السريعة
 * يعرض نظرة سريعة على أداء وإحصائيات القرارات
 * مع تصميم تفاعلي وحركات سلسة
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react'; // أيقونات من Lucide
import { QuickStatsProps } from './types'; // أنواع البيانات

/**
 * مكون الإحصائيات السريعة
 * @param props - خصائص المكون
 * @returns عنصر JSX للإحصائيات السريعة
 */
const QuickStats: React.FC<QuickStatsProps> = ({
  totalDecisions,
  approvedDecisions,
  pendingDecisions,
  averageApprovalTime,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب النسب المئوية
  const approvalRate = totalDecisions > 0 ? (approvedDecisions / totalDecisions) * 100 : 0;
  const pendingRate = totalDecisions > 0 ? (pendingDecisions / totalDecisions) * 100 : 0;

  // بيانات الإحصائيات للعرض
  const statsData = [
    {
      id: 'total',
      title: 'إجمالي القرارات',
      value: totalDecisions.toLocaleString('ar-SA'),
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: null
    },
    {
      id: 'approved',
      title: 'القرارات المعتمدة',
      value: approvedDecisions.toLocaleString('ar-SA'),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      trend: {
        value: `${approvalRate.toFixed(1)}%`,
        direction: approvalRate >= 50 ? 'up' : 'down'
      }
    },
    {
      id: 'pending',
      title: 'قيد المراجعة',
      value: pendingDecisions.toLocaleString('ar-SA'),
      icon: Activity,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      trend: {
        value: `${pendingRate.toFixed(1)}%`,
        direction: pendingRate <= 30 ? 'down' : 'up'
      }
    },
    {
      id: 'efficiency',
      title: 'متوسط الوقت',
      value: averageApprovalTime,
      icon: TrendingDown,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      trend: null
    }
  ];

  return (
    // الحاوي الرئيسي للإحصائيات
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      transition={{ duration: 0.5, ease: 'easeOut' }} // إعدادات الانتقال
      className={`space-y-4 ${className}`} // أصناف CSS مع المساحات
    >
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

      {/* شبكة الإحصائيات */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statsData.map((stat, index) => {
          const IconComponent = stat.icon;

          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }} // بداية الرسم المتحرك لكل عنصر
              animate={{ opacity: 1, scale: 1, y: 0 }} // نهاية الرسم المتحرك لكل عنصر
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: 'easeOut'
              }} // إعدادات الانتقال مع التأخير
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
              }} // تأثيرات التمرير
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all duration-200"
            >
              {/* رأس الإحصائية */}
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <IconComponent className={`w-5 h-5 ${stat.color}`} />
                </div>

                {/* عرض الاتجاه إذا كان متاحاً */}
                {stat.trend && (
                  <div className={`flex items-center gap-1 text-xs font-medium ${
                    stat.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend.direction === 'up' ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{stat.trend.value}</span>
                  </div>
                )}
              </div>

              {/* قيمة الإحصائية */}
              <div className="space-y-1">
                <p className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600 font-medium">
                  {stat.title}
                </p>
              </div>

              {/* مؤشر التحميل */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg"
                >
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* ملخص إضافي */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              الأداء العام
            </span>
          </div>
          <div className="text-left">
            <p className="text-lg font-bold text-blue-900">
              {approvalRate >= 70 ? 'ممتاز' : approvalRate >= 50 ? 'جيد' : 'يحتاج تحسين'}
            </p>
            <p className="text-xs text-blue-700">
              بناءً على معدل الاعتماد والكفاءة
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default QuickStats;
