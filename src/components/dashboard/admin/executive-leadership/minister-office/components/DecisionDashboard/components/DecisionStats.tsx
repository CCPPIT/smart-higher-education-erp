/**
 * مكون إحصائيات القرارات
 * يعرض الإحصائيات والمؤشرات الرئيسية للقرارات
 * يدعم العرض التفاعلي والتقارير
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Download,
  BarChart3
} from 'lucide-react';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// استيراد الأنواع
import { DecisionStatsProps, ExportFormat } from '../types';
import { NOTIFICATION_CONFIG, STATUS_CONFIG } from '../constants';
import { formatCurrency } from '../utils';

/**
 * مكون إحصائيات القرارات - العرض الشامل
 * @param props - خاصية المكون
 * @returns عنصر JSX للإحصائيات
 */
const DecisionStats: React.FC<DecisionStatsProps> = ({
  stats,
  advancedStats,
  onGenerateReport,
  isLoading = false
}) => {
  return (
    <div className="space-y-6">
      {/* إشعارات وتنبيهات مهمة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* قرارات متأخرة */}
        <Card className={`${NOTIFICATION_CONFIG.overdue.color} border-l-4`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 ${NOTIFICATION_CONFIG.overdue.bgColor} rounded-lg`}>
                <NOTIFICATION_CONFIG.overdue.icon className={`w-5 h-5 ${NOTIFICATION_CONFIG.overdue.iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {NOTIFICATION_CONFIG.overdue.title}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {/* حساب القرارات المتأخرة - سيتم تنفيذه لاحقاً */}
                  0
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قرارات قيد المراجعة */}
        <Card className={`${NOTIFICATION_CONFIG.underReview.color} border-l-4`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 ${NOTIFICATION_CONFIG.underReview.bgColor} rounded-lg`}>
                <NOTIFICATION_CONFIG.underReview.icon className={`w-5 h-5 ${NOTIFICATION_CONFIG.underReview.iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {NOTIFICATION_CONFIG.underReview.title}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.review}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قرارات معتمدة هذا الشهر */}
        <Card className={`${NOTIFICATION_CONFIG.approvedThisMonth.color} border-l-4`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 ${NOTIFICATION_CONFIG.approvedThisMonth.bgColor} rounded-lg`}>
                <NOTIFICATION_CONFIG.approvedThisMonth.icon className={`w-5 h-5 ${NOTIFICATION_CONFIG.approvedThisMonth.iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {NOTIFICATION_CONFIG.approvedThisMonth.title}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {/* حساب القرارات المعتمدة هذا الشهر - سيتم تنفيذه لاحقاً */}
                  {stats.approved}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قرارات عالية الأولوية */}
        <Card className={`${NOTIFICATION_CONFIG.highPriority.color} border-l-4`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 ${NOTIFICATION_CONFIG.highPriority.bgColor} rounded-lg`}>
                <NOTIFICATION_CONFIG.highPriority.icon className={`w-5 h-5 ${NOTIFICATION_CONFIG.highPriority.iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {NOTIFICATION_CONFIG.highPriority.title}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {/* حساب القرارات عالية الأولوية - سيتم تنفيذه لاحقاً */}
                  0
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* إحصائيات أساسية */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* إجمالي القرارات */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">إجمالي القرارات</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.total}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* إجمالي الميزانية */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">إجمالي الميزانية</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(stats.budget)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قيد المراجعة */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">قيد المراجعة</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.review}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* المنفذة */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">المنفذة</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.implemented}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* إحصائيات حسب الحالة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* مسودة */}
        <Card className={`${STATUS_CONFIG.draft.color} hover:shadow-md transition-all duration-300`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <FileText className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">مسودة</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.draft}
                </p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? ((stats.draft / stats.total) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* معتمد */}
        <Card className={`${STATUS_CONFIG.approved.color} hover:shadow-md transition-all duration-300`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">معتمد</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.approved}
                </p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? ((stats.approved / stats.total) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ملغي */}
        <Card className={`${STATUS_CONFIG.cancelled.color} hover:shadow-md transition-all duration-300`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">ملغي</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.cancelled}
                </p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? ((stats.cancelled / stats.total) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* زر توليد التقرير */}
        <Card className="hover:shadow-md transition-all duration-300 border-dashed border-2 border-gray-300 hover:border-blue-400">
          <CardContent className="p-4">
            <div className="flex items-center justify-center h-full">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-full flex-col gap-2 hover:bg-blue-50 hover:border-blue-400 transition-all"
                    disabled={isLoading}
                  >
                    <BarChart3 className="w-6 h-6 text-gray-400" />
                    <span className="text-sm text-gray-600">تقرير</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    onClick={() => onGenerateReport('csv')}
                    className="cursor-pointer hover:bg-blue-50"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    تصدير CSV
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onGenerateReport('excel')}
                    className="cursor-pointer hover:bg-blue-50"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    تصدير Excel
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onGenerateReport('pdf')}
                    className="cursor-pointer hover:bg-blue-50"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    تصدير PDF
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* إحصائيات متقدمة (إذا كانت متوفرة) */}
      {advancedStats && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              مؤشرات الأداء المتقدمة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* نسبة الكفاءة */}
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {advancedStats.efficiencyRate}%
                </div>
                <p className="text-sm text-gray-600">نسبة الكفاءة العامة</p>
              </div>

              {/* متوسط وقت الاعتماد */}
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {advancedStats.averageApprovalTime}
                </div>
                <p className="text-sm text-gray-600">متوسط وقت الاعتماد</p>
              </div>

              {/* نسبة استغلال الميزانية */}
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {advancedStats.budgetUtilizationRate}
                </div>
                <p className="text-sm text-gray-600">نسبة استغلال الميزانية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DecisionStats;
