/**
 * مكون البحث والفلترة
 * يوفر إمكانيات بحث متقدمة وفلترة للقرارات
 * مع واجهة سهلة الاستخدام ونتائج فورية
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Search, Filter, X } from 'lucide-react'; // أيقونات من Lucide
import { SearchFilterProps } from './types'; // أنواع البيانات

/**
 * مكون البحث والفلترة
 */
const SearchFilter: React.FC<SearchFilterProps> = ({
  searchQuery,
  activeFilters,
  onSearchChange,
  onFiltersChange,
  className = '',
  isLoading = false,
  error = null
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-3 ${className}`}
    >
      {/* رأس البحث والفلترة */}
      <div className="flex items-center gap-2 mb-3">
        <Search className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">البحث والفلترة</h4>
        {Object.keys(activeFilters).length > 0 && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
            {Object.keys(activeFilters).length} فلتر نشط
          </span>
        )}
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* حقل البحث */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="البحث في القرارات..."
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* الفلاتر النشطة */}
      {Object.keys(activeFilters).length > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(activeFilters).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              <span>{key}: {String(value)}</span>
              <button
                onClick={() => onFiltersChange({ ...activeFilters, [key]: undefined })}
                className="hover:bg-blue-200 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button
            onClick={() => onFiltersChange({})}
            className="text-xs text-gray-600 hover:text-gray-800 underline"
          >
            مسح جميع الفلاتر
          </button>
        </div>
      )}

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري البحث...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SearchFilter;
