import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';

interface NotificationFiltersProps {
  filters: {
    searchTerm: string;
    type: string;
    priority: string;
    status: string;
    category: string;
    targetAudience: string;
  };
  setFilters: (filters: any) => void;
  showFilters: boolean;
}

export const NotificationFilters: React.FC<NotificationFiltersProps> = ({
  filters,
  setFilters,
  showFilters,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="البحث في العناوين والرسائل والوسوم..."
              value={filters.searchTerm}
              onChange={(e) => setFilters({ searchTerm: e.target.value })}
              className="pr-10 border-gray-200 focus:border-blue-400 focus:ring-blue-400"
            />
          </div>
        </div>

        <Select
          value={filters.type}
          onValueChange={(value) => setFilters({ type: value })}
        >
          <SelectTrigger className="border-gray-200 focus:border-blue-400">
            <SelectValue placeholder="جميع الأنواع" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الأنواع</SelectItem>
            <SelectItem value="info">معلومات</SelectItem>
            <SelectItem value="success">نجاح</SelectItem>
            <SelectItem value="warning">تحذير</SelectItem>
            <SelectItem value="error">خطأ</SelectItem>
            <SelectItem value="update">تحديث</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.priority}
          onValueChange={(value) => setFilters({ priority: value })}
        >
          <SelectTrigger className="border-gray-200 focus:border-blue-400">
            <SelectValue placeholder="جميع الأولويات" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الأولويات</SelectItem>
            <SelectItem value="low">منخفضة</SelectItem>
            <SelectItem value="medium">متوسطة</SelectItem>
            <SelectItem value="high">عالية</SelectItem>
            <SelectItem value="critical">حرجة</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              value={filters.status}
              onValueChange={(value) => setFilters({ status: value })}
            >
              <SelectTrigger className="border-gray-200 focus:border-blue-400">
                <SelectValue placeholder="جميع الحالات" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="active">نشط</SelectItem>
                <SelectItem value="read">مقروء</SelectItem>
                <SelectItem value="archived">مؤرشف</SelectItem>
                <SelectItem value="dismissed">مُتجاهل</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.category}
              onValueChange={(value) => setFilters({ category: value })}
            >
              <SelectTrigger className="border-gray-200 focus:border-blue-400">
                <SelectValue placeholder="جميع الفئات" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفئات</SelectItem>
                <SelectItem value="system">نظام</SelectItem>
                <SelectItem value="academic">أكاديمي</SelectItem>
                <SelectItem value="administrative">إداري</SelectItem>
                <SelectItem value="financial">مالي</SelectItem>
                <SelectItem value="technical">تقني</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.targetAudience}
              onValueChange={(value) => setFilters({ targetAudience: value })}
            >
              <SelectTrigger className="border-gray-200 focus:border-blue-400">
                <SelectValue placeholder="جميع الجمهور" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الجمهور</SelectItem>
                <SelectItem value="students">الطلاب</SelectItem>
                <SelectItem value="teachers">المعلمون</SelectItem>
                <SelectItem value="admins">المدراء</SelectItem>
                <SelectItem value="parents">أولياء الأمور</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
