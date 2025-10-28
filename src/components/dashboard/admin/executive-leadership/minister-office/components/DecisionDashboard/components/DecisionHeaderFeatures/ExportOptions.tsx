/**
 * مكون خيارات التصدير
 * يوفر خيارات متعددة لتصدير بيانات القرارات
 * بتنسيقات مختلفة مثل PDF وExcel وCSV
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Download, FileText, FileSpreadsheet, File } from 'lucide-react'; // أيقونات من Lucide
import { ExportOptionsProps } from './types'; // أنواع البيانات

/**
 * مكون خيارات التصدير
 */
const ExportOptions: React.FC<ExportOptionsProps> = ({
  supportedFormats,
  onExport,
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
      {/* رأس خيارات التصدير */}
      <div className="flex items-center gap-2 mb-3">
        <Download className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">خيارات التصدير</h4>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* قائمة خيارات التصدير */}
      <div className="space-y-2">
        {supportedFormats.map((format, index) => (
          <motion.button
            key={format.format}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onExport(format.format)}
            disabled={isLoading}
            className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex-shrink-0">
              {format.icon}
            </div>
            <div className="text-left flex-1">
              <p className="font-medium text-sm text-gray-900">
                {format.label}
              </p>
              <p className="text-xs text-gray-500">
                تصدير بتنسيق {format.format.toUpperCase()}
              </p>
            </div>
            <Download className="w-4 h-4 text-gray-400" />
          </motion.button>
        ))}
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري التصدير...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ExportOptions;
