/**
 * مكون نموذج القرار
 * يوفر واجهة لإنشاء وتعديل القرارات
 * يتضمن التحقق من صحة البيانات والتعامل مع الأخطاء
 */

import React from 'react';
import { motion } from 'framer-motion';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// استيراد الأنواع
import { DecisionFormProps, DecisionType, DecisionPriority } from '../types';
import { DECISION_TYPE_CONFIG, PRIORITY_CONFIG, VALIDATION_CONFIG } from '../constants';
import { isValidDecisionNumber } from '../utils';

/**
 * مكون نموذج القرار - إنشاء وتعديل
 * @param props - خاصية المكون
 * @returns عنصر JSX للنموذج
 */
const DecisionForm: React.FC<DecisionFormProps & { isOpen: boolean; onClose: () => void }> = ({
  formState,
  onChange,
  onSubmit,
  isLoading = false,
  errors = {},
  isEdit = false,
  isOpen,
  onClose
}) => {
  // التحقق من صحة الحقول
  const isFormValid = () => {
    const titleValid = formState.title.trim().length >= VALIDATION_CONFIG.title.minLength;
    const descriptionValid = formState.description.trim().length >= VALIDATION_CONFIG.description.minLength;
    const numberValid = isValidDecisionNumber(formState.decisionNumber);

    return titleValid && descriptionValid && numberValid;
  };

  // قوائم الخيارات للقوائم المنسدلة
  const decisionTypes = Object.entries(DECISION_TYPE_CONFIG).map(([value, config]) => ({
    value,
    label: config.label
  }));

  const priorities = Object.entries(PRIORITY_CONFIG).map(([value, config]) => ({
    value,
    label: config.label
  }));

  return (
    // النافذة المنبثقة
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {isEdit ? 'تعديل القرار' : 'إنشاء قرار جديد'}
          </DialogTitle>
        </DialogHeader>

        {/* محتوى النموذج */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* الصف الأول: العنوان ورقم القرار */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* حقل العنوان */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                عنوان القرار *
              </label>
              <Input
                value={formState.title}
                onChange={(e) => onChange('title', e.target.value)}
                placeholder="أدخل عنوان القرار"
                className={`transition-all ${
                  errors.title ? 'border-red-500 focus:border-red-500' : ''
                }`}
              />
              {errors.title && (
                <p className="text-sm text-red-600">{errors.title}</p>
              )}
              <p className="text-xs text-gray-500">
                يجب أن يكون العنوان {VALIDATION_CONFIG.title.minLength} أحرف على الأقل
              </p>
            </div>

            {/* حقل رقم القرار */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                رقم القرار *
              </label>
              <Input
                value={formState.decisionNumber}
                onChange={(e) => onChange('decisionNumber', e.target.value)}
                placeholder="مثال: ADM-001/2024"
                className={`transition-all ${
                  errors.decisionNumber ? 'border-red-500 focus:border-red-500' : ''
                }`}
              />
              {errors.decisionNumber && (
                <p className="text-sm text-red-600">{errors.decisionNumber}</p>
              )}
              <p className="text-xs text-gray-500">
                التنسيق المطلوب: كود/سنة (مثال: 123/2024)
              </p>
            </div>
          </div>

          {/* حقل الوصف */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              وصف القرار *
            </label>
            <Textarea
              value={formState.description}
              onChange={(e) => onChange('description', e.target.value)}
              placeholder="أدخل وصف مفصل للقرار"
              rows={4}
              className={`transition-all resize-none ${
                errors.description ? 'border-red-500 focus:border-red-500' : ''
              }`}
            />
            {errors.description && (
              <p className="text-sm text-red-600">{errors.description}</p>
            )}
            <p className="text-xs text-gray-500">
              يجب أن يكون الوصف {VALIDATION_CONFIG.description.minLength} أحرف على الأقل
            </p>
          </div>

          {/* الصف الثاني: النوع والأولوية والميزانية */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* نوع القرار */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                نوع القرار
              </label>
              <Select
                value={formState.decisionType}
                onValueChange={(value: DecisionType) => onChange('decisionType', value)}
              >
                <SelectTrigger className="transition-all">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {decisionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* الأولوية */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                الأولوية
              </label>
              <Select
                value={formState.priority}
                onValueChange={(value: DecisionPriority) => onChange('priority', value)}
              >
                <SelectTrigger className="transition-all">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* الميزانية */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                الميزانية (ريال سعودي)
              </label>
              <Input
                type="number"
                value={formState.budget}
                onChange={(e) => onChange('budget', Number(e.target.value))}
                placeholder="0"
                min="0"
                className={`transition-all ${
                  errors.budget ? 'border-red-500 focus:border-red-500' : ''
                }`}
              />
              {errors.budget && (
                <p className="text-sm text-red-600">{errors.budget}</p>
              )}
              <p className="text-xs text-gray-500">
                اختياري - اتركه فارغاً إذا لم تكن هناك ميزانية محددة
              </p>
            </div>
          </div>

          {/* تاريخ التنفيذ */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              تاريخ التنفيذ
            </label>
            <Input
              type="date"
              value={formState.implementationDate}
              onChange={(e) => onChange('implementationDate', e.target.value)}
              className="transition-all"
            />
            <p className="text-xs text-gray-500">
              اختياري - تاريخ متوقع لتنفيذ القرار
            </p>
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            {/* زر الإلغاء */}
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="transition-all hover:bg-gray-50"
            >
              إلغاء
            </Button>

            {/* زر الإرسال */}
            <Button
              onClick={onSubmit}
              disabled={!isFormValid() || isLoading}
              className={`transition-all min-w-[120px] ${
                isFormValid()
                  ? 'bg-green-600 hover:bg-green-700 hover:scale-105'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isEdit ? 'جاري التحديث...' : 'جاري الإنشاء...'}</span>
                </div>
              ) : (
                <span>{isEdit ? 'تحديث القرار' : 'إنشاء القرار'}</span>
              )}
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default DecisionForm;
