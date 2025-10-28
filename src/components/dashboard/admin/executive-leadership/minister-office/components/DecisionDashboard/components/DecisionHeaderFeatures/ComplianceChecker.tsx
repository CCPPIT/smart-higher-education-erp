/**
 * مكون فحص الامتثال
 * يتحقق من الامتثال للمعايير واللوائح
 * مع تتبع المتطلبات والمستندات المطلوبة
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Shield, CheckCircle, AlertTriangle, XCircle, ExternalLink, FileCheck } from 'lucide-react'; // أيقونات من Lucide
import { ComplianceCheckerProps } from './types'; // أنواع البيانات

/**
 * مكون فحص الامتثال
 * @param props - خصائص المكون
 * @returns عنصر JSX لفحص الامتثال
 */
const ComplianceChecker: React.FC<ComplianceCheckerProps> = ({
  complianceStatus = 'unknown',
  totalRequirements = 0,
  metRequirements = 0,
  onOpenComplianceChecker,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب نسبة الامتثال
  const complianceRate = totalRequirements > 0 ? (metRequirements / totalRequirements) * 100 : 0;

  // دالة الحصول على أيقونة الحالة
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'non-compliant': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'partial': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default: return <Shield className="w-5 h-5 text-gray-600" />;
    }
  };

  // دالة الحصول على لون الحالة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600 bg-green-100';
      case 'non-compliant': return 'text-red-600 bg-red-100';
      case 'partial': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // دالة الحصول على نص الحالة
  const getStatusText = (status: string) => {
    switch (status) {
      case 'compliant': return 'ممتثل';
      case 'non-compliant': return 'غير ممتثل';
      case 'partial': return 'ممتثل جزئياً';
      default: return 'غير محدد';
    }
  };

  // دالة الحصول على لون شريط التقدم
  const getProgressBarColor = (rate: number) => {
    if (rate >= 90) return 'bg-green-500';
    if (rate >= 70) return 'bg-blue-500';
    if (rate >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // دالة الحصول على تنبيهات الحالة
  const getStatusAlerts = (status: string, rate: number) => {
    if (status === 'non-compliant') {
      return 'يتطلب إجراءات فورية للتصحيح';
    }
    if (status === 'partial' && rate < 70) {
      return 'معظم المتطلبات غير مستوفاة';
    }
    if (rate < 100 && status !== 'non-compliant') {
      return 'بعض المتطلبات تحتاج للمراجعة';
    }
    return null;
  };

  const statusAlert = getStatusAlerts(complianceStatus, complianceRate);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">فحص الامتثال</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenComplianceChecker}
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

      {/* حالة الامتثال */}
      {!isLoading && !error && (
        <div className="space-y-4">
          {/* الحالة الرئيسية */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-4 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              {getStatusIcon(complianceStatus)}
              <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(complianceStatus)}`}>
                {getStatusText(complianceStatus)}
              </span>
            </div>

            <div className="text-2xl font-bold mb-2">
              <span className={getStatusColor(complianceStatus).split(' ')[0]}>
                {complianceRate.toFixed(0)}%
              </span>
            </div>

            <div className="text-sm text-gray-600">
              معدل الامتثال
            </div>
          </motion.div>

          {/* تفاصيل المتطلبات */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                المتطلبات
              </span>
              <span className="text-sm text-gray-600">
                {metRequirements} من {totalRequirements}
              </span>
            </div>

            {/* شريط المتطلبات */}
            {totalRequirements > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${complianceRate}%` }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className={`h-2 rounded-full ${getProgressBarColor(complianceRate)}`}
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-xs text-gray-600">
                  مستوفى: {metRequirements}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-red-600" />
                <span className="text-xs text-gray-600">
                  متبقي: {totalRequirements - metRequirements}
                </span>
              </div>
            </div>
          </motion.div>

          {/* تنبيهات الحالة */}
          {statusAlert && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-3 rounded-lg border ${
                complianceStatus === 'non-compliant'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-4 h-4 ${
                  complianceStatus === 'non-compliant' ? 'text-red-600' : 'text-yellow-600'
                }`} />
                <span className={`text-sm ${
                  complianceStatus === 'non-compliant' ? 'text-red-700' : 'text-yellow-700'
                }`}>
                  {statusAlert}
                </span>
              </div>
            </motion.div>
          )}

          {/* حالة عدم وجود متطلبات */}
          {totalRequirements === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Shield className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد متطلبات امتثال</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenComplianceChecker}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FileCheck className="w-4 h-4" />
                إضافة متطلبات
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات إضافية */}
      {totalRequirements > 0 && (
        <div className="pt-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {complianceRate.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-600">معدل الامتثال</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {totalRequirements - metRequirements}
              </div>
              <div className="text-xs text-gray-600">متطلبات متبقية</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplianceChecker;
