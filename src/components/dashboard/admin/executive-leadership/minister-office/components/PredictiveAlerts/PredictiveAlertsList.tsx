// مكون قائمة التنبيهات
// يعرض قائمة التنبيهات مع التحكم في كل تنبيه

'use client';

import React from 'react'; // استيراد React
import { motion, AnimatePresence } from 'framer-motion'; // استيراد مكتبة الحركات
import { Bell, RefreshCw, Eye, CheckCircle, Edit, Trash2, Calendar, Clock, Target, Brain, AlertTriangle } from 'lucide-react'; // استيراد الأيقونات
import { Card, CardContent } from '@/components/ui/card'; // استيراد مكونات البطاقة
import { Badge } from '@/components/ui/badge'; // استيراد مكون الشارة
import { Button } from '@/components/ui/button'; // استيراد مكون الزر
import { Progress } from '@/components/ui/progress'; // استيراد مكون شريط التقدم
import { PredictiveAlert } from '@/types/predictive-alerts'; // استيراد نوع البيانات
import FormattedDate from '@/components/dashboard/admin/executive-leadership/minister-office/components/FormattedDate'; // استيراد مكون التاريخ
import TimeRemaining from '@/components/dashboard/admin/executive-leadership/minister-office/components/TimeRemaining'; // استيراد مكون الوقت المتبقي

// تعريف واجهة Props للمكون
interface PredictiveAlertsListProps {
  alerts: PredictiveAlert[]; // قائمة التنبيهات
  isLoading: boolean; // حالة التحميل
  isSubmitting: boolean; // حالة الإرسال
  onAcknowledge: (id: string) => void; // دالة تأكيد التنبيه
  onResolve: (id: string) => void; // دالة حل التنبيه
  onDelete: (id: string) => void; // دالة حذف التنبيه
  onEdit: (alert: PredictiveAlert) => void; // دالة تعديل التنبيه
}

