/**
 * مكون نافذة تأكيد حذف القرار
 * يعرض رسالة تأكيد قبل حذف القرار نهائياً
 * يظهر تفاصيل القرار المراد حذفه للتأكد
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  FileText,
  X,
  Trash2
} from 'lucide-react';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// استيراد الأنواع
import { DecisionDeleteDialogProps } from '../types';

/**
 * مكون نافذة تأكيد حذف القرار
 * @param props - خاصية المكون
 * @returns عنصر JSX للنافذة
 */
const DecisionDeleteDialog: React.FC<DecisionDeleteDialogProps> = ({
  decision,
  isOpen,
  onClose,
  onConfirm,
  isLoading = false
}) => {
  // إذا لم يكن هناك قرار محدد
  if (!decision) {
    return null;
  }

  // دالة تأكيد الحذف
  const handleConfirm = () => {
    onConfirm(decision.id);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-lg">
            {/* أيقونة التحذير */}
            <div className="p-2 bg-red-100 rounded-full">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            {/* عنوان النافذة */}
            <span className="text-gray-900">تأكيد الحذف</span>
          </DialogTitle>
        </DialogHeader>

        {/* محتوى النافذة */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {/* رسالة التحذير */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <h4 className="font-medium text-red-900">
                  هل أنت متأكد من حذف هذا القرار؟
                </h4>
                <p className="text-sm text-red-700 leading-relaxed">
                  سيتم حذف القرار نهائياً ولا يمكن التراجع عن هذا الإجراء.
                  تأكد من أنك تريد حذف القرار رقم <strong>{decision.decisionNumber}</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* تفاصيل القرار المراد حذفه */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-600" />
              تفاصيل القرار
            </h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">العنوان:</span>
                <span className="font-medium text-gray-900 text-right max-w-[200px] truncate">
                  {decision.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">رقم القرار:</span>
                <span className="font-medium text-gray-900">
                  {decision.decisionNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">النوع:</span>
                <span className="font-medium text-gray-900">
                  {decision.decisionType === 'administrative' ? 'إداري' :
                   decision.decisionType === 'financial' ? 'مالي' :
                   decision.decisionType === 'academic' ? 'أكاديمي' : 'سياسة'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الحالة:</span>
                <span className="font-medium text-gray-900">
                  {decision.status === 'draft' ? 'مسودة' :
                   decision.status === 'review' ? 'قيد المراجعة' :
                   decision.status === 'approved' ? 'معتمد' :
                   decision.status === 'implemented' ? 'منفذ' : 'ملغي'}
                </span>
              </div>
              {decision.budget && decision.budget > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">الميزانية:</span>
                  <span className="font-medium text-gray-900">
                    {new Intl.NumberFormat('ar-SA', {
                      style: 'currency',
                      currency: 'SAR',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0
                    }).format(decision.budget)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex justify-end gap-3 pt-2">
            {/* زر الإلغاء */}
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="transition-all hover:bg-gray-50"
            >
              <X className="w-4 h-4 mr-2" />
              إلغاء
            </Button>

            {/* زر التأكيد والحذف */}
            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              className={`transition-all min-w-[120px] ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-red-600 hover:bg-red-700 hover:scale-105'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>جاري الحذف...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  <span>حذف القرار</span>
                </div>
              )}
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default DecisionDeleteDialog;
