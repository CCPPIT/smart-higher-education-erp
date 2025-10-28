/**
 * مكون لوحة التقارير
 * يوفر تقارير شاملة وتحليلات متقدمة للقرارات
 * مع خيارات تصدير متنوعة وتخصيص
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { BarChart3, FileText, Download, ExternalLink, Calendar, TrendingUp } from 'lucide-react'; // أيقونات من Lucide
import { ReportingDashboardProps } from './types'; // أنواع البيانات

/**
 * مكون لوحة التقارير
 * @param props - خصائص المكون
 * @returns عنصر JSX للوحة التقارير
 */
const ReportingDashboard: React.FC<ReportingDashboardProps> = ({
  availableReports = [],
  onOpenReportingDashboard,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على أيقونة نوع التقرير
  const getReportIcon = (type: string) => {
    switch (type) {
      case 'summary': return '📊';
      case 'detailed': return '📋';
      case 'analytical': return '📈';
      default: return '📄';
    }
  };

  // دالة الحصول على لون نوع التقرير
  const getReportColor = (type: string) => {
    switch (type) {
      case 'summary': return 'text-blue-600 bg-blue-100';
      case 'detailed': return 'text-green-600 bg-green-100';
      case 'analytical': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // دالة الحصول على نص نوع التقرير
  const getReportTypeText = (type: string) => {
    switch (type) {
      case 'summary': return 'ملخص';
      case 'detailed': return 'مفصل';
      case 'analytical': return 'تحليلي';
      default: return 'عام';
    }
  };

  // دالة تنسيق تاريخ آخر إنشاء
  const formatLastGenerated = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return 'اليوم';
    if (diffInDays === 1) return 'أمس';
    if (diffInDays < 7) return `منذ ${diffInDays} أيام`;
    if (diffInDays < 30) return `منذ ${Math.floor(diffInDays / 7)} أسابيع`;

    return date.toLocaleDateString('ar-SA', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // دالة اختصار النص الطويل
  const truncateText = (text: string, maxLength: number = 30) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">لوحة التقارير</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenReportingDashboard}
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

      {/* قائمة التقارير */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {availableReports.length > 0 ? (
            <>
              {availableReports.slice(0, 3).map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onOpenReportingDashboard?.()}
                >
                  {/* رأس التقرير */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">
                        {getReportIcon(report.type)}
                      </span>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">
                          {truncateText(report.name)}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${getReportColor(report.type)}`}>
                            {getReportTypeText(report.type)}
                          </span>
                          <span className="text-xs text-gray-500">
                            آخر إنشاء: {formatLastGenerated(report.lastGenerated)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* زر التصدير */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </motion.button>
                  </div>

                  {/* معلومات إضافية */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-600">
                        تم التحديث {formatLastGenerated(report.lastGenerated)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        تقرير {getReportTypeText(report.type)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {availableReports.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenReportingDashboard}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع التقارير ({availableReports.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود تقارير */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <BarChart3 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد تقارير متاحة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenReportingDashboard}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FileText className="w-4 h-4" />
                إنشاء تقرير
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات سريعة */}
      <div className="pt-3 border-t border-gray-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {availableReports.length}
            </div>
            <div className="text-xs text-gray-600">تقرير متاح</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {availableReports.filter(r => r.type === 'analytical').length}
            </div>
            <div className="text-xs text-gray-600">تحليلي</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {availableReports.length > 0
                ? Math.round(availableReports.reduce((sum, r) => {
                    const daysSince = Math.floor((new Date().getTime() - new Date(r.lastGenerated).getTime()) / (1000 * 60 * 60 * 24));
                    return sum + daysSince;
                  }, 0) / availableReports.length)
                : 0}
            </div>
            <div className="text-xs text-gray-600">متوسط الأيام</div>
          </div>
        </div>
      </div>

      {/* أنواع التقارير الشائعة */}
      {availableReports.length > 0 && (
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-600 mb-2">أنواع التقارير الأكثر استخداماً:</p>
          <div className="flex flex-wrap gap-1">
            {Array.from(new Set(availableReports.map(r => r.type)))
              .slice(0, 3)
              .map((type, index) => (
                <span
                  key={type}
                  className={`px-2 py-1 text-xs rounded-full ${getReportColor(type)}`}
                >
                  {getReportTypeText(type)}
                </span>
              ))}
          </div>
        </div>
      )}

      {/* إنشاء تقرير سريع */}
      <div className="pt-2 border-t border-gray-100">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenReportingDashboard}
          className="w-full p-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border border-blue-200 rounded-lg transition-all"
        >
          <div className="flex items-center justify-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              إنشاء تقرير جديد
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

export default ReportingDashboard;
