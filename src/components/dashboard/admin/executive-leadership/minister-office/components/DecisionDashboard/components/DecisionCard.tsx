/**
 * مكون بطاقة القرار
 * يعرض معلومات القرار في بطاقة جذابة وتفاعلية
 * يدعم العرض والتعديل والاعتماد والحذف
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  Edit,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Calendar,
  Award
} from 'lucide-react';

// استيراد المكونات الأساسية
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

// استيراد الأنواع والثوابت
import { DecisionCardProps } from '../types';
import {
  getStatusBadge,
  getPriorityBadge,
  getTypeIcon,
  getTypeColor,
  getTypeName,
  formatCurrency,
  formatDate,
  getProgressPercentage
} from '../utils';
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../constants';

/**
 * مكون بطاقة القرار - العرض الرئيسي
 * @param props - خاصية المكون
 * @returns عنصر JSX للبطاقة
 */
const DecisionCard: React.FC<DecisionCardProps> = ({
  decision,
  onView,
  onEdit,
  onApprove,
  onDelete,
  className = ''
}) => {
  // حساب نسبة التقدم
  const progressPercentage = getProgressPercentage(decision.status);

  // تحديد لون شريط التقدم
  const getProgressColor = () => {
    switch (decision.status) {
      case 'implemented':
        return 'bg-gradient-to-r from-green-400 to-green-600';
      case 'approved':
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
      case 'review':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 'draft':
        return 'bg-gradient-to-r from-gray-400 to-gray-600';
      default:
        return 'bg-gradient-to-r from-red-400 to-red-600';
    }
  };

  return (
    // حاوي متحرك للبطاقة
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`group ${className}`}
    >
      {/* البطاقة الرئيسية */}
      <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-l-4 border-l-transparent hover:border-l-green-500">
        <CardContent className="p-6">
          {/* الجزء العلوي من البطاقة */}
          <div className="flex items-start justify-between">
            {/* المحتوى الرئيسي */}
            <div className="flex-1">
              {/* الرأس مع الأيقونة والعنوان */}
              <div className="flex items-center gap-3 mb-3">
                {/* أيقونة نوع القرار */}
                <div className={`p-2 rounded-lg transition-colors ${getTypeColor(decision.decisionType)}`}>
                  {getTypeIcon(decision.decisionType)}
                </div>

                {/* العنوان والشارات */}
                <div className="flex-1">
                  {/* العنوان مع تأثير التمرير */}
                  <h3 className="text-lg font-semibold text-gray-900 hover:text-green-600 transition-colors cursor-pointer">
                    {decision.title}
                  </h3>

                  {/* الشارات (الرقم والحالة والأولوية) */}
                  <div className="flex items-center gap-2 mt-1">
                    {/* رقم القرار */}
                    <Badge variant="outline" className="text-xs">
                      #{decision.decisionNumber}
                    </Badge>

                    {/* حالة القرار */}
                    <Badge className={`${getStatusBadge(decision.status).props.className} transition-all`}>
                      {getStatusBadge(decision.status).props.children}
                    </Badge>

                    {/* أولوية القرار */}
                    <Badge className={`${getPriorityBadge(decision.priority).props.className} transition-all`}>
                      {getPriorityBadge(decision.priority).props.children}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* وصف القرار */}
              <p className="text-gray-600 mb-4 line-clamp-2 hover:line-clamp-none transition-all cursor-pointer">
                {decision.description}
              </p>

              {/* معلومات إضافية (الميزانية والتاريخ والمعتمد) */}
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                {/* الميزانية */}
                {decision.budget && decision.budget > 0 && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full transition-all hover:bg-green-100">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-700">
                      {formatCurrency(decision.budget)}
                    </span>
                  </div>
                )}

                {/* تاريخ التنفيذ */}
                {decision.implementationDate && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full transition-all hover:bg-blue-100">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-700">
                      {formatDate(decision.implementationDate)}
                    </span>
                  </div>
                )}

                {/* المعتمد من */}
                {decision.approvedBy && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full transition-all hover:bg-purple-100">
                    <Award className="w-4 h-4 text-purple-600" />
                    <span className="font-medium text-purple-700">
                      {decision.approvedBy}
                    </span>
                  </div>
                )}
              </div>

              {/* مؤشر تقدم القرار مع تحسينات بصرية */}
              <div className="mb-4">
                {/* رأس مؤشر التقدم */}
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 font-medium">حالة التنفيذ</span>
                  <span className="font-bold text-gray-700">
                    {progressPercentage}%
                  </span>
                </div>

                {/* شريط التقدم المتحرك */}
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`h-3 rounded-full ${getProgressColor()}`}
                  />
                </div>
              </div>
            </div>

            {/* أزرار الإجراءات */}
            <div className="flex items-center gap-2 ml-4">
              {/* زر العرض */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView(decision)}
                className="hover:bg-blue-50 hover:border-blue-300 transition-all opacity-0 group-hover:opacity-100"
                title="عرض التفاصيل"
              >
                <Eye className="w-4 h-4" />
              </Button>

              {/* زر التعديل */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(decision)}
                className="hover:bg-yellow-50 hover:border-yellow-300 transition-all opacity-0 group-hover:opacity-100"
                title="تعديل القرار"
              >
                <Edit className="w-4 h-4" />
              </Button>

              {/* زر الاعتماد (للمسودات فقط) */}
              {decision.status === 'draft' && (
                <Button
                  size="sm"
                  onClick={() => onApprove(decision.id)}
                  className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                  title="اعتماد القرار"
                >
                  <CheckCircle className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default DecisionCard;
