/**
 * مكون إدارة الوثائق
 * يعرض حالة الوثائق المرفقة بالقرارات
 * مع إمكانيات إدارة وتنظيم الوثائق
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { FileText, FolderOpen, AlertTriangle } from 'lucide-react'; // أيقونات من Lucide
import { DocumentManagerProps } from './types'; // أنواع البيانات

/**
 * مكون إدارة الوثائق
 */
const DocumentManager: React.FC<DocumentManagerProps> = ({
  attachedDocuments,
  pendingDocuments,
  onOpenDocumentManager,
  className = '',
  isLoading = false,
  error = null
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`space-y-4 ${className}`}
    >
      {/* رأس إدارة الوثائق */}
      <div className="flex items-center gap-2 mb-3">
        <FileText className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">إدارة الوثائق</h4>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* إحصائيات الوثائق */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4 text-green-600" />
            <span className="text-xs font-medium text-green-700">مرفقة</span>
          </div>
          <p className="text-lg font-bold text-green-900">{attachedDocuments}</p>
        </div>

        <div className={`border rounded-lg p-3 ${
          pendingDocuments > 0
            ? 'bg-yellow-50 border-yellow-200'
            : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center gap-2 mb-1">
            {pendingDocuments > 0 ? (
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
            ) : (
              <FolderOpen className="w-4 h-4 text-gray-600" />
            )}
            <span className={`text-xs font-medium ${
              pendingDocuments > 0 ? 'text-yellow-700' : 'text-gray-600'
            }`}>
              معلقة
            </span>
          </div>
          <p className={`text-lg font-bold ${
            pendingDocuments > 0 ? 'text-yellow-900' : 'text-gray-900'
          }`}>
            {pendingDocuments}
          </p>
        </div>
      </div>

      {/* حالة الوثائق */}
      <div className="bg-white border border-gray-200 rounded-lg p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">
              حالة الوثائق
            </p>
            <p className="text-xs text-gray-500">
              {attachedDocuments + pendingDocuments} وثيقة إجمالي
            </p>
          </div>
          <button
            onClick={onOpenDocumentManager}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            إدارة الوثائق
          </button>
        </div>
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث الوثائق...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default DocumentManager;
