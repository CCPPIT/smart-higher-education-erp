import React from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ActivitiesHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
  filterType: string;
  setFilterType: (type: string) => void;
  onCreateActivity: () => void;
  compact?: boolean;
}

export const ActivitiesHeader: React.FC<ActivitiesHeaderProps> = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  filterType,
  setFilterType,
  onCreateActivity,
  compact = false
}) => {
  return (
    <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">الأنشطة الأخيرة</h3>
        <p className="text-sm text-gray-600 mt-1">تتبع وإدارة جميع الأنشطة والمهام الحديثة</p>
      </div>

      {!compact && (
        <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-2">
          {/* شريط البحث - متجاوب */}
          <div className="relative w-full sm:w-auto">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="البحث في الأنشطة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 w-full sm:w-48 text-sm"
            />
          </div>

          {/* فلاتر - متجاوبة */}
          <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:gap-1">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-28 md:w-32">
                <SelectValue placeholder="الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="completed">مكتملة</SelectItem>
                <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                <SelectItem value="pending">معلقة</SelectItem>
                <SelectItem value="urgent">عاجلة</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-24 md:w-28">
                <SelectValue placeholder="النوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأنواع</SelectItem>
                <SelectItem value="مراسلة واردة">مراسلة واردة</SelectItem>
                <SelectItem value="قرار صادر">قرار صادر</SelectItem>
                <SelectItem value="اجتماع">اجتماع</SelectItem>
                <SelectItem value="مهمة مكتملة">مهمة مكتملة</SelectItem>
                <SelectItem value="تنبيه أمني">تنبيه أمني</SelectItem>
              </SelectContent>
            </Select>

            {/* زر جدولة نشاط جديد - متجاوب */}
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" onClick={onCreateActivity}>
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">إضافة نشاط</span>
              <span className="sm:hidden">جديد</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
