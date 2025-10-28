/**
 * مكون مركز التعاون
 * يعرض حالة أعضاء الفريق والتواصل
 * مع إمكانيات الدردشة والتعاون الفوري
 */

import React from 'react'; // مكتبة React
import { motion } from 'framer-motion'; // مكتبة الحركات المتقدمة
import { Users, MessageCircle, User } from 'lucide-react'; // أيقونات من Lucide
import { CollaborationHubProps } from './types'; // أنواع البيانات

/**
 * مكون مركز التعاون
 */
const CollaborationHub: React.FC<CollaborationHubProps> = ({
  activeTeamMembers,
  unreadMessages,
  onOpenChat,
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
      {/* رأس مركز التعاون */}
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-4 h-4 text-gray-600" />
        <h4 className="font-medium text-gray-900">مركز التعاون</h4>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
          {activeTeamMembers.filter(m => m.status === 'online').length} نشط
        </span>
      </div>

      {/* عرض رسالة الخطأ إذا وُجدت */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* أعضاء الفريق النشطين */}
      <div className="space-y-2">
        {activeTeamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                member.status === 'online' ? 'bg-green-500' :
                member.status === 'busy' ? 'bg-red-500' : 'bg-gray-400'
              }`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{member.name}</p>
              <p className="text-xs text-gray-500">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* مركز الرسائل */}
      <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              الرسائل
            </span>
            {unreadMessages > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                {unreadMessages}
              </span>
            )}
          </div>
          <button
            onClick={onOpenChat}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            فتح الدردشة
          </button>
        </div>
      </div>

      {/* مؤشر التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحديث بيانات الفريق...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CollaborationHub;
