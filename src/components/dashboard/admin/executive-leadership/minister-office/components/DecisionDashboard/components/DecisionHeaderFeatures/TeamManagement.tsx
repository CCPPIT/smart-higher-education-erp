/**
 * مكون إدارة الفريق
 * يدير أعضاء الفريق المكلفين بالقرارات
 * مع تتبع الأحمال والمهام المخصصة
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Users, UserPlus, AlertTriangle, ExternalLink } from 'lucide-react'; // أيقونات من Lucide
import { TeamManagementProps } from './types'; // أنواع البيانات

/**
 * مكون إدارة الفريق
 * @param props - خصائص المكون
 * @returns عنصر JSX لإدارة الفريق
 */
const TeamManagement: React.FC<TeamManagementProps> = ({
  assignedTeamMembers = [],
  onOpenTeamManager,
  className = '',
  isLoading = false,
  error = null
}) => {
  // دالة الحصول على لون حالة العضو
  const getStatusColor = (workload: number) => {
    if (workload >= 90) return 'text-red-600 bg-red-100';
    if (workload >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  // دالة الحصول على نص الحالة
  const getStatusText = (workload: number) => {
    if (workload >= 90) return 'محمل جداً';
    if (workload >= 70) return 'مشغول';
    if (workload >= 40) return 'متوازن';
    return 'متاح';
  };

  // دالة الحصول على لون شريط التحميل
  const getWorkloadBarColor = (workload: number) => {
    if (workload >= 90) return 'bg-red-500';
    if (workload >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-gray-900">أعضاء الفريق</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenTeamManager}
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

      {/* قائمة أعضاء الفريق */}
      {!isLoading && !error && (
        <div className="space-y-3">
          {assignedTeamMembers.length > 0 ? (
            <>
              {assignedTeamMembers.slice(0, 3).map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {/* أفاتار العضو */}
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                    {member.name.charAt(0)}
                  </div>

                  {/* معلومات العضو */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-gray-900 truncate">
                        {member.name}
                      </h4>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(member.workload)}`}>
                        {getStatusText(member.workload)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{member.role}</p>

                    {/* شريط التحميل */}
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${member.workload}%` }}
                        transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                        className={`h-1.5 rounded-full ${getWorkloadBarColor(member.workload)}`}
                      />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-gray-500">
                        {member.workload}% من الحمل
                      </span>
                      {member.workload >= 90 && (
                        <AlertTriangle className="w-3 h-3 text-red-500" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* زر عرض المزيد */}
              {assignedTeamMembers.length > 3 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenTeamManager}
                  className="w-full p-3 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  عرض جميع الأعضاء ({assignedTeamMembers.length})
                </motion.button>
              )}
            </>
          ) : (
            /* حالة عدم وجود أعضاء */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 text-gray-500"
            >
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm mb-3">لا يوجد أعضاء مكلفين</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenTeamManager}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                إضافة عضو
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
              {assignedTeamMembers.length}
            </div>
            <div className="text-xs text-gray-600">عضو</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {assignedTeamMembers.filter(m => m.workload >= 70).length}
            </div>
            <div className="text-xs text-gray-600">مشغول</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {assignedTeamMembers.length > 0
                ? Math.round(assignedTeamMembers.reduce((sum, m) => sum + m.workload, 0) / assignedTeamMembers.length)
                : 0}%
            </div>
            <div className="text-xs text-gray-600">متوسط الحمل</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamManagement;
