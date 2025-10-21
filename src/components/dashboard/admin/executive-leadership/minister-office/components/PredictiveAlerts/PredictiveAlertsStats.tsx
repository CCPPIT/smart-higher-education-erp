// مكون إحصائيات التنبيهات
// يعرض الإحصائيات الرئيسية للتنبيهات في شكل بطاقات

'use client';

import React from 'react'; // استيراد React
import { Activity, AlertTriangle, Eye, CheckCircle, Shield } from 'lucide-react'; // استيراد الأيقونات
import { Card, CardContent } from '@/components/ui/card'; // استيراد مكونات البطاقة

// تعريف واجهة Props للمكون
interface AlertStats {
  total: number; // إجمالي التنبيهات
  active: number; // التنبيهات النشطة
  acknowledged: number; // التنبيهات المعترف بها
  resolved: number; // التنبيهات المحلولة
  critical: number; // التنبيهات الحرجة
}

// تعريف واجهة Props للمكون
interface PredictiveAlertsStatsProps {
  stats: AlertStats; // إحصائيات التنبيهات
}

// مكون إحصائيات التنبيهات - متجاوب بالكامل
const PredictiveAlertsStats: React.FC<PredictiveAlertsStatsProps> = ({ stats }) => {
  return (
    // شبكة الإحصائيات متجاوبة
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
      {/* بطاقة إجمالي التنبيهات */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-3 sm:p-4 text-center">
          <div className="absolute top-2 right-2">
            <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
          </div>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-xs sm:text-sm text-gray-600">إجمالي التنبيهات</div>
        </CardContent>
      </Card>

      {/* بطاقة التنبيهات النشطة */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-3 sm:p-4 text-center">
          <div className="absolute top-2 right-2">
            <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
          </div>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-red-600">{stats.active}</div>
          <div className="text-xs sm:text-sm text-gray-600">نشطة</div>
        </CardContent>
      </Card>

      {/* بطاقة التنبيهات المعترف بها */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-3 sm:p-4 text-center">
          <div className="absolute top-2 right-2">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
          </div>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-yellow-600">{stats.acknowledged}</div>
          <div className="text-xs sm:text-sm text-gray-600">معترف بها</div>
        </CardContent>
      </Card>

      {/* بطاقة التنبيهات المحلولة */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-3 sm:p-4 text-center">
          <div className="absolute top-2 right-2">
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
          </div>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600">{stats.resolved}</div>
          <div className="text-xs sm:text-sm text-gray-600">محلولة</div>
        </CardContent>
      </Card>

      {/* بطاقة التنبيهات الحرجة */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-3 sm:p-4 text-center">
          <div className="absolute top-2 right-2">
            <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
          </div>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-600">{stats.critical}</div>
          <div className="text-xs sm:text-sm text-gray-600">حرجة</div>
        </CardContent>
      </Card>
    </div>
  );
};

// تصدير المكون كافتراضي
export default PredictiveAlertsStats;
