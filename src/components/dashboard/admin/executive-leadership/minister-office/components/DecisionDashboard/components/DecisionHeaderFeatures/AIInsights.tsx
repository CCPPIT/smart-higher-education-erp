/**
 * مكون رؤى الذكاء الاصطناعي
 * يعرض الرؤى والتوصيات المولدة بواسطة الذكاء الاصطناعي
 * مع إمكانيات تطبيق الرؤى المقترحة
 */

import React from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Brain, Lightbulb, CheckCircle, AlertTriangle } from 'lucide-react'; // أيقونات من Lucide
import { AIInsightsProps } from './types'; // أنواع البيانات

/**
 * مكون رؤى الذكاء الاصطناعي
 */
const AIInsights: React.FC<AIInsightsProps> = ({
  insights,
  onApplyInsight,
  className = '',
  isLoading = false,
  error = null
}) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'recommendation': return Lightbulb;
      case 'warning': return AlertTriangle;
      case 'opportunity': return CheckCircle;
      default: return Brain;
    }
  };

  const getInsightColors = (type: string) => {
    switch (type) {
      case 'recommendation': return { text: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' };
      case 'warning': return { text: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-200' };
      case 'opportunity': return { text: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200' };
      default: return { text: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200' };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-3 ${className}`}
    >
      {/* رأس رؤى الذكاء الاصطناعي */}
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">رؤى الذكاء الاصطناعي</h4>
        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
          {insights.length} رؤية
        </span>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* قائمة الرؤى */}
      <div className="space-y-2">
        <AnimatePresence>
          {insights.length > 0 ? (
            insights.map((insight, index) => {
              const IconComponent = getInsightIcon(insight.type);
              const colors = getInsightColors(insight.type);

              return (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-3 rounded-lg border ${colors.bg} ${colors.border}`}
                >
                  <div className="flex items-start gap-3">
                    <IconComponent className={`w-4 h-4 mt-0.5 ${colors.text}`} />

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {insight.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {insight.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs bg-white bg-opacity-50 px-2 py-1 rounded">
                          دقة: {insight.confidence.toFixed(1)}%
                        </span>
                        <button
                          onClick={() => onApplyInsight(insight.id)}
                          className={`text-xs px-2 py-1 rounded font-medium ${colors.text} hover:opacity-75 transition-opacity`}
                        >
                          تطبيق الرؤية
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-6 text-gray-500">
              <Brain className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">لا توجد رؤى متاحة حالياً</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري توليد الرؤى...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AIInsights;
