/**
 * مكون قائمة القرارات
 * يعرض القرارات في شكل قائمة أو جدول تفاعلي
 * يدعم الفرز والتصفية والإجراءات السريعة
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// استيراد الأنواع
import { DecisionListProps } from '../types';
import { getStatusBadge, getPriorityBadge, getTypeIcon, getTypeColor, formatCurrency, formatDate } from '../utils';

// استيراد المكونات الفرعية
import DecisionCard from './DecisionCard';

/**
 * مكون قائمة القرارات - العرض الرئيسي
 * @param props - خاصية المكون
 * @returns عنصر JSX للقائمة
 */
const DecisionList: React.FC<DecisionListProps> = ({
  decisions,
  onView,
  onEdit,
  onApprove,
  onDelete,
  onStatusUpdate,
  isLoading = false,
  emptyMessage = 'لا توجد قرارات متاحة'
}) => {
  // رسالة عدم وجود قرارات
  if (decisions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {emptyMessage}
        </h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          لا توجد قرارات تطابق معايير البحث الحالية. جرب تغيير الفلاتر أو إضافة قرار جديد.
        </p>
      </motion.div>
    );
  }

  return (
    // حاوي القائمة
    <div className="space-y-4">
      {/* عدد النتائج */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          عرض <span className="font-semibold text-gray-900">{decisions.length}</span> قرار
        </span>
      </div>

      {/* قائمة القرارات */}
      <AnimatePresence mode="popLayout">
        <div className="grid gap-4">
          {decisions.map((decision, index) => (
            <motion.div
              key={decision.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              layout
            >
              <DecisionCard
                decision={decision}
                onView={onView}
                onEdit={onEdit}
                onApprove={onApprove}
                onDelete={onDelete}
                className="transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      {/* مؤشر التحميل (إذا كان مطلوباً) */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center py-8"
        >
          <div className="flex items-center gap-3 text-gray-600">
            <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span>جاري تحميل القرارات...</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DecisionList;
