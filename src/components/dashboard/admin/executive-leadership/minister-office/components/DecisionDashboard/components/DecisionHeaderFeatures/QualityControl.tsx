/**
 * مكون مراقبة الجودة
 * يضمن جودة القرارات والمعايير المطلوبة
 * مع تتبع المراجعات والتقييمات
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Award, CheckCircle, AlertTriangle, ExternalLink, Star } from 'lucide-react'; // أيقونات من Lucide
import { QualityControlProps } from './types'; // أنواع البيانات

/**
 * مكون مراقبة الجودة
 * @param props - خصائص المكون
 * @returns عنصر JSX لمراقبة الجودة
 */
const QualityControl: React.FC<QualityControlProps> = ({
  decisionQuality = 0,
  requiredReviews = 0,
  completedReviews = 0,
  onOpenQualityControl,
  className = '',
  isLoading = false,
  error = null
}) => {
  // حساب نسبة المراجعات المكتملة
  const reviewCompletionRate = requiredReviews > 0 ? (completedReviews / requiredReviews) * 100 : 0;

  // دالة الحصول على لون الجودة
  const getQualityColor = (quality: number) => {
    if (quality >= 90) return 'text-green-600';
    if (quality >= 70) return 'text-blue-600';
    if (quality >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  // دالة الحصول على لون شريط الجودة
  const getQualityBarColor = (quality: number) => {
    if (quality >= 90) return 'bg-green-500';
    if (quality >= 70) return 'bg-blue-500';
    if (quality >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // دالة الحصول على نجوم الجودة
  const getQualityStars = (quality: number) => {
    const stars = Math.round(quality / 20); // 5 نجوم كحد أقصى
    return Math.max(0, Math.min(5, stars));
  };

  // دالة الحصول على نص الجودة
  const getQualityText = (quality: number) => {
    if (quality >= 90) return 'ممتازة';
    if (quality >= 70) return 'جيدة';
    if (quality >= 50) return 'مقبولة';
    return 'ضعيفة';
  };

  // دالة الحصول على حالة المراجعات
  const getReviewStatus = () => {
    if (completedReviews >= requiredReviews) return { text: 'مكتملة', color: 'text-green-600' };
    if (completedReviews > 0) return { text: 'قيد المراجعة', color: 'text-yellow-600' };
    return { text: 'في انتظار المراجعة', color: 'text-red-600' };
  };

  const reviewStatus = getReviewStatus();

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">مراقبة الجودة</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenQualityControl}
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

      {/* مؤشرات الجودة */}
      {!isLoading && !error && (
        <div className="space-y-4">
          {/* جودة القرارات */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-4 bg-gray-50 rounded-lg"
          >
            <div className="text-2xl font-bold mb-2">
              <span className={getQualityColor(decisionQuality)}>
                {decisionQuality}%
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-3">
              جودة القرارات • {getQualityText(decisionQuality)}
            </div>

            {/* نجوم الجودة */}
            <div className="flex items-center justify-center gap-1 mb-3">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className={`w-4 h-4 ${
                    index < getQualityStars(decisionQuality)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* شريط الجودة */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${decisionQuality}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-2 rounded-full ${getQualityBarColor(decisionQuality)}`}
              />
            </div>
          </motion.div>

          {/* حالة المراجعات */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                المراجعات
              </span>
              <span className={`text-sm ${reviewStatus.color}`}>
                {reviewStatus.text}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">
                {completedReviews} من {requiredReviews} مراجعة مكتملة
              </span>
            </div>

            {/* شريط المراجعات */}
            {requiredReviews > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${reviewCompletionRate}%` }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="h-1.5 rounded-full bg-green-500"
                />
              </div>
            )}
          </motion.div>

          {/* تنبيهات الجودة */}
          {decisionQuality < 70 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm text-yellow-700">
                  جودة القرارات تحت المستوى المطلوب
                </span>
              </div>
            </motion.div>
          )}

          {completedReviews < requiredReviews && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-blue-50 border border-blue-200 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-700">
                  في انتظار إكمال المراجعات المطلوبة
                </span>
              </div>
            </motion.div>
          )}

          {/* حالة عدم وجود مراجعات */}
          {requiredReviews === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Award className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد مراجعات مطلوبة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenQualityControl}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                إضافة مراجعة
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات إضافية */}
      {requiredReviews > 0 && (
        <div className="pt-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {reviewCompletionRate.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-600">مراجعات مكتملة</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {requiredReviews - completedReviews}
              </div>
              <div className="text-xs text-gray-600">مراجعات متبقية</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityControl;
