/**
 * مكون فلاتر القرارات
 * يوفر واجهة للبحث والتصفية المتقدمة في القرارات
 * يدعم الفلاتر الأساسية والمتقدمة مع إمكانية الطي والإظهار
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// استيراد الأنواع والثوابت
import { DecisionFiltersProps } from '../types';
import { STATUS_CONFIG, PRIORITY_CONFIG, DECISION_TYPE_CONFIG } from '../constants';

/**
 * مكون فلاتر القرارات - البحث والتصفية
 * @param props - خاصية المكون
 * @returns عنصر JSX للفلاتر
 */
const DecisionFilters: React.FC<DecisionFiltersProps> = ({
  filters,
  onFiltersChange,
  onReset,
  resultsCount
}) => {
  // حالة إظهار/إخفاء الفلاتر المتقدمة
  const [showAdvanced, setShowAdvanced] = useState(false);

  // تحديث فلتر البحث
  const handleSearchChange = (value: string) => {
    onFiltersChange({ searchQuery: value });
  };

  // تحديث فلتر الحالة
  const handleStatusChange = (value: string) => {
    onFiltersChange({ statusFilter: value });
  };

  // تحديث فلتر النوع
  const handleTypeChange = (value: string) => {
    onFiltersChange({ typeFilter: value });
  };

  // تحديث فلتر الأولوية
  const handlePriorityChange = (value: string) => {
    onFiltersChange({ priorityFilter: value });
  };

  // تحديث فلاتر التاريخ
  const handleDateChange = (field: 'createdFrom' | 'createdTo', value: string) => {
    onFiltersChange({ [field]: value });
  };

  // تحديث فلاتر الميزانية
  const handleBudgetChange = (field: 'minBudget' | 'maxBudget', value: number | undefined) => {
    onFiltersChange({ [field]: value });
  };

  // تحديث فلتر المعتمد
  const handleApproverChange = (value: string) => {
    onFiltersChange({ approvedBy: value });
  };

  // التحقق من وجود فلاتر نشطة
  const hasActiveFilters = () => {
    return (
      filters.searchQuery !== '' ||
      filters.statusFilter !== 'all' ||
      filters.typeFilter !== 'all' ||
      filters.priorityFilter !== 'all' ||
      filters.createdFrom !== '' ||
      filters.createdTo !== '' ||
      filters.minBudget !== undefined ||
      filters.maxBudget !== undefined ||
      filters.approvedBy !== 'all'
    );
  };

  return (
    // بطاقة الفلاتر الرئيسية
    <Card className="shadow-sm border-gray-200">
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* شريط البحث الرئيسي */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* حقل البحث */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث في القرارات..."
                  value={filters.searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pr-10 transition-all focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* فلاتر سريعة */}
            <div className="flex gap-2 flex-wrap">
              {/* فلتر الحالة */}
              <Select value={filters.statusFilter} onValueChange={handleStatusChange}>
                <SelectTrigger className="w-32 transition-all focus:ring-2 focus:ring-blue-500">
                  <SelectValue placeholder="الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الحالات</SelectItem>
                  {Object.entries(STATUS_CONFIG).map(([value, config]) => (
                    <SelectItem key={value} value={value}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* فلتر النوع */}
              <Select value={filters.typeFilter} onValueChange={handleTypeChange}>
                <SelectTrigger className="w-32 transition-all focus:ring-2 focus:ring-blue-500">
                  <SelectValue placeholder="النوع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الأنواع</SelectItem>
                  {Object.entries(DECISION_TYPE_CONFIG).map(([value, config]) => (
                    <SelectItem key={value} value={value}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* فلتر الأولوية */}
              <Select value={filters.priorityFilter} onValueChange={handlePriorityChange}>
                <SelectTrigger className="w-32 transition-all focus:ring-2 focus:ring-blue-500">
                  <SelectValue placeholder="الأولوية" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الأولويات</SelectItem>
                  {Object.entries(PRIORITY_CONFIG).map(([value, config]) => (
                    <SelectItem key={value} value={value}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* فلاتر متقدمة قابلة للطي */}
          <div className="border-t pt-4">
            {/* رأس الفلاتر المتقدمة */}
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                فلاتر متقدمة
                {hasActiveFilters() && (
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                    نشطة
                  </span>
                )}
              </h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-all"
              >
                {showAdvanced ? (
                  <>
                    <ChevronUp className="w-4 h-4 mr-1" />
                    إخفاء
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 mr-1" />
                    إظهار
                  </>
                )}
              </Button>
            </div>

            {/* محتوى الفلاتر المتقدمة */}
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* فلاتر التاريخ */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تاريخ الإنشاء (من)
                        </label>
                        <Input
                          type="date"
                          value={filters.createdFrom}
                          onChange={(e) => handleDateChange('createdFrom', e.target.value)}
                          className="transition-all focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تاريخ الإنشاء (إلى)
                        </label>
                        <Input
                          type="date"
                          value={filters.createdTo}
                          onChange={(e) => handleDateChange('createdTo', e.target.value)}
                          className="transition-all focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {/* فلاتر الميزانية */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الحد الأدنى للميزانية (ريال)
                        </label>
                        <Input
                          type="number"
                          value={filters.minBudget || ''}
                          onChange={(e) => handleBudgetChange('minBudget', e.target.value ? Number(e.target.value) : undefined)}
                          placeholder="0"
                          min="0"
                          className="transition-all focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الحد الأقصى للميزانية (ريال)
                        </label>
                        <Input
                          type="number"
                          value={filters.maxBudget || ''}
                          onChange={(e) => handleBudgetChange('maxBudget', e.target.value ? Number(e.target.value) : undefined)}
                          placeholder="999999"
                          min="0"
                          className="transition-all focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {/* فلتر المعتمد من */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        المعتمد من
                      </label>
                      <Select value={filters.approvedBy} onValueChange={handleApproverChange}>
                        <SelectTrigger className="transition-all focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="اختر المستخدم المعتمد" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">جميع المستخدمين</SelectItem>
                          <SelectItem value="ahmed">د. أحمد محمد علي</SelectItem>
                          <SelectItem value="sara">د. سارة أحمد</SelectItem>
                          <SelectItem value="mohammed">د. محمد عبدالله</SelectItem>
                          <SelectItem value="fatima">د. فاطمة علي</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* أزرار الإجراءات وعدد النتائج */}
          <div className="flex items-center justify-between pt-4 border-t">
            {/* عدد النتائج */}
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">
                تم العثور على <span className="font-semibold text-gray-900">{resultsCount}</span> قرار
              </span>
              {hasActiveFilters() && (
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  فلاتر نشطة
                </span>
              )}
            </div>

            {/* أزرار إعادة التعيين وتطبيق الفلاتر */}
            <div className="flex gap-2">
              {hasActiveFilters() && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onReset}
                  className="hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all"
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  إعادة تعيين
                </Button>
              )}
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 transition-all"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <Filter className="w-4 h-4 mr-1" />
                تطبيق الفلاتر
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DecisionFilters;