// مكون قائمة التنبيهات - متجاوب بالكامل
const PredictiveAlertsList: React.FC<PredictiveAlertsListProps> = ({
  alerts, // قائمة التنبيهات
  isLoading, // حالة التحميل
  isSubmitting, // حالة الإرسال
  onAcknowledge, // دالة تأكيد التنبيه
  onResolve, // دالة حل التنبيه
  onDelete, // دالة حذف التنبيه
  onEdit, // دالة تعديل التنبيه
}) => {
  // دالة الحصول على أيقونة النوع
  const getTypeIcon = (type: string) => {
    const icons = {
      deadline: Clock,
      performance: Target,
      risk: AlertTriangle,
      opportunity: Target,
      maintenance: Clock
    };
    const Icon = icons[type as keyof typeof icons] || AlertTriangle;
    return <Icon className="w-4 h-4" />;
  };

  // دالة الحصول على شارة الأولوية
  const getPriorityBadge = (priority: string) => {
    const configs = {
      critical: { label: 'حرجة', color: 'bg-red-100 text-red-800 border-red-200' },
      high: { label: 'عالية', color: 'bg-orange-100 text-orange-800 border-orange-200' },
      medium: { label: 'متوسطة', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      low: { label: 'منخفضة', color: 'bg-green-100 text-green-800 border-green-200' }
    };
    const config = configs[priority as keyof typeof configs] || configs.medium;
    return <Badge className={`${config.color} border`}>{config.label}</Badge>;
  };

  // دالة الحصول على شارة التأثير
  const getImpactBadge = (impact: string) => {
    const impactConfig = {
      low: { label: 'منخفض', color: 'bg-green-100 text-green-800 border-green-200' },
      medium: { label: 'متوسط', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      high: { label: 'عالي', color: 'bg-orange-100 text-orange-800 border-orange-200' },
      critical: { label: 'حرج', color: 'bg-red-100 text-red-800 border-red-200' }
    };
    const config = impactConfig[impact as keyof typeof impactConfig] || impactConfig.medium;
    return <Badge className={`${config.color} border`}>{config.label}</Badge>;
  };

  // دالة الحصول على شريط الثقة
  const getConfidenceBar = (confidence: number) => {
    const percentage = Math.round(confidence * 100);
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-600">الثقة:</span>
        <Progress value={percentage} className="flex-1 h-2" />
        <span className="text-xs text-gray-600 font-medium">{percentage}%</span>
      </div>
    );
  };

  // دالة الحصول على لون الحدود حسب الأولوية
  const getBorderColor = (priority: string) => {
    const colors = {
      critical: 'border-l-red-500',
      high: 'border-l-orange-500',
      medium: 'border-l-yellow-500',
      low: 'border-l-green-500'
    };
    return colors[priority as keyof typeof colors] || 'border-l-gray-300';
  };

  return (
    // حاوية قائمة التنبيهات
    <div className="space-y-3 sm:space-y-4">
      <AnimatePresence>
        {/* حالة التحميل */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8 sm:py-12">
            <RefreshCw className="w-6 h-6 sm:w-8 sm:h-8 animate-spin text-blue-600 mb-2" />
            <span className="text-sm sm:text-base text-gray-600">جاري تحميل التنبيهات من قاعدة البيانات...</span>
          </div>
        ) : alerts.length > 0 ? (
          // قائمة التنبيهات
          alerts.map((alert: PredictiveAlert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="group"
            >
              {/* بطاقة التنبيه */}
              <Card className={`border-l-4 transition-all duration-200 hover:shadow-md ${getBorderColor(alert.priority)} ${alert.status === 'resolved' ? 'opacity-75' : ''}`}>
                <CardContent className="p-4 sm:p-6">
                  {/* تخطيط البطاقة */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 sm:gap-4">
                    {/* محتوى التنبيه الرئيسي */}
                    <div className="flex-1 min-w-0">
                      {/* رأس التنبيه */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                        {/* أيقونة النوع */}
                        <div className={`p-2 rounded-lg flex-shrink-0 ${
                          alert.priority === 'critical' ? 'bg-red-100' :
                          alert.priority === 'high' ? 'bg-orange-100' :
                          alert.priority === 'medium' ? 'bg-yellow-100' :
                          'bg-green-100'
                        }`}>
                          {getTypeIcon(alert.type)}
                        </div>
                        {/* عنوان وشارات التنبيه */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-tight">
                            {alert.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            {getPriorityBadge(alert.priority)}
                            {getImpactBadge(alert.impact)}
                            <Badge variant="outline" className="text-xs">
                              {alert.category}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* وصف التنبيه */}
                      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                        {alert.description}
                      </p>

                      {/* تفاصيل التنبيه */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">متوقع في: <FormattedDate dateString={alert.predictedDate} /></span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">الوقت المتبقي: <TimeRemaining targetDate={alert.predictedDate} /></span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Target className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">المنطقة المتأثرة: {alert.affectedArea}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Brain className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">مدعوم بالذكاء الاصطناعي</span>
                        </div>
                      </div>

                      {/* شريط الثقة */}
                      <div className="mb-3 sm:mb-4">
                        {getConfidenceBar(alert.confidence)}
                      </div>

                      {/* الإجراء الموصى به */}
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-3 sm:mb-4">
                        <p className="text-xs sm:text-sm font-medium text-blue-900 mb-1">الإجراء الموصى به:</p>
                        <p className="text-xs sm:text-sm text-blue-700 leading-relaxed">{alert.recommendedAction}</p>
                      </div>

                      {/* معلومات إضافية */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 text-xs text-gray-400">
                        <span className="truncate">تم الإنشاء: <FormattedDate dateString={alert.createdAt} /></span>
                        {alert.updatedAt !== alert.createdAt && (
                          <span className="truncate">آخر تحديث: <FormattedDate dateString={alert.updatedAt} /></span>
                        )}
                        {alert.scheduledFor && (
                          <span className="truncate">مجدول لـ: <FormattedDate dateString={alert.scheduledFor} /></span>
                        )}
                      </div>
                    </div>

                    {/* أدوات التحكم */}
                    <div className="flex flex-row sm:flex-col gap-2 sm:min-w-[120px] flex-shrink-0">
                      {/* أزرار الحالة المختلفة حسب حالة التنبيه */}
                      {alert.status === 'active' && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onAcknowledge(alert.id)}
                            className="flex-1 text-xs sm:text-sm"
                            disabled={isSubmitting}
                          >
                            <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            <span className="hidden sm:inline">تأكيد</span>
                            <span className="sm:hidden">تأكيد</span>
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => onResolve(alert.id)}
                            className="flex-1 text-xs sm:text-sm"
                            disabled={isSubmitting}
                          >
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            <span className="hidden sm:inline">حل</span>
                            <span className="sm:hidden">حل</span>
                          </Button>
                        </>
                      )}
                      {alert.status === 'acknowledged' && (
                        <Button
                          size="sm"
                          onClick={() => onResolve(alert.id)}
                          className="w-full text-xs sm:text-sm"
                          disabled={isSubmitting}
                        >
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                          <span className="hidden sm:inline">حل</span>
                          <span className="sm:hidden">حل</span>
                        </Button>
                      )}
                      {alert.status === 'resolved' && (
                        <Badge className="bg-green-100 text-green-800 border-green-200 w-full justify-center text-xs sm:text-sm">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                          محلول
                        </Badge>
                      )}
                      {/* أزرار التعديل والحذف */}
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(alert)}
                          disabled={isSubmitting}
                          className="p-1 sm:p-2"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDelete(alert.id)}
                          className="text-red-600 hover:text-red-700 p-1 sm:p-2"
                          disabled={isSubmitting}
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          // حالة عدم وجود تنبيهات
          <div className="text-center py-8 sm:py-12">
            <Bell className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-base sm:text-lg mb-2">لا توجد تنبيهات متاحة</p>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">
              ستظهر التنبيهات الجديدة هنا عند توفرها من قاعدة البيانات
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// تصدير المكون كافتراضي
export default PredictiveAlertsList;
