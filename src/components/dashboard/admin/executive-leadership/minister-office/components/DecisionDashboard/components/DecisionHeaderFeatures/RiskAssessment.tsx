/**
 * مكون تقييم المخاطر
 * يعرض تحليل وتقييم المخاطر المرتبطة بالقرارات
 * مع توصيات لإدارة المخاطر
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Shield, AlertTriangle } from 'lucide-react'; // أيقونات من Lucide
import { RiskAssessmentProps } from './types'; // أنواع البيانات

/**
 * مكون تقييم المخاطر
 */
const RiskAssessment: React.FC<RiskAssessmentProps> = ({
  overallRisk,
  identifiedRisks,
  managedRisks,
  onOpenRiskAssessment,
  className = '',
  isLoading = false,
  error = null
}) => {
  const riskColors = {
    low: { text: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200' },
    medium: { text: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-200' },
    high: { text: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-200' },
    critical: { text: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' }
  };

  const riskColor = riskColors[overallRisk];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-4 ${className}`}
    >
      {/* رأس تقييم المخاطر */}
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">تقييم المخاطر</h4>
        <span className={`text-xs px-2 py-1 rounded-full ${riskColor.bg} ${riskColor.text} font-medium`}>
          {overallRisk === 'low' ? 'منخفض' : overallRisk === 'medium' ? 'متوسط' : overallRisk === 'high' ? 'عالي' : 'حرج'}
        </span>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* مستوى المخاطر العام */}
      <div className={`p-3 rounded-lg border ${riskColor.bg} ${riskColor.border}`}>
        <div className="flex items-center gap-2">
          <AlertTriangle className={`w-4 h-4 ${riskColor.text}`} />
          <span className={`text-sm font-medium ${riskColor.text}`}>
            مستوى المخاطر: {overallRisk === 'low' ? 'منخفض' : overallRisk === 'medium' ? 'متوسط' : overallRisk === 'high' ? 'عالي' : 'حرج'}
          </span>
        </div>
      </div>

      {/* إحصائيات المخاطر */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">المخاطر المحددة</p>
          <p className="text-lg font-bold text-gray-900">{identifiedRisks}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">المخاطر المدبرة</p>
          <p className="text-lg font-bold text-green-600">{managedRisks}</p>
        </div>
      </div>

      {/* زر فتح تقييم المخاطر */}
      <button
        onClick={onOpenRiskAssessment}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded-lg transition-colors font-medium"
      >
        فتح تقييم المخاطر
      </button>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث التقييم...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default RiskAssessment;
