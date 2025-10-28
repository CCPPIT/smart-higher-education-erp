/**
 * مكون نافذة عرض القرار
 * يعرض تفاصيل القرار في نافذة منبثقة تفاعلية
 * يدعم الاعتماد والتعديل والعمليات السريعة
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  DollarSign,
  Calendar,
  Award,
  Clock,
  FileText,
  X
} from 'lucide-react';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

// استيراد الأنواع
import { DecisionViewDialogProps } from '../types';
import { getStatusBadge, getPriorityBadge, getTypeIcon, getTypeColor, formatCurrency, formatDate } from '../utils';
import { STATUS_CONFIG, PRIORITY_CONFIG, DECISION_TYPE_CONFIG } from '../constants';

/**
 * مكون نافذة عرض القرار - التفاصيل الكاملة
 * @param props - خاصية المكون
 * @returns عنصر JSX للنافذة
 */
const DecisionViewDialog: React.FC<DecisionViewDialogProps> = ({
  decision,
  isOpen,
  onClose,
  onApprove,
  onEdit
}) => {
  // إذا لم يكن هناك قرار محدد
  if (!decision) {
    return null;
  }

  return (
    // النافذة المنبثقة
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader className="pb-4">
          <DialogTitle className="flex items-center gap-3 text-xl">
            {/* أيقونة نوع القرار */}
            <div className={`p-2 rounded-lg ${getTypeColor(decision.decisionType)}`}>
              {getTypeIcon(decision.decisionType)}
            </div>
            {/* عنوان القرار */}
            <span className="text-gray-900">{decision.title}</span>
          </DialogTitle>

          {/* معلومات أساسية */}
          <div className="flex items-center gap-4 text-sm text-gray-600 pt-2">
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              رقم القرار: {decision.decisionNumber}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              الحالة: {getStatusBadge(decision.status)}
            </span>
            <span className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              الأولوية: {getPriorityBadge(decision.priority)}
            </span>
          </div>
        </DialogHeader>

        {/* محتوى النافذة */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* وصف القرار */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-600" />
              وصف القرار
            </h4>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {decision.description}
            </p>
          </div>

          {/* معلومات الميزانية (إذا كانت متوفرة) */}
          {decision.budget && decision.budget > 0 && (
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                الميزانية المخصصة
              </h4>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(decision.budget)}
              </p>
              <p className="text-sm text-green-700 mt-1">
                ريال سعودي
              </p>
            </div>
          )}

          {/* معلومات التواريخ والاعتماد */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* تاريخ التنفيذ */}
            {decision.implementationDate && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  تاريخ التنفيذ المخطط
                </h4>
                <p className="text-blue-700 font-medium">
                  {formatDate(decision.implementationDate)}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  {new Date(decision.implementationDate) > new Date()
                    ? 'قادم'
                    : 'منصرم'}
                </p>
              </div>
            )}

            {/* معلومات الاعتماد */}
            {decision.approvedBy && (
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-600" />
                  الاعتماد والموافقة
                </h4>
                <p className="text-purple-700 font-medium">
                  {decision.approvedBy}
                </p>
                {decision.approvedAt && (
                  <p className="text-xs text-purple-600 mt-1">
                    في {formatDate(decision.approvedAt)}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* معلومات النظام */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">معلومات النظام</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">تاريخ الإنشاء:</span>
                <span className="font-medium text-gray-900 mr-2">
                  {formatDate(decision.createdAt)}
                </span>
              </div>
              <div>
                <span className="text-gray-600">آخر تحديث:</span>
                <span className="font-medium text-gray-900 mr-2">
                  {formatDate(decision.updatedAt)}
                </span>
              </div>
              <div>
                <span className="text-gray-600">نوع القرار:</span>
                <span className="font-medium text-gray-900 mr-2">
                  {DECISION_TYPE_CONFIG[decision.decisionType].label}
                </span>
              </div>
              <div>
                <span className="text-gray-600">الأولوية:</span>
                <span className="font-medium text-gray-900 mr-2">
                  {PRIORITY_CONFIG[decision.priority].label}
                </span>
              </div>
            </div>
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            {/* زر الإغلاق */}
            <Button
              variant="outline"
              onClick={onClose}
              className="hover:bg-gray-50 transition-all"
            >
              <X className="w-4 h-4 mr-2" />
              إغلاق
            </Button>

            {/* زر التعديل */}
            <Button
              variant="outline"
              onClick={() => {
                onEdit(decision);
                onClose();
              }}
              className="hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700 transition-all"
            >
              <FileText className="w-4 h-4 mr-2" />
              تعديل
            </Button>

            {/* زر الاعتماد (للمسودات فقط) */}
            {decision.status === 'draft' && (
              <Button
                onClick={() => {
                  onApprove(decision.id);
                  onClose();
                }}
                className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                اعتماد القرار
              </Button>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default DecisionViewDialog;
