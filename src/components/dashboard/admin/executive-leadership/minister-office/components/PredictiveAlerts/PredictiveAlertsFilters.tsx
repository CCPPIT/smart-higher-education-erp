// مكون فلاتر وتحكم التنبيهات
// يوفر أدوات البحث والفلترة للتنبيهات

'use client';

import React from 'react'; // استيراد React
import { Download, Upload } from 'lucide-react'; // استيراد الأيقونات
import { Button } from '@/components/ui/button'; // استيراد مكون الزر
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; // استيراد مكونات القائمة المنسدلة
import { ALERT_TYPES, ALERT_PRIORITIES, ALERT_STATUSES } from '@/types/predictive-alerts'; // استيراد أنواع التنبيهات

// تعريف واجهة Props للمكون
interface PredictiveAlertsFiltersProps {
  searchTerm: string; // مصطلح البحث
  priorityFilter: string; // فلتر الأولوية
  typeFilter: string; // فلتر النوع
  statusFilter: string; // فلتر الحالة
  onSearchChange: (value: string) => void; // دالة تغيير البحث
  onPriorityChange: (value: string) => void; // دالة تغيير فلتر الأولوية
  onTypeChange: (value: string) => void; // دالة تغيير فلتر النوع
  onStatusChange: (value: string) => void; // دالة تغيير فلتر الحالة
  onExport: () => void; // دالة التصدير
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void; // دالة الاستيراد
}

// مكون فلاتر وتحكم التنبيهات - متجاوب بالكامل مع جميع الأجهزة
const PredictiveAlertsFilters: React.FC<PredictiveAlertsFiltersProps> = ({
  searchTerm, // مصطلح البحث الحالي
  priorityFilter, // فلتر الأولوية الحالي
  typeFilter, // فلتر النوع الحالي
  statusFilter, // فلتر الحالة الحالي
  onSearchChange, // دالة تغيير البحث
  onPriorityChange, // دالة تغيير فلتر الأولوية
  onTypeChange, // دالة تغيير فلتر النوع
  onStatusChange, // دالة تغيير فلتر الحالة
  onExport, // دالة تصدير التنبيهات
  onImport, // دالة استيراد التنبيهات
}) => {
  return (
    // بطاقة الفلاتر والتحكم مع تصميم متجاوب بالكامل
    <div className="bg-white rounded-lg border shadow-sm w-full">

      {/* محتوى البطاقة مع مساحات متجاوبة */}
      <div className="p-3 xs:p-4 sm:p-5 md:p-6">

        {/* تخطيط الفلاتر - مرن ومتجاوب لجميع الشاشات */}
        <div className="space-y-4 sm:space-y-0">

          {/* شريط البحث - متجاوب بالكامل */}
          <div className="space-y-2">
            <label className="block text-sm sm:text-base font-medium text-gray-700">
              البحث في التنبيهات
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث في التنبيهات..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-3 xs:px-4 sm:px-4 md:px-5 py-2 xs:py-3 sm:py-3 md:py-4 text-sm xs:text-base sm:text-base md:text-lg h-10 xs:h-11 sm:h-12 md:h-14 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 xs:h-5 xs:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* فلاتر التصنيف - متجاوبة بالكامل */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-3 md:gap-4">

            {/* فلتر الأولوية - متجاوب بالكامل */}
            <div className="space-y-2">
              <label className="block text-xs xs:text-sm sm:text-sm md:text-base font-medium text-gray-700">
                الأولوية
              </label>
              <Select value={priorityFilter} onValueChange={onPriorityChange}>
                <SelectTrigger className="w-full h-10 xs:h-11 sm:h-10 md:h-12 text-xs xs:text-sm sm:text-sm md:text-base bg-white">
                  <SelectValue placeholder="اختر الأولوية" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs xs:text-sm sm:text-sm md:text-base">
                    جميع الأولويات
                  </SelectItem>
                  {Object.entries(ALERT_PRIORITIES).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="text-xs xs:text-sm sm:text-sm md:text-base">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* فلتر النوع - متجاوب بالكامل */}
            <div className="space-y-2">
              <label className="block text-xs xs:text-sm sm:text-sm md:text-base font-medium text-gray-700">
                النوع
              </label>
              <Select value={typeFilter} onValueChange={onTypeChange}>
                <SelectTrigger className="w-full h-10 xs:h-11 sm:h-10 md:h-12 text-xs xs:text-sm sm:text-sm md:text-base bg-white">
                  <SelectValue placeholder="اختر النوع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs xs:text-sm sm:text-sm md:text-base">
                    جميع الأنواع
                  </SelectItem>
                  {Object.entries(ALERT_TYPES).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="text-xs xs:text-sm sm:text-sm md:text-base">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* فلتر الحالة - متجاوب بالكامل */}
            <div className="space-y-2">
              <label className="block text-xs xs:text-sm sm:text-sm md:text-base font-medium text-gray-700">
                الحالة
              </label>
              <Select value={statusFilter} onValueChange={onStatusChange}>
                <SelectTrigger className="w-full h-10 xs:h-11 sm:h-10 md:h-12 text-xs xs:text-sm sm:text-sm md:text-base bg-white">
                  <SelectValue placeholder="اختر الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs xs:text-sm sm:text-sm md:text-base">
                    جميع الحالات
                  </SelectItem>
                  {Object.entries(ALERT_STATUSES).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="text-xs xs:text-sm sm:text-sm md:text-base">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* أدوات التصدير والاستيراد - متجاوبة بالكامل */}
            <div className="space-y-2">
              <label className="block text-xs xs:text-sm sm:text-sm md:text-base font-medium text-gray-700">
                الأدوات
              </label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onExport}
                  className="flex-1 h-10 xs:h-11 sm:h-10 md:h-12 px-2 xs:px-3 sm:px-3 md:px-4 text-xs xs:text-sm sm:text-sm md:text-base bg-white hover:bg-gray-50 transition-colors duration-200"
                  title="تصدير التنبيهات"
                >
                  <Download className="w-3 h-3 xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 xs:mr-2" />
                  <span className="hidden xs:inline">تصدير</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="flex-1 h-10 xs:h-11 sm:h-10 md:h-12 px-2 xs:px-3 sm:px-3 md:px-4 text-xs xs:text-sm sm:text-sm md:text-base bg-white hover:bg-gray-50 transition-colors duration-200"
                  title="استيراد التنبيهات"
                >
                  <label className="cursor-pointer">
                    <Upload className="w-3 h-3 xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 xs:mr-2" />
                    <span className="hidden xs:inline">استيراد</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={onImport}
                      className="hidden"
                    />
                  </label>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* شريط معلومات إضافي - متجاوب ومخفي على الشاشات الصغيرة */}
        <div className="mt-4 xs:mt-5 sm:mt-6 pt-3 xs:pt-4 sm:pt-5 border-t border-gray-200">
          <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2 xs:gap-4 text-xs xs:text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>استخدم الفلاتر للعثور على التنبيهات المطلوبة</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>يمكنك تصدير واستيراد التنبيهات بتنسيق JSON</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// تصدير المكون كافتراضي
export default PredictiveAlertsFilters;
