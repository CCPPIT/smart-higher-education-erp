/**
 * مكون إدارة أصحاب المصلحة
 * يدير التواصل والتفاعل مع أصحاب المصلحة الرئيسيين
 * مع تتبع مستويات التأثير والمشاركة
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Users, MessageSquare, TrendingUp, ExternalLink, UserCheck } from 'lucide-react'; // أيقونات من Lucide
import { StakeholderManagerProps } from './types'; // أنواع البيانات

/**
 * مكون إدارة أصحاب المصلحة
 * @param props - خصائص المكون
 * @returns عنصر JSX لإدارة أصحاب المصلحة
 */
const StakeholderManager: React.FC<StakeholderManagerProps> = ({
  keyStakeholders = [],
  onOpenStakeholderManager,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على لون مستوى التأثير
  const getInfluenceColor = (influence: number) => {
    if (influence >= 80) return 'text-red-600 bg-red-100';
    if (influence >= 60) return 'text-orange-600 bg-orange-100';
    if (influence >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  // دالة الحصول على لون مستوى المشاركة
  const getEngagementColor = (engagement: number) => {
    if (engagement >= 80) return 'text-green-600 bg-green-100';
    if (engagement >= 60) return 'text-blue-600 bg-blue-100';
    if (engagement >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  // دالة الحصول على نص مستوى التأثير
  const getInfluenceText = (influence: number) => {
    if (influence >= 80) return 'تأثير عالي جداً';
    if (influence >= 60) return 'تأثير عالي';
    if (influence >= 40) return 'تأثير متوسط';
    return 'تأثير منخفض';
  };

  // دالة الحصول على نص مستوى المشاركة
  const getEngagementText = (engagement: number) => {
    if (engagement >= 80) return 'مشاركة عالية';
    if (engagement >= 60) return 'مشاركة جيدة';
    if (engagement >= 40) return 'مشاركة متوسطة';
    return 'مشاركة منخفضة';
  };

  // دالة الحصول على المستوى العام للعلاقة
  const getOverallLevel = (influence: number, engagement: number) => {
    const avg = (influence + engagement) / 2;
    if (avg >= 80) return { text: 'ممتاز', color: 'text-green-600' };
    if (avg >= 60) return { text: 'جيد', color: 'text-blue-600' };
    if (avg >= 40) return { text: 'متوسط', color: 'text-yellow-600' };
    return { text: 'ضعيف', color: 'text-red-600' };
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">أصحاب المصلحة</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenStakeholderManager}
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

      {/* قائمة أصحاب المصلحة */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {keyStakeholders.length > 0 ? (
            <>
              {keyStakeholders.slice(0, 3).map((stakeholder, index) => {
                const overallLevel = getOverallLevel(stakeholder.influence, stakeholder.engagement);

                return (
                  <motion.div
                    key={stakeholder.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => onOpenStakeholderManager?.()}
                  >
                    {/* رأس صاحب المصلحة */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                          {stakeholder.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 text-sm">
                            {stakeholder.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {stakeholder.role}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${overallLevel.color}`}>
                        {overallLevel.text}
                      </span>
                    </div>

                    {/* مستويات التأثير والمشاركة */}
                    <div className="grid grid-cols-2 gap-3 mb-2">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">التأثير</span>
                          <span className="text-xs font-medium">
                            {stakeholder.influence}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stakeholder.influence}%` }}
                            transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
                            className="h-1.5 rounded-full bg-gradient-to-r from-red-400 to-red-600"
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {getInfluenceText(stakeholder.influence)}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">المشاركة</span>
                          <span className="text-xs font-medium">
                            {stakeholder.engagement}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stakeholder.engagement}%` }}
                            transition={{ delay: index * 0.1 + 0.3, duration: 0.3 }}
                            className="h-1.5 rounded-full bg-gradient-to-r from-green-400 to-green-600"
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {getEngagementText(stakeholder.engagement)}
                        </div>
                      </div>
                    </div>

                    {/* مؤشرات إضافية */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          تواصل منتظم
                        </span>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs ${getInfluenceColor(stakeholder.influence)}`}>
                        {getInfluenceText(stakeholder.influence)}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* زر عرض المزيد */}
              {keyStakeholders.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenStakeholderManager}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع أصحاب المصلحة ({keyStakeholders.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود أصحاب مصلحة */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا يوجد أصحاب مصلحة محددين</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenStakeholderManager}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                إضافة صاحب مصلحة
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
              {keyStakeholders.length}
            </div>
            <div className="text-xs text-gray-600">صاحب مصلحة</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {keyStakeholders.filter(s => s.influence >= 70).length}
            </div>
            <div className="text-xs text-gray-600">تأثير عالي</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {keyStakeholders.length > 0
                ? Math.round(keyStakeholders.reduce((sum, s) => sum + s.engagement, 0) / keyStakeholders.length)
                : 0}%
            </div>
            <div className="text-xs text-gray-600">متوسط المشاركة</div>
          </div>
        </div>
      </div>

      {/* تنبيهات سريعة */}
      {keyStakeholders.some(s => s.engagement < 40) && (
        <div className="pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2 text-xs text-yellow-700 bg-yellow-50 p-2 rounded">
            <TrendingUp className="w-3 h-3" />
            <span>بعض أصحاب المصلحة بحاجة لمزيد من المشاركة</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StakeholderManager;
