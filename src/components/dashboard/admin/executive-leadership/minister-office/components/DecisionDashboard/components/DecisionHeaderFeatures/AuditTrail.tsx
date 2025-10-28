/**
 * مكون سجل التدقيق
 * يتتبع العمليات والتغييرات في النظام
 * مع عرض السجلات والأنشطة التاريخية
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { FileText, User, Clock, ExternalLink, Eye, Shield, Activity, AlertTriangle } from 'lucide-react'; // أيقونات من Lucide
import { useAuditTrail } from '../../hooks';
import { AuditTrailProps } from './types'; // أنواع البيانات

// نوع البيانات المحسن لسجل التدقيق
interface EnhancedAuditLog {
  id: string;
  action: string;
  user: string;
  userRole?: string;
  timestamp: string;
  details: string;
  entityType?: string;
  entityId?: string;
  ipAddress?: string;
  userAgent?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  category?: 'user_action' | 'system' | 'security' | 'data_change' | 'access';
  metadata?: Record<string, any>;
}

/**
 * مكون سجل التدقيق
 * @param props - خصائص المكون
 * @returns عنصر JSX لسجل التدقيق
 */
const AuditTrail: React.FC<AuditTrailProps> = ({
  recentAudits = [],
  onOpenAuditTrail,
  className = '',
  isLoading = false,
  error = null
}) => {
  // استخدام خطاف سجل التدقيق
  const {
    recentAudits: realAuditData,
    stats,
    isLoading: auditLoading,
    error: auditError
  } = useAuditTrail();

  // استخدام البيانات الحقيقية إذا كانت متاحة، وإلا استخدام البيانات الممررة
  const displayData = realAuditData.length > 0 ? realAuditData : recentAudits;
  const displayLoading = auditLoading || isLoading;
  const displayError = auditError || error;

  // دالة للتحقق من نوع البيانات المحسنة
  const isEnhancedData = (audit: any): audit is EnhancedAuditLog => {
    return audit && (audit.severity || audit.category || audit.userRole || audit.metadata);
  };
  // دالة الحصول على أيقونة النشاط
  const getActivityIcon = (action: string) => {
    if (action.includes('إنشاء') || action.includes('create')) return '📝';
    if (action.includes('تحديث') || action.includes('update')) return '✏️';
    if (action.includes('حذف') || action.includes('delete')) return '🗑️';
    if (action.includes('اعتماد') || action.includes('approve')) return '✅';
    if (action.includes('رفض') || action.includes('reject')) return '❌';
    if (action.includes('تسجيل دخول') || action.includes('login')) return '🔐';
    if (action.includes('تصدير') || action.includes('export')) return '📤';
    if (action.includes('عرض') || action.includes('view')) return '👁️';
    return '📋';
  };

  // دالة الحصول على لون النشاط
  const getActivityColor = (action: string, severity: string = 'low') => {
    const severityColors = {
      critical: 'text-red-700 bg-red-100 border-red-200',
      high: 'text-red-600 bg-red-100 border-red-200',
      medium: 'text-blue-600 bg-blue-100 border-blue-200',
      low: 'text-green-600 bg-green-100 border-green-200'
    };

    const colorClass = severityColors[severity as keyof typeof severityColors] || severityColors.low;
    return colorClass;
  };

  // دالة الحصول على أيقونة الخطورة
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'medium':
        return <Activity className="w-4 h-4 text-blue-600" />;
      case 'low':
        return <Shield className="w-4 h-4 text-green-600" />;
      default:
        return <Shield className="w-4 h-4 text-gray-600" />;
    }
  };

  // دالة تنسيق التاريخ والوقت
  const formatDateTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'منذ أقل من ساعة';
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;

    return date.toLocaleDateString('ar-SA', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // دالة اختصار النص الطويل
  const truncateText = (text: string, maxLength: number = 30) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">سجل التدقيق</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenAuditTrail}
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

      {/* قائمة السجلات */}
      {!displayLoading && !displayError && (
        <div className="space-y-3">
          {displayData.length > 0 ? (
            <>
              {displayData.slice(0, 4).map((audit, index) => (
                <motion.div
                  key={audit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer border"
                  onClick={() => onOpenAuditTrail?.()}
                >
                  {/* أيقونة النشاط ومستوى الخطورة */}
                  <div className="flex flex-col items-center gap-1">
                    <div className={`p-2 rounded-lg border ${getActivityColor(audit.action, isEnhancedData(audit) ? audit.severity : 'low')}`}>
                      <span className="text-sm">{getActivityIcon(audit.action)}</span>
                    </div>
                    {isEnhancedData(audit) && getSeverityIcon(audit.severity || 'low')}
                  </div>

                  {/* تفاصيل السجل */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {audit.action}
                      </span>
                      <span className="text-xs text-gray-500">
                        بواسطة {audit.user}
                      </span>
                    </div>

                    {audit.details && (
                      <p className="text-xs text-gray-600 mb-2">
                        {truncateText(audit.details)}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{formatDateTime(audit.timestamp)}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="px-2 py-1 bg-gray-200 rounded-full">
                          {isEnhancedData(audit) ? (audit.entityType || 'غير محدد') : 'قرار'}
                        </span>
                        {isEnhancedData(audit) && audit.category && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                            {audit.category.replace('_', ' ')}
                          </span>
                        )}
                      </div>
                    </div>

                    {isEnhancedData(audit) && audit.metadata && Object.keys(audit.metadata).length > 0 && (
                      <div className="mt-2 text-xs text-gray-500">
                        <span className="font-medium">معلومات إضافية:</span>
                        <span className="ml-1">
                          {Object.entries(audit.metadata).map(([key, value], idx: number) => (
                            <span key={key} className="mr-2">
                              {key}: {String(value)}
                              {idx < Object.keys(audit.metadata!).length - 1 ? ', ' : ''}
                            </span>
                          ))}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* زر عرض التفاصيل */}
                  <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {displayData.length > 4 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenAuditTrail}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200"
                >
                  عرض جميع السجلات ({displayData.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود سجلات */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا توجد سجلات تدقيق</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenAuditTrail}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Eye className="w-4 h-4" />
                فتح سجل التدقيق
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* إحصائيات سريعة محسنة */}
      <div className="pt-3 border-t border-gray-100">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-semibold text-blue-700">
              {stats?.todayLogs || displayData.filter(a => {
                const today = new Date().toDateString();
                return new Date(a.timestamp).toDateString() === today;
              }).length}
            </div>
            <div className="text-xs text-blue-600">اليوم</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-semibold text-green-700">
              {stats?.uniqueUsers || new Set(displayData.map(a => a.user)).size}
            </div>
            <div className="text-xs text-green-600">مستخدم نشط</div>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="text-lg font-semibold text-orange-700">
              {stats?.criticalEvents || displayData.filter((a: any) => 
                isEnhancedData(a) && (a.severity === 'critical' || a.severity === 'high')
              ).length}
            </div>
            <div className="text-xs text-orange-600">أحداث مهمة</div>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="text-lg font-semibold text-purple-700">
              {displayData.length}
            </div>
            <div className="text-xs text-purple-600">إجمالي السجلات</div>
          </div>
        </div>

        {/* أكثر العمليات تكراراً */}
        {stats?.topActions && stats.topActions.length > 0 && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <div className="text-xs font-medium text-gray-700 mb-2">أكثر العمليات:</div>
            <div className="flex flex-wrap gap-2">
              {stats.topActions.slice(0, 3).map((action: any, idx: number) => (
                <span
                  key={action.action}
                  className="px-2 py-1 bg-white text-xs rounded-full border"
                >
                  {action.action} ({action.count})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditTrail;
