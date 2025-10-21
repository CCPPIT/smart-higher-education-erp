import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Activity, MoreVertical, Eye, Edit, Clock, Trash2, User, Building2, Users, ExternalLink, ArrowRight, AlertTriangle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ActivityItem } from './types';
import {
  getActivityIcon,
  getStatusColor,
  getPriorityColor,
  getRiskColor,
  getConfidentialityColor,
  getRiskIcon,
  getConfidentialityIcon,
  getRelativeTime,
  getProgressIndicator
} from './utils';
import { toast } from 'sonner';

interface ActivityListProps {
  activities: ActivityItem[];
  onViewActivity: (activity: ActivityItem) => void;
  onEditActivity: (activity: ActivityItem) => void;
  onDeleteActivity: (activityId: string) => void;
  showActions?: boolean;
  compact?: boolean;
}

export const ActivityList: React.FC<ActivityListProps> = ({
  activities,
  onViewActivity,
  onEditActivity,
  onDeleteActivity,
  showActions = true,
  compact = false
}) => {
  return (
    <div className={`space-y-3 ${compact ? 'max-h-80' : 'max-h-96'} overflow-y-auto`}>
      <AnimatePresence>
        {activities.length > 0 ? (
          activities.map((activity, index) => {
            const ActivityIcon = getActivityIcon(activity.type);
            const relativeTime = activity.dueDate ? getRelativeTime(activity.dueDate) : null;

            return (
              <motion.div
                key={activity.id || `${activity.type}-${index}`}
                className={`group relative p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer
                  ${activity.status === 'urgent' ? 'bg-red-50 border-red-200' :
                    activity.status === 'overdue' ? 'bg-red-100 border-red-300 ring-2 ring-red-200' :
                    activity.status === 'in-progress' ? 'bg-blue-50 border-blue-200' :
                    activity.status === 'completed' ? 'bg-green-50 border-green-200' :
                    'bg-gray-50 border-gray-100'}
                  hover:shadow-md
                `}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => onViewActivity(activity)}
              >
                {/* مؤشر الحالة العاجلة */}
                {activity.status === 'urgent' && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                )}

                {/* مؤشر المهام المتأخرة */}
                {activity.status === 'overdue' && (
                  <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                )}

                <div className="flex items-start gap-3">
                  {/* أيقونة النشاط - متجاوبة */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getStatusColor(activity.status)}`}>
                    <ActivityIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* العنوان والشارات - متجاوبة */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-1 line-clamp-1">
                          {activity.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                          <Badge className={`text-xs ${getPriorityColor(activity.priority)}`}>
                            {activity.priority}
                          </Badge>

                          {activity.riskLevel && (
                            <Badge className={`text-xs ${getRiskColor(activity.riskLevel)}`}>
                              {React.createElement(getRiskIcon(activity.riskLevel), { className: "w-3 h-3 mr-1" })}
                              <span className="hidden sm:inline">
                                {activity.riskLevel === 'critical' ? 'مخاطر حرجة' :
                                 activity.riskLevel === 'high' ? 'مخاطر عالية' :
                                 activity.riskLevel === 'medium' ? 'مخاطر متوسطة' : 'مخاطر منخفضة'}
                              </span>
                              <span className="sm:hidden">
                                {activity.riskLevel === 'critical' ? 'حرج' :
                                 activity.riskLevel === 'high' ? 'عالي' :
                                 activity.riskLevel === 'medium' ? 'متوسط' : 'منخفض'}
                              </span>
                            </Badge>
                          )}

                          {activity.confidentiality && (
                            <Badge className={`text-xs ${getConfidentialityColor(activity.confidentiality)}`}>
                              {React.createElement(getConfidentialityIcon(activity.confidentiality), { className: "w-3 h-3 mr-1" })}
                              <span className="hidden sm:inline">
                                {activity.confidentiality === 'restricted' ? 'مقيد الوصول' :
                                 activity.confidentiality === 'confidential' ? 'سري' :
                                 activity.confidentiality === 'internal' ? 'داخلي' : 'عام'}
                              </span>
                              <span className="sm:hidden">
                                {activity.confidentiality === 'restricted' ? 'مقيد' :
                                 activity.confidentiality === 'confidential' ? 'سري' :
                                 activity.confidentiality === 'internal' ? 'داخلي' : 'عام'}
                              </span>
                            </Badge>
                          )}

                          {activity.isRecurring && (
                            <Badge variant="outline" className="text-xs">
                              <Calendar className="w-3 h-3 mr-1" />
                              متكرر
                            </Badge>
                          )}

                          {activity.tags && activity.tags.length > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              {activity.tags[0]}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* قائمة الإجراءات - مخفية على الموبايل */}
                      {showActions && (
                        <div className="hidden sm:block">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={(e) => {
                                e.stopPropagation();
                                onViewActivity(activity);
                              }}>
                                <Eye className="w-4 h-4 mr-2" />
                                عرض التفاصيل
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={(e) => {
                                e.stopPropagation();
                                onEditActivity(activity);
                              }}>
                                <Edit className="w-4 h-4 mr-2" />
                                تعديل
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-red-600"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onDeleteActivity(activity.id!);
                                }}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                حذف
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      )}
                    </div>

                    {/* معلومات التاريخ والوقت - متجاوبة */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 flex-shrink-0" />
                        <span className={activity.status === 'overdue' ? 'text-red-600 font-medium' : ''}>
                          {activity.time}
                        </span>
                      </div>

                      {activity.dueDate && (
                        <div className="flex items-center gap-1">
                          <span className={relativeTime?.urgent ? 'text-red-600 font-medium' : ''}>
                            {relativeTime?.text}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{activity.assignee || 'غير محدد'}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <Building2 className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{activity.department || 'غير محدد'}</span>
                      </div>

                      {activity.assignedBy && (
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">من: {activity.assignedBy}</span>
                        </div>
                      )}

                      {activity.isRecurring && activity.recurringPattern && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{activity.recurringPattern}</span>
                        </div>
                      )}
                    </div>

                    {/* مؤشر التقدم - متجاوب */}
                    {activity.progress !== undefined && activity.progress > 0 && (
                      <div className="mb-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-500">التقدم</span>
                          <span className="text-xs font-medium text-gray-700">{activity.progress}%</span>
                        </div>
                        {getProgressIndicator(activity.progress)}
                      </div>
                    )}

                    {/* الوصف - متجاوب */}
                    {activity.description && (
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {activity.description}
                      </p>
                    )}

                    {/* معلومات إضافية - متجاوبة */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-gray-500">
                        {activity.attachments && activity.attachments > 0 && (
                          <span className="flex items-center gap-1">
                            <ExternalLink className="w-3 h-3" />
                            <span className="hidden sm:inline">{activity.attachments} مرفق</span>
                            <span className="sm:hidden">{activity.attachments}</span>
                          </span>
                        )}

                        {activity.comments && activity.comments > 0 && (
                          <span className="flex items-center gap-1">
                            <Activity className="w-3 h-3" />
                            <span className="hidden sm:inline">{activity.comments} تعليق</span>
                            <span className="sm:hidden">{activity.comments}</span>
                          </span>
                        )}

                        {activity.estimatedHours && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="hidden sm:inline">مقدر: {activity.estimatedHours}ساعة</span>
                            <span className="sm:hidden">{activity.estimatedHours}س</span>
                          </span>
                        )}

                        {activity.actualHours && activity.estimatedHours && (
                          <span className="flex items-center gap-1">
                            <span className={`font-medium ${
                              activity.actualHours > activity.estimatedHours ? 'text-red-600' : 'text-green-600'
                            }`}>
                              فعلي: {activity.actualHours}س
                            </span>
                          </span>
                        )}

                        {/* روابط ذات صلة */}
                        {activity.relatedItems && activity.relatedItems.length > 0 && (
                          <span className="flex items-center gap-1">
                            <ArrowRight className="w-3 h-3" />
                            <span className="hidden sm:inline">
                              مرتبط بـ {activity.relatedItems.length} عنصر
                            </span>
                            <span className="sm:hidden">
                              {activity.relatedItems.length} رابط
                            </span>
                          </span>
                        )}
                      </div>

                      {/* أزرار الإجراءات السريعة - متجاوبة */}
                      <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 px-2 text-xs text-blue-600 hover:text-blue-800"
                              onClick={(e) => {
                                e.stopPropagation();
                                onViewActivity(activity);
                              }}
                            >
                              <Eye className="w-3 h-3" />
                              <span className="sr-only">عرض التفاصيل</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>عرض التفاصيل</TooltipContent>
                        </Tooltip>

                        {activity.status === 'urgent' && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2 text-xs text-red-600 hover:text-red-800"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toast.warning('هذا النشاط يتطلب اهتمام فوري!');
                                }}
                              >
                                <AlertTriangle className="w-3 h-3" />
                                <span className="sr-only">تنبيه عاجل</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>تنبيه عاجل</TooltipContent>
                          </Tooltip>
                        )}

                        {activity.status === 'overdue' && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2 text-xs text-red-700 hover:text-red-900"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toast.error('هذا النشاط متأخر عن موعده!');
                                }}
                              >
                                <AlertCircle className="w-3 h-3" />
                                <span className="sr-only">متأخر</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>متأخر عن الموعد</TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        ) : (
          <motion.div
            className="text-center py-6 sm:py-8 text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Calendar className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-gray-300" />
            <p className="text-sm sm:text-base font-medium">لا توجد أنشطة حديثة</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 px-4">
              يمكنك إضافة نشاط جديد من خلال الزر أعلاه
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
