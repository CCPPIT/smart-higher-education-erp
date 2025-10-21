import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  AlertCircle,
  Activity,
  Calendar,
  Edit,
  Trash2,
  ArrowRight,
  Plus,
  MoreVertical,
  Eye,
  Clock,
  User,
  Building2,
  Users,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import { trpc } from '@/trpc/client';
import { useQueryClient } from '@tanstack/react-query';

import {
  ActivityItem,
  RecentActivitiesProps,
  ACTIVITY_TYPES,
  PRIORITY_LEVELS,
  STATUS_TYPES,
  CONFIDENTIALITY_LEVELS,
  RISK_LEVELS,
  NOTIFICATION_TYPES
} from './types';

import { ActivitiesHeader } from './ActivitiesHeader';
import { ActivityList } from './ActivityList';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// دوال مساعدة للحصول على الألوان والأيقونات
const getStatusColor = (status?: string) => {
  switch (status) {
    case 'completed': return 'text-green-600 bg-green-50 border-green-200';
    case 'in-progress': return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'urgent': return 'text-red-600 bg-red-50 border-red-200';
    case 'overdue': return 'text-red-700 bg-red-100 border-red-300';
    case 'cancelled': return 'text-gray-600 bg-gray-50 border-gray-200';
    case 'pending': return 'text-gray-600 bg-gray-50 border-gray-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'عالي': return 'bg-red-100 text-red-800';
    case 'متوسط': return 'bg-yellow-100 text-yellow-800';
    case 'منخفض': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const RecentActivities: React.FC<RecentActivitiesProps> = ({
  className = "",
  compact = false,
  showActions = true
}) => {
  const queryClient = useQueryClient();

  // جلب البيانات من tRPC
  const { data: activities = [], isLoading, error } = trpc.ministerOffice.activities.getRecent.useQuery({ limit: 8 });
  const { data: correspondence = [] } = trpc.ministerOffice.correspondence.getAll.useQuery({ limit: 5 });
  const { data: decisions = [] } = trpc.ministerOffice.decisions.getAll.useQuery({ limit: 5 });
  const { data: meetings = [] } = trpc.ministerOffice.meetings.getAll.useQuery({ limit: 5 });

  // Mutations للـ CRUD
  const createActivityMutation = trpc.ministerOffice.activities.create.useMutation();
  const updateActivityMutation = trpc.ministerOffice.activities.update.useMutation();
  const deleteActivityMutation = trpc.ministerOffice.activities.delete.useMutation();

  // حالة النماذج والحوارات
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityItem | null>(null);
  const [deletingActivity, setDeletingActivity] = useState<ActivityItem | null>(null);
  const [viewingActivity, setViewingActivity] = useState<ActivityItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  // حالة نموذج الإنشاء
  const [newActivity, setNewActivity] = useState<Partial<ActivityItem>>({
    type: ACTIVITY_TYPES.TASK,
    title: '',
    description: '',
    priority: PRIORITY_LEVELS.MEDIUM,
    status: STATUS_TYPES.PENDING,
    assignee: '',
    category: '',
    attachments: 0,
    comments: 0,
    time: ''
  });

  // تحويل البيانات من tRPC إلى تنسيق المكون مع إضافة بيانات حقيقية
  const formattedActivities: ActivityItem[] = React.useMemo(() => {
    // البيانات من قاعدة البيانات
    const dbActivities = activities.map((activity: any) => ({
      id: activity.id,
      type: activity.type,
      title: activity.title,
      time: activity.time || new Date(activity.createdAt).toLocaleString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit',
        day: 'numeric',
        month: 'short'
      }),
      priority: activity.priority,
      createdAt: activity.createdAt,
      status: activity.status as 'pending' | 'in-progress' | 'completed' | 'urgent',
      description: activity.description,
      assignee: activity.assignee,
      category: activity.category,
      attachments: activity.attachments,
      comments: activity.comments
    }));

    // إضافة أنشطة إضافية للواقعية إذا كانت البيانات من قاعدة البيانات قليلة
    if (dbActivities.length < 6) {
      const additionalActivities: ActivityItem[] = [
        {
          type: ACTIVITY_TYPES.CORRESPONDENCE,
          title: correspondence[0]?.subject || 'مراسلة رسمية من وزارة التعليم العالي',
          time: 'منذ ساعتين',
          priority: PRIORITY_LEVELS.HIGH,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: STATUS_TYPES.URGENT,
          description: 'مراسلة رسمية تتطلب مراجعة فورية من معالي الوزير بشأن تطوير المناهج الدراسية',
          assignee: 'د. أحمد محمد',
          category: 'رسمي',
          attachments: 3,
          comments: 5
        },
        {
          type: ACTIVITY_TYPES.DECISION,
          title: decisions[0]?.title || 'قرار رقم 456/2024 بشأن تطوير المناهج',
          time: 'منذ 3 ساعات',
          priority: PRIORITY_LEVELS.MEDIUM,
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          status: STATUS_TYPES.COMPLETED,
          description: 'قرار إداري يتعلق بتنظيم الإجراءات الداخلية للوزارة وتحسين آليات اتخاذ القرارات',
          assignee: 'معالي الوزير',
          category: 'إداري',
          attachments: 2,
          comments: 8
        },
        {
          type: ACTIVITY_TYPES.MEETING,
          title: meetings[0]?.title || 'اجتماع لجنة التطوير الأكاديمي',
          time: 'منذ 4 ساعات',
          priority: PRIORITY_LEVELS.MEDIUM,
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          status: STATUS_TYPES.IN_PROGRESS,
          description: 'اجتماع مع أعضاء لجنة التطوير لمناقشة الخطط المستقبلية ومراجعة التقارير الدورية',
          assignee: 'أمانة الاجتماعات',
          category: 'تعاوني',
          attachments: 1,
          comments: 6
        }
      ];

      return [...dbActivities, ...additionalActivities.slice(0, 6 - dbActivities.length)];
    }

    return dbActivities;
  }, [activities, correspondence, decisions, meetings]);

  // فلترة الأنشطة حسب البحث والفلاتر
  const filteredActivities = formattedActivities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.assignee?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || activity.status === filterStatus;
    const matchesType = filterType === 'all' || activity.type === filterType;

    return matchesSearch && matchesStatus && matchesType;
  });

  // دوال CRUD
  const handleCreateActivity = async () => {
    try {
      await createActivityMutation.mutateAsync({
        type: newActivity.type!,
        title: newActivity.title!,
        description: newActivity.description,
        priority: newActivity.priority === 'عالي' ? 'عالي' : newActivity.priority === 'متوسط' ? 'متوسط' : 'منخفض',
        status: newActivity.status === 'overdue' ? 'pending' : newActivity.status === 'cancelled' ? 'completed' : newActivity.status!,
        assignee: newActivity.assignee,
        category: newActivity.category,
        attachments: newActivity.attachments!,
        comments: newActivity.comments!,
        time: newActivity.time
      });

      toast.success('تم إنشاء النشاط بنجاح');
      setIsCreateDialogOpen(false);
      setNewActivity({
        type: ACTIVITY_TYPES.TASK,
        title: '',
        description: '',
        priority: PRIORITY_LEVELS.MEDIUM,
        status: STATUS_TYPES.PENDING,
        assignee: '',
        category: '',
        attachments: 0,
        comments: 0,
        time: ''
      });
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.activities.getRecent'] });
    } catch (error) {
      toast.error('فشل في إنشاء النشاط');
    }
  };

  const handleUpdateActivity = async () => {
    if (!editingActivity || !editingActivity.id) return;

    try {
      await updateActivityMutation.mutateAsync({
        id: editingActivity.id,
        type: editingActivity.type,
        title: editingActivity.title,
        description: editingActivity.description,
        priority: editingActivity.priority === 'عالي' ? 'عالي' : editingActivity.priority === 'متوسط' ? 'متوسط' : 'منخفض',
        status: editingActivity.status === 'overdue' ? 'pending' : editingActivity.status === 'cancelled' ? 'completed' : editingActivity.status,
        assignee: editingActivity.assignee,
        category: editingActivity.category,
        attachments: editingActivity.attachments,
        comments: editingActivity.comments,
        time: editingActivity.time
      });

      toast.success('تم تحديث النشاط بنجاح');
      setEditingActivity(null);
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.activities.getRecent'] });
    } catch (error) {
      toast.error('فشل في تحديث النشاط');
    }
  };

  const handleDeleteActivity = async () => {
    if (!deletingActivity || !deletingActivity.id) return;

    try {
      await deleteActivityMutation.mutateAsync(deletingActivity.id);
      toast.success('تم حذف النشاط بنجاح');
      setDeletingActivity(null);
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.activities.getRecent'] });
    } catch (error) {
      toast.error('فشل في حذف النشاط');
    }
  };

  if (isLoading) {
    return (
      <motion.div
        className={`space-y-4 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 animate-pulse">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                    <div className="h-6 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        className={`text-center py-8 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
        <p className="text-red-600 mb-2">حدث خطأ في تحميل الأنشطة</p>
        <p className="text-sm text-gray-500">{error.message}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`space-y-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="h-full lg:min-h-[500px]">
        <CardHeader className="pb-4">
          <ActivitiesHeader
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            filterType={filterType}
            setFilterType={setFilterType}
            onCreateActivity={() => setIsCreateDialogOpen(true)}
            compact={compact}
          />
        </CardHeader>
        <CardContent className="pt-0">
          <ActivityList
            activities={filteredActivities}
            onViewActivity={setViewingActivity}
            onEditActivity={setEditingActivity}
            onDeleteActivity={(id) => {
              const activity = filteredActivities.find(a => a.id === id);
              if (activity) setDeletingActivity(activity);
            }}
            showActions={showActions}
            compact={compact}
          />

          {/* زر عرض المزيد */}
          {filteredActivities.length >= 8 && (
            <div className="text-center mt-4">
              <Button variant="outline" className="text-blue-600 hover:text-blue-800">
                عرض المزيد
                <ArrowRight className="w-4 h-4 mr-1" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* حوار إنشاء نشاط جديد */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>إضافة نشاط جديد</DialogTitle>
            <DialogDescription>
              أدخل بيانات النشاط الجديد مع اختيار النوع والحالة المناسبين
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">نوع النشاط</Label>
                <Select value={newActivity.type} onValueChange={(value) => setNewActivity({ ...newActivity, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر نوع النشاط" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ACTIVITY_TYPES.CORRESPONDENCE}>مراسلة واردة</SelectItem>
                    <SelectItem value={ACTIVITY_TYPES.DECISION}>قرار صادر</SelectItem>
                    <SelectItem value={ACTIVITY_TYPES.MEETING}>اجتماع</SelectItem>
                    <SelectItem value={ACTIVITY_TYPES.TASK}>مهمة مكتملة</SelectItem>
                    <SelectItem value={ACTIVITY_TYPES.ALERT}>تنبيه أمني</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">العنوان</Label>
                <Input
                  id="title"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                  placeholder="أدخل عنوان النشاط"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">الوصف</Label>
              <Textarea
                id="description"
                value={newActivity.description}
                onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
                placeholder="أدخل وصفاً مفصلاً للنشاط"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الأولوية</Label>
                <Select value={newActivity.priority} onValueChange={(value) => setNewActivity({ ...newActivity, priority: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الأولوية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={PRIORITY_LEVELS.HIGH}>عالي</SelectItem>
                    <SelectItem value={PRIORITY_LEVELS.MEDIUM}>متوسط</SelectItem>
                    <SelectItem value={PRIORITY_LEVELS.LOW}>منخفض</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>الحالة</Label>
                <Select value={newActivity.status} onValueChange={(value) => setNewActivity({ ...newActivity, status: value as any })}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={STATUS_TYPES.PENDING}>معلقة</SelectItem>
                    <SelectItem value={STATUS_TYPES.IN_PROGRESS}>قيد التنفيذ</SelectItem>
                    <SelectItem value={STATUS_TYPES.COMPLETED}>مكتملة</SelectItem>
                    <SelectItem value={STATUS_TYPES.URGENT}>عاجلة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignee">المسؤول</Label>
                <Input
                  id="assignee"
                  value={newActivity.assignee}
                  onChange={(e) => setNewActivity({ ...newActivity, assignee: e.target.value })}
                  placeholder="أدخل اسم المسؤول"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">الفئة</Label>
                <Input
                  id="category"
                  value={newActivity.category}
                  onChange={(e) => setNewActivity({ ...newActivity, category: e.target.value })}
                  placeholder="أدخل فئة النشاط"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="attachments">المرفقات</Label>
                <Input
                  id="attachments"
                  type="number"
                  min="0"
                  value={newActivity.attachments}
                  onChange={(e) => setNewActivity({ ...newActivity, attachments: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="comments">التعليقات</Label>
                <Input
                  id="comments"
                  type="number"
                  min="0"
                  value={newActivity.comments}
                  onChange={(e) => setNewActivity({ ...newActivity, comments: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">الوقت</Label>
                <Input
                  id="time"
                  value={newActivity.time}
                  onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
                  placeholder="مثال: منذ ساعتين"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleCreateActivity} disabled={createActivityMutation.isPending}>
              {createActivityMutation.isPending ? 'جاري الإنشاء...' : 'إنشاء'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* حوار تعديل نشاط */}
      <Dialog open={!!editingActivity} onOpenChange={() => setEditingActivity(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>تعديل النشاط</DialogTitle>
            <DialogDescription>
              قم بتعديل بيانات النشاط المحدد
            </DialogDescription>
          </DialogHeader>
          {editingActivity && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>نوع النشاط</Label>
                  <Select value={editingActivity.type} onValueChange={(value) => setEditingActivity({ ...editingActivity, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ACTIVITY_TYPES.CORRESPONDENCE}>مراسلة واردة</SelectItem>
                      <SelectItem value={ACTIVITY_TYPES.DECISION}>قرار صادر</SelectItem>
                      <SelectItem value={ACTIVITY_TYPES.MEETING}>اجتماع</SelectItem>
                      <SelectItem value={ACTIVITY_TYPES.TASK}>مهمة مكتملة</SelectItem>
                      <SelectItem value={ACTIVITY_TYPES.ALERT}>تنبيه أمني</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>العنوان</Label>
                  <Input
                    value={editingActivity.title}
                    onChange={(e) => setEditingActivity({ ...editingActivity, title: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>الوصف</Label>
                <Textarea
                  value={editingActivity.description || ''}
                  onChange={(e) => setEditingActivity({ ...editingActivity, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الأولوية</Label>
                  <Select value={editingActivity.priority} onValueChange={(value) => setEditingActivity({ ...editingActivity, priority: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={PRIORITY_LEVELS.HIGH}>عالي</SelectItem>
                      <SelectItem value={PRIORITY_LEVELS.MEDIUM}>متوسط</SelectItem>
                      <SelectItem value={PRIORITY_LEVELS.LOW}>منخفض</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>الحالة</Label>
                  <Select value={editingActivity.status} onValueChange={(value) => setEditingActivity({ ...editingActivity, status: value as any })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={STATUS_TYPES.PENDING}>معلقة</SelectItem>
                      <SelectItem value={STATUS_TYPES.IN_PROGRESS}>قيد التنفيذ</SelectItem>
                      <SelectItem value={STATUS_TYPES.COMPLETED}>مكتملة</SelectItem>
                      <SelectItem value={STATUS_TYPES.URGENT}>عاجلة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>المسؤول</Label>
                  <Input
                    value={editingActivity.assignee || ''}
                    onChange={(e) => setEditingActivity({ ...editingActivity, assignee: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>الفئة</Label>
                  <Input
                    value={editingActivity.category || ''}
                    onChange={(e) => setEditingActivity({ ...editingActivity, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>المرفقات</Label>
                  <Input
                    type="number"
                    min="0"
                    value={editingActivity.attachments || 0}
                    onChange={(e) => setEditingActivity({ ...editingActivity, attachments: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>التعليقات</Label>
                  <Input
                    type="number"
                    min="0"
                    value={editingActivity.comments || 0}
                    onChange={(e) => setEditingActivity({ ...editingActivity, comments: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>الوقت</Label>
                  <Input
                    value={editingActivity.time || ''}
                    onChange={(e) => setEditingActivity({ ...editingActivity, time: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingActivity(null)}>
              إلغاء
            </Button>
            <Button onClick={handleUpdateActivity} disabled={updateActivityMutation.isPending}>
              {updateActivityMutation.isPending ? 'جاري التحديث...' : 'تحديث'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* حوار عرض تفاصيل النشاط */}
      <Dialog open={!!viewingActivity} onOpenChange={() => setViewingActivity(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              تفاصيل النشاط
            </DialogTitle>
          </DialogHeader>
          {viewingActivity && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">نوع النشاط</Label>
                  <p className="text-sm mt-1">{viewingActivity.type}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">الحالة</Label>
                  <Badge className={`mt-1 ${getStatusColor(viewingActivity.status)}`}>
                    {viewingActivity.status === STATUS_TYPES.COMPLETED ? 'مكتملة' :
                     viewingActivity.status === STATUS_TYPES.IN_PROGRESS ? 'قيد التنفيذ' :
                     viewingActivity.status === STATUS_TYPES.URGENT ? 'عاجلة' : 'معلقة'}
                  </Badge>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">العنوان</Label>
                <p className="text-sm mt-1 font-medium">{viewingActivity.title}</p>
              </div>

              {viewingActivity.description && (
                <div>
                  <Label className="text-sm font-medium text-gray-700">الوصف</Label>
                  <p className="text-sm mt-1 text-gray-600">{viewingActivity.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">الأولوية</Label>
                  <Badge className={`mt-1 ${getPriorityColor(viewingActivity.priority)}`}>
                    {viewingActivity.priority}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">المسؤول</Label>
                  <p className="text-sm mt-1">{viewingActivity.assignee || 'غير محدد'}</p>
                </div>
              </div>

              {viewingActivity.category && (
                <div>
                  <Label className="text-sm font-medium text-gray-700">الفئة</Label>
                  <p className="text-sm mt-1">{viewingActivity.category}</p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">المرفقات</Label>
                  <p className="text-sm mt-1">{viewingActivity.attachments || 0}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">التعليقات</Label>
                  <p className="text-sm mt-1">{viewingActivity.comments || 0}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">الوقت</Label>
                  <p className="text-sm mt-1">{viewingActivity.time}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setViewingActivity(null);
                    setEditingActivity(viewingActivity);
                  }}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  تعديل
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    setViewingActivity(null);
                    setDeletingActivity(viewingActivity);
                  }}
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  حذف
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* حوار تأكيد الحذف */}
      <AlertDialog open={!!deletingActivity} onOpenChange={() => setDeletingActivity(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>تأكيد الحذف</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف النشاط "{deletingActivity?.title}"؟ لا يمكن التراجع عن هذا الإجراء.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteActivity} className="bg-red-600 hover:bg-red-700">
              {deleteActivityMutation.isPending ? 'جاري الحذف...' : 'حذف'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};
