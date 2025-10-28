/**
 * مكون إدارة سير العمل
 * يدير العمليات والمسارات الآلية للقرارات
 * مع تتبع التقدم والحالات المختلفة
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { GitBranch, Play, Pause, CheckCircle, ExternalLink, Clock } from 'lucide-react'; // أيقونات من Lucide
import { WorkflowManagerProps } from './types'; // أنواع البيانات

/**
 * مكون إدارة سير العمل
 * @param props - خصائص المكون
 * @returns عنصر JSX لإدارة سير العمل
 */
const WorkflowManager: React.FC<WorkflowManagerProps> = ({
  activeWorkflows = [],
  onOpenWorkflowManager,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على أيقونة الحالة
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="w-4 h-4 text-green-600" />;
      case 'paused': return <Pause className="w-4 h-4 text-yellow-600" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  // دالة الحصول على لون الحالة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'paused': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // دالة الحصول على نص الحالة
  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'نشط';
      case 'paused': return 'متوقف';
      case 'completed': return 'مكتمل';
      default: return 'غير معروف';
    }
  };

  // دالة الحصول على لون شريط التقدم
  const getProgressBarColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">إدارة سير العمل</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenWorkflowManager}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </motion.button>
      </div>

      {/* حالة الخطأ */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-red-50 border border-red-200 rounded-lg"
        >
          <p className="text-sm text-red-700">⚠️ {error}</p>
        </motion.div>
      )}

      {/* حالة التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="mr-2 text-sm text-gray-600">جاري التحميل...</span>
        </div>
      )}

      {/* قائمة العمليات */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {activeWorkflows.length > 0 ? (
            <>
              {activeWorkflows.slice(0, 3).map((workflow, index) => (
                <motion.div
                  key={workflow.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onOpenWorkflowManager?.()}
                >
                  {/* رأس سير العمل */}
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">
                      {workflow.name}
                    </h4>
                    <div className={`px-2 py-1 rounded-full ${getStatusColor(workflow.status)} flex items-center gap-1`}>
                      {getStatusIcon(workflow.status)}
                      <span className="text-xs">
                        {getStatusText(workflow.status)}
                      </span>
                    </div>
                  </div>

                  {/* شريط التقدم */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${workflow.progress}%` }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                      className={`h-2 rounded-full ${getProgressBarColor(workflow.progress)}`}
                    />
                  </div>

                  {/* تفاصيل التقدم */}
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">
                      {workflow.progress}% مكتمل
                    </span>
                    <span className="text-xs text-gray-500">
                      {workflow.status === 'active' ? 'قيد التنفيذ' :
                       workflow.status === 'paused' ? 'في انتظار' : 'تم الانتهاء'}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {activeWorkflows.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenWorkflowManager}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع العمليات ({activeWorkflows.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود عمليات */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <GitBranch className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد عمليات نشطة</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenWorkflowManager}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                إنشاء سير عمل
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات سريعة */}
      <div className="pt-3 border-t border-gray-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {activeWorkflows.length}
            </div>
            <div className="text-xs text-gray-600">عملية نشطة</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {activeWorkflows.filter(w => w.status === 'active').length}
            </div>
            <div className="text-xs text-gray-600">قيد التنفيذ</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {activeWorkflows.length > 0
                ? Math.round(activeWorkflows.reduce((sum, w) => sum + w.progress, 0) / activeWorkflows.length)
                : 0}%
            </div>
            <div className="text-xs text-gray-600">متوسط التقدم</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowManager;
