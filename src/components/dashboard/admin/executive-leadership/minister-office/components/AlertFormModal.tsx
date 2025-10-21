// نموذج إضافة وتعديل التنبيهات الاستباقية
// يوفر واجهة سهلة لإنشاء وتحديث التنبيهات

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Calendar, AlertTriangle, Clock, Target, Brain, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { PredictiveAlert, CreatePredictiveAlertInput, ALERT_TYPES, ALERT_PRIORITIES, ALERT_STATUSES, ALERT_IMPACTS, ALERT_CATEGORIES } from '@/types/predictive-alerts';

interface AlertFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (alert: CreatePredictiveAlertInput) => Promise<void>;
  editingAlert?: PredictiveAlert | null;
  isLoading?: boolean;
}

const AlertFormModal: React.FC<AlertFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingAlert,
  isLoading = false
}) => {
  // حالات النموذج
  const [formData, setFormData] = useState<CreatePredictiveAlertInput>({
    title: '',
    description: '',
    type: 'risk',
    priority: 'medium',
    status: 'active',
    predictedDate: '',
    confidence: 0.5,
    impact: 'medium',
    affectedArea: '',
    recommendedAction: '',
    aiGenerated: true,
    category: 'تطوير تقني'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // تعبئة النموذج عند التعديل
  useEffect(() => {
    if (editingAlert) {
      setFormData({
        title: editingAlert.title,
        description: editingAlert.description,
        type: editingAlert.type,
        priority: editingAlert.priority,
        status: editingAlert.status,
        predictedDate: editingAlert.predictedDate,
        confidence: editingAlert.confidence,
        impact: editingAlert.impact,
        affectedArea: editingAlert.affectedArea,
        recommendedAction: editingAlert.recommendedAction,
        aiGenerated: editingAlert.aiGenerated,
        category: editingAlert.category
      });
    } else {
      // إعادة تعيين النموذج عند إضافة تنبيه جديد
      setFormData({
        title: '',
        description: '',
        type: 'risk',
        priority: 'medium',
        status: 'active',
        predictedDate: '',
        confidence: 0.5,
        impact: 'medium',
        affectedArea: '',
        recommendedAction: '',
        aiGenerated: true,
        category: 'تطوير تقني'
      });
    }
    setErrors({});
  }, [editingAlert, isOpen]);

  // التحقق من صحة البيانات
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'العنوان مطلوب';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'الوصف مطلوب';
    }

    if (!formData.predictedDate) {
      newErrors.predictedDate = 'تاريخ التوقع مطلوب';
    }

    if (!formData.affectedArea.trim()) {
      newErrors.affectedArea = 'المنطقة المتأثرة مطلوبة';
    }

    if (!formData.recommendedAction.trim()) {
      newErrors.recommendedAction = 'الإجراء الموصى به مطلوب';
    }

    if (formData.confidence < 0 || formData.confidence > 1) {
      newErrors.confidence = 'نسبة الثقة يجب أن تكون بين 0 و 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // حفظ التنبيه
  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      await onSave(formData);
      toast.success(editingAlert ? 'تم تحديث التنبيه بنجاح' : 'تم إضافة التنبيه بنجاح');
      onClose();
    } catch (error) {
      toast.error('فشل في حفظ التنبيه');
    }
  };

  // تحديث قيمة حقل في النموذج
  const updateField = (field: keyof CreatePredictiveAlertInput, value: any) => {
    setFormData((prev: CreatePredictiveAlertInput) => ({ ...prev, [field]: value }));

    // مسح خطأ الحقل عند التعديل
    if (errors[field]) {
      setErrors((prevErrors: Record<string, string>) => ({ ...prevErrors, [field]: '' }));
    }
  };

  // الحصول على أيقونة النوع
  const getTypeIcon = (type: string) => {
    const icons = {
      deadline: Clock,
      performance: Target,
      risk: AlertTriangle,
      opportunity: Zap,
      maintenance: Brain
    };
    const Icon = icons[type as keyof typeof icons] || AlertTriangle;
    return <Icon className="w-4 h-4" />;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <Card className="border-0 shadow-none">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  {getTypeIcon(formData.type)}
                  {editingAlert ? 'تعديل التنبيه' : 'إضافة تنبيه جديد'}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* العنوان والوصف */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان التنبيه *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    placeholder="أدخل عنوان التنبيه"
                    className={errors.title ? 'border-red-500' : ''}
                  />
                  {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">الفئة</Label>
                  <Select value={formData.category} onValueChange={(value) => updateField('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الفئة" />
                    </SelectTrigger>
                    <SelectContent>
                      {ALERT_CATEGORIES.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">وصف التنبيه *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="أدخل وصف مفصل للتنبيه"
                  rows={3}
                  className={errors.description ? 'border-red-500' : ''}
                />
                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              </div>

              {/* النوع والأولوية والحالة */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>نوع التنبيه</Label>
                  <Select value={formData.type} onValueChange={(value) => updateField('type', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ALERT_TYPES).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>الأولوية</Label>
                  <Select value={formData.priority} onValueChange={(value) => updateField('priority', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ALERT_PRIORITIES).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>الحالة</Label>
                  <Select value={formData.status} onValueChange={(value) => updateField('status', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ALERT_STATUSES).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* التاريخ والثقة والتأثير */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="predictedDate">تاريخ التوقع *</Label>
                  <Input
                    id="predictedDate"
                    type="datetime-local"
                    value={formData.predictedDate}
                    onChange={(e) => updateField('predictedDate', e.target.value)}
                    className={errors.predictedDate ? 'border-red-500' : ''}
                  />
                  {errors.predictedDate && <p className="text-sm text-red-500">{errors.predictedDate}</p>}
                </div>

                <div className="space-y-2">
                  <Label>نسبة الثقة (0-1)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="1"
                    step="0.01"
                    value={formData.confidence}
                    onChange={(e) => updateField('confidence', parseFloat(e.target.value) || 0)}
                  />
                  {errors.confidence && <p className="text-sm text-red-500">{errors.confidence}</p>}
                </div>

                <div className="space-y-2">
                  <Label>مستوى التأثير</Label>
                  <Select value={formData.impact} onValueChange={(value) => updateField('impact', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ALERT_IMPACTS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* المنطقة المتأثرة والإجراء الموصى به */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="affectedArea">المنطقة المتأثرة *</Label>
                  <Input
                    id="affectedArea"
                    value={formData.affectedArea}
                    onChange={(e) => updateField('affectedArea', e.target.value)}
                    placeholder="مثال: قسم التعليم الرقمي، المختبرات، إلخ"
                    className={errors.affectedArea ? 'border-red-500' : ''}
                  />
                  {errors.affectedArea && <p className="text-sm text-red-500">{errors.affectedArea}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recommendedAction">الإجراء الموصى به *</Label>
                  <Textarea
                    id="recommendedAction"
                    value={formData.recommendedAction}
                    onChange={(e) => updateField('recommendedAction', e.target.value)}
                    placeholder="وصف الإجراء المطلوب للتعامل مع هذا التنبيه"
                    rows={3}
                    className={errors.recommendedAction ? 'border-red-500' : ''}
                  />
                  {errors.recommendedAction && <p className="text-sm text-red-500">{errors.recommendedAction}</p>}
                </div>
              </div>

              {/* خيارات إضافية */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="aiGenerated"
                    checked={formData.aiGenerated}
                    onChange={(e) => updateField('aiGenerated', e.target.checked)}
                    className="rounded"
                  />
                  <Label htmlFor="aiGenerated" className="text-sm">
                    تم إنشاؤه بواسطة الذكاء الاصطناعي
                  </Label>
                </div>
              </div>

              {/* أزرار الحفظ والإلغاء */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {editingAlert ? 'تحديث' : 'حفظ'}
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={onClose} disabled={isLoading}>
                  إلغاء
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AlertFormModal;
