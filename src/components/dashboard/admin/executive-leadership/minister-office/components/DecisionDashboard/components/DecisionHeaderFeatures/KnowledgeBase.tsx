/**
 * مكون قاعدة المعرفة
 * يعرض المقالات والموارد ذات الصلة بالقرارات
 * مع تصنيف وتقييم الأهمية
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { BookOpen, Star, ExternalLink, Tag, TrendingUp } from 'lucide-react'; // أيقونات من Lucide
import { KnowledgeBaseProps } from './types'; // أنواع البيانات

/**
 * مكون قاعدة المعرفة
 * @param props - خصائص المكون
 * @returns عنصر JSX لقاعدة المعرفة
 */
const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({
  relatedArticles = [],
  onOpenKnowledgeBase,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على لون الفئة
  const getCategoryColor = (category: string) => {
    const colors = {
      'قانونية': 'text-blue-600 bg-blue-100',
      'مالية': 'text-green-600 bg-green-100',
      'إدارية': 'text-purple-600 bg-purple-100',
      'تقنية': 'text-orange-600 bg-orange-100',
      'استراتيجية': 'text-red-600 bg-red-100',
      'عام': 'text-gray-600 bg-gray-100'
    };
    return colors[category as keyof typeof colors] || colors['عام'];
  };

  // دالة الحصول على نجوم الأهمية
  const getRelevanceStars = (relevance: number) => {
    const stars = Math.round(relevance * 5); // تحويل النسبة إلى نجوم (5 كحد أقصى)
    return Math.max(0, Math.min(5, stars));
  };

  // دالة الحصول على لون الأهمية
  const getRelevanceColor = (relevance: number) => {
    if (relevance >= 0.8) return 'text-green-600';
    if (relevance >= 0.6) return 'text-blue-600';
    if (relevance >= 0.4) return 'text-yellow-600';
    return 'text-red-600';
  };

  // دالة اختصار النص الطويل
  const truncateText = (text: string, maxLength: number = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">قاعدة المعرفة</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenKnowledgeBase}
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

      {/* قائمة المقالات */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {relatedArticles.length > 0 ? (
            <>
              {relatedArticles.slice(0, 3).map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onOpenKnowledgeBase?.()}
                >
                  {/* رأس المقالة */}
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">
                      {truncateText(article.title)}
                    </h4>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className={`w-3 h-3 ${
                            starIndex < getRelevanceStars(article.relevance)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* فئة المقالة */}
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="w-3 h-3 text-gray-400" />
                    <span className={`px-2 py-0.5 text-xs rounded-full ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <TrendingUp className={`w-3 h-3 ${getRelevanceColor(article.relevance)}`} />
                      <span className={`text-xs ${getRelevanceColor(article.relevance)}`}>
                        {Math.round(article.relevance * 100)}% صلة
                      </span>
                    </div>
                  </div>

                  {/* وصف المقالة */}
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {truncateText(article.title, 80)}
                  </p>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {relatedArticles.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenKnowledgeBase}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع المقالات ({relatedArticles.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود مقالات */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد مقالات ذات صلة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenKnowledgeBase}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                تصفح قاعدة المعرفة
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات سريعة */}
      <div className="pt-3 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {relatedArticles.length}
            </div>
            <div className="text-xs text-gray-600">مقالة متاحة</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {relatedArticles.filter(a => a.relevance >= 0.7).length}
            </div>
            <div className="text-xs text-gray-600">ذات صلة عالية</div>
          </div>
        </div>
      </div>

      {/* فئات شائعة */}
      {relatedArticles.length > 0 && (
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-600 mb-2">الفئات الأكثر صلة:</p>
          <div className="flex flex-wrap gap-1">
            {Array.from(new Set(relatedArticles.map(a => a.category)))
              .slice(0, 3)
              .map((category, index) => (
                <span
                  key={category}
                  className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(category)}`}
                >
                  {category}
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeBase;
