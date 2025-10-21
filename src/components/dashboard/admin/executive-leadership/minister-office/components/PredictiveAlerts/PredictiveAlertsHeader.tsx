// مكون رأس نظام التنبيهات الاستباقية
// يعرض العنوان والأزرار الرئيسية والشارات التعريفية

'use client';

import React from 'react';
import { Bell, RefreshCw, Plus, Brain, Database } from 'lucide-react'; // استيراد الأيقونات المطلوبة
import { Badge } from '@/components/ui/badge'; // استيراد مكون الشارة
import { Button } from '@/components/ui/button'; // استيراد مكون الزر

// تعريف واجهة Props للمكون
interface PredictiveAlertsHeaderProps {
  isLoading: boolean; // حالة التحميل
  lastUpdate?: string; // آخر تحديث للبيانات
  onRefresh: () => void; // دالة التحديث
  onAddAlert: () => void; // دالة إضافة تنبيه جديد
}

// مكون رأس النظام - متجاوب بالكامل مع جميع الأجهزة
const PredictiveAlertsHeader: React.FC<PredictiveAlertsHeaderProps> = ({
  isLoading, // حالة التحميل من الـ props
  lastUpdate, // آخر تحديث للبيانات
  onRefresh, // دالة تحديث البيانات
  onAddAlert, // دالة إضافة تنبيه جديد
}) => {
  return (
    // حاوية الرأس مع تصميم متجاوب بالكامل
    <div className="w-full">

      {/* تخطيط الرأس الرئيسي - متجاوب لجميع الشاشات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 xl:gap-8 items-start">

        {/* قسم العنوان والمعلومات - متجاوب بالكامل */}
        <div className="space-y-3">

          {/* عنوان النظام مع الأيقونة - متجاوب لجميع الشاشات */}
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Bell className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-orange-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
                نظام التنبيهات الاستباقية الذكية
              </h1>
            </div>
          </div>

          {/* وصف النظام - متجاوب لجميع الشاشات */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
            نظام متطور للتنبؤ بالمخاطر وفرص التحسين في التعليم العالي
          </p>

          {/* معلومات آخر تحديث - متجاوبة ومخفية على الشاشات الصغيرة جداً */}
          {lastUpdate && (
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              <span className="text-xs sm:text-sm md:text-base text-gray-500">
                آخر تحديث: {lastUpdate}
              </span>
            </div>
          )}
        </div>

        {/* قسم الأزرار والشارات - متجاوب بالكامل */}
        <div className="flex flex-col gap-4">

          {/* شارات النظام - متجاوبة ومرتبة */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-green-100 text-green-800 border-green-200 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 flex items-center gap-1 sm:gap-1.5">
              <Brain className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
              <span className="truncate">مدعوم بالذكاء الاصطناعي</span>
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 flex items-center gap-1 sm:gap-1.5">
              <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
              <span className="truncate">قاعدة بيانات حقيقية</span>
            </Badge>
          </div>

          {/* أزرار التحكم - متجاوبة ومرتبة */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* زر التحديث - متجاوب بالكامل */}
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isLoading}
              className="flex-1 sm:flex-none px-3 sm:px-4 md:px-5 text-xs sm:text-sm md:text-base h-9 sm:h-10 md:h-11 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px] sm:min-w-[120px]"
            >
              <RefreshCw className={`w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="truncate">تحديث</span>
            </Button>

            {/* زر إضافة تنبيه جديد - متجاوب بالكامل */}
            <Button
              variant="outline"
              size="sm"
              onClick={onAddAlert}
              className="flex-1 sm:flex-none px-3 sm:px-4 md:px-5 text-xs sm:text-sm md:text-base h-9 sm:h-10 md:h-11 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 min-w-[100px] sm:min-w-[120px]"
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="truncate">إضافة تنبيه</span>
            </Button>
          </div>
        </div>
      </div>

      {/* خط فاصل متجاوب - يظهر على جميع الشاشات بمساحات مختلفة */}
      <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      </div>
    </div>
  );
};

// تصدير المكون كافتراضي
export default PredictiveAlertsHeader;
