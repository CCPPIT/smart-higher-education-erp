import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckSquare, Calendar, TrendingUp, Users, FileText, AlertTriangle, Award, Clock, Target, Plus, Edit, Trash2, Save, X, Settings } from 'lucide-react';
import { trpc } from '@/trpc/client';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog,AlertDialogContent, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';

interface Stat {
  id?: string;
  title: string;
  value: string;
  icon: string; // اسم الأيقونة كنص
  color: string;
  trend: string;
  trendValue: number;
  subtitle?: string;
  progress?: number;
  target?: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

interface MinisterStatsProps {
  className?: string;
}

export const MinisterStats: React.FC<MinisterStatsProps> = ({ className = "" }) => {
  const queryClient = useQueryClient();

  // جلب إحصائيات لوحة التحكم من tRPC
  const { data: stats, isLoading } = trpc.ministerOffice.dashboard.getStats.useQuery();
  const { data: customStats, isLoading: customStatsLoading } = trpc.ministerOffice.dashboard.getCustomStats.useQuery();

  // Mutations للـ CRUD
  const createStatMutation = trpc.ministerOffice.dashboard.createStat.useMutation();
  const updateStatMutation = trpc.ministerOffice.dashboard.updateStat.useMutation();
  const deleteStatMutation = trpc.ministerOffice.dashboard.deleteStat.useMutation();

  // حالة النماذج والحوارات
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingStat, setEditingStat] = useState<Stat | null>(null);
  const [deletingStat, setDeletingStat] = useState<Stat | null>(null);

  // حالة نموذج الإنشاء
  const [newStat, setNewStat] = useState<Partial<Stat>>({
    title: '',
    value: '',
    subtitle: '',
    icon: 'Mail', // حفظ اسم الأيقونة كنص
    color: 'text-blue-600',
    trend: '+0%',
    trendValue: 0,
    progress: 0,
    target: '',
    status: 'info'
  });

  // دالة للحصول على أيقونة من الاسم
  const getIconFromName = (iconName: string) => {
    const icons = { Mail, CheckSquare, Calendar, TrendingUp, Users, Target, Award, AlertTriangle };
    return icons[iconName as keyof typeof icons] || Mail;
  };

  // تحويل البيانات من tRPC إلى تنسيق المكون
  const formattedStats: Stat[] = React.useMemo(() => {
    if (!stats) return [];

    // الإحصائيات الافتراضية من النظام
    const defaultStats = [
      {
        id: 'correspondence',
        title: 'المراسلات الواردة',
        value: stats.totalCorrespondence.toString(),
        subtitle: 'من إجمالي 1,247 مراسلة',
        icon: 'Mail', // اسم الأيقونة كنص
        color: 'text-blue-600',
        trend: '+12%',
        trendValue: 12,
        progress: 78,
        target: '1,000',
        status: 'success' as const
      },
      {
        id: 'decisions',
        title: 'القرارات الصادرة',
        value: stats.totalDecisions.toString(),
        subtitle: 'من إجمالي 89 قرار متوقع',
        icon: 'CheckSquare', // اسم الأيقونة كنص
        color: 'text-green-600',
        trend: '+8%',
        trendValue: 8,
        progress: 92,
        target: '80',
        status: 'success' as const
      }
    ];

    // الإحصائيات المخصصة من قاعدة البيانات - تحويل الأيقونات إلى أسماء نصية
    const customStatsFormatted = (customStats || []).map((stat: any) => ({
      id: stat.id,
      title: stat.title,
      value: stat.value,
      subtitle: stat.subtitle,
      icon: typeof stat.icon === 'string' ? stat.icon : 'Mail', // استخدام اسم الأيقونة كنص فقط
      color: stat.color,
      trend: stat.trend,
      trendValue: stat.trendValue,
      progress: stat.progress,
      target: stat.target,
      status: stat.status as 'success' | 'warning' | 'danger' | 'info'
    }));

    // دمج الإحصائيات الافتراضية مع المخصصة
    return [...defaultStats, ...customStatsFormatted];
  }, [stats, customStats]);

  // دوال CRUD
  const handleCreateStat = async () => {
    try {
      // التحقق من صحة البيانات قبل الإرسال
      const statData = {
        title: newStat.title || '',
        value: newStat.value || '',
        subtitle: newStat.subtitle || undefined,
        icon: newStat.icon || 'Mail',
        color: newStat.color || 'text-blue-600',
        trend: newStat.trend || '+0%',
        trendValue: newStat.trendValue || 0,
        progress: newStat.progress,
        target: newStat.target || undefined,
        status: newStat.status || 'info'
      };

      await createStatMutation.mutateAsync(statData);

      toast.success('تم إنشاء الإحصائية بنجاح');
      setIsCreateDialogOpen(false);
      setNewStat({
        title: '',
        value: '',
        subtitle: '',
        icon: 'Mail', // حفظ اسم الأيقونة كنص
        color: 'text-blue-600',
        trend: '+0%',
        trendValue: 0,
        progress: 0,
        target: '',
        status: 'info'
      });
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.dashboard.getCustomStats'] });
    } catch (error) {
      toast.error('فشل في إنشاء الإحصائية');
    }
  };

  const handleUpdateStat = async () => {
    if (!editingStat) return;

    try {
      await updateStatMutation.mutateAsync({
        id: editingStat.id!,
        title: editingStat.title,
        value: editingStat.value,
        subtitle: editingStat.subtitle,
        icon: editingStat.icon, // استخدام اسم الأيقونة مباشرة
        color: editingStat.color,
        trend: editingStat.trend,
        trendValue: editingStat.trendValue,
        progress: editingStat.progress,
        target: editingStat.target,
        status: editingStat.status
      });

      toast.success('تم تحديث الإحصائية بنجاح');
      setEditingStat(null);
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.dashboard.getCustomStats'] });
    } catch (error) {
      toast.error('فشل في تحديث الإحصائية');
    }
  };

  const handleDeleteStat = async () => {
    if (!deletingStat) return;

    try {
      await deleteStatMutation.mutateAsync({ id: deletingStat.id! });
      toast.success('تم حذف الإحصائية بنجاح');
      setDeletingStat(null);
      queryClient.invalidateQueries({ queryKey: ['ministerOffice.dashboard.getCustomStats'] });
    } catch (error) {
      toast.error('فشل في حذف الإحصائية');
    }
  };

  // دالة للحصول على لون الخلفية حسب الحالة
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'success': return 'bg-green-50 border-green-200';
      case 'warning': return 'bg-yellow-50 border-yellow-200';
      case 'danger': return 'bg-red-50 border-red-200';
      case 'info': return 'bg-blue-50 border-blue-200';
      default: return 'bg-white border-gray-200';
    }
  };

  // دالة للحصول على لون الـ trend
  const getTrendColor = (trendValue: number) => {
    return trendValue >= 0 ? 'text-green-600' : 'text-red-600';
  };

  // دالة للحصول على أيقونة الـ trend
  const getTrendIcon = (trendValue: number) => {
    return trendValue >= 0 ? '↗' : '↘';
  };

  if (isLoading) {
    return (
      <motion.div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 shadow-lg animate-pulse lg:min-h-[200px]">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="w-8 h-8 bg-gray-200 rounded ml-4"></div>
            </div>
            <div className="h-2 bg-gray-200 rounded w-full"></div>
          </div>
        ))}
      </motion.div>
    );
  }

  return (
    <TooltipProvider>
      <motion.div
        className={`space-y-6 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* رأس الصفحة مع أزرار التحكم */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">إدارة الإحصائيات</h2>
            <p className="text-gray-600 mt-1">إدارة وعرض الإحصائيات الرئيسية لمكتب الوزير</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              إضافة إحصائية
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              الإعدادات
            </Button>
          </div>
        </div>

        {/* شبكة الإحصائيات */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {formattedStats.map((stat, index) => {
            const IconComponent = getIconFromName(stat.icon);
            return (
              <motion.div
                key={stat.id || stat.title}
                className={`bg-white rounded-lg border-2 ${getStatusColor(stat.status)} p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group lg:min-h-[200px]`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
              >
                {/* أزرار التحكم (تظهر عند التمرير) */}
                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 bg-white/80 hover:bg-white"
                        onClick={() => setEditingStat(stat)}
                      >
                        <Edit className="w-3 h-3 text-gray-600" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>تعديل</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 bg-white/80 hover:bg-white"
                        onClick={() => setDeletingStat(stat)}
                      >
                        <Trash2 className="w-3 h-3 text-red-600" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>حذف</TooltipContent>
                  </Tooltip>
                </div>

                {/* نمط خلفي ديكوري */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                  <IconComponent className="w-full h-full" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <p className="text-sm font-medium text-gray-600 hover:text-gray-800 cursor-help transition-colors">
                            {stat.title}
                          </p>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">{stat.subtitle}</p>
                        </TooltipContent>
                      </Tooltip>
                      <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                      {stat.subtitle && (
                        <p className="text-xs text-gray-500 mb-2">{stat.subtitle}</p>
                      )}
                    </div>
                    <div className={`p-2 rounded-lg bg-gray-50 ml-3 ${stat.color.replace('text-', 'bg-').replace('600', '100')}`}>
                      <IconComponent className={`w-5 h-5 lg:w-6 lg:h-6 ${stat.color}`} />
                    </div>
                  </div>

                  {/* مؤشر التقدم */}
                  {stat.progress !== undefined && (
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-500">التقدم</span>
                        <span className="text-xs font-medium text-gray-700">{stat.progress}%</span>
                      </div>
                      <Progress value={stat.progress} className="h-2" />
                    </div>
                  )}

                  {/* معلومات الـ trend والـ target */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <span className={getTrendColor(stat.trendValue)}>
                        {getTrendIcon(stat.trendValue)}
                      </span>
                      <span className={`font-medium ${getTrendColor(stat.trendValue)}`}>
                        {stat.trend}
                      </span>
                      <span className="text-gray-500">من الشهر الماضي</span>
                    </div>
                    {stat.target && (
                      <Badge variant="outline" className="text-xs">
                        هدف: {stat.target}
                      </Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* حوار إنشاء إحصائية جديدة */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>إضافة إحصائية جديدة</DialogTitle>
              <DialogDescription>
                أدخل بيانات الإحصائية الجديدة مع اختيار الأيقونة والألوان المناسبة
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">العنوان</Label>
                  <Input
                    id="title"
                    value={newStat.title}
                    onChange={(e) => setNewStat({ ...newStat, title: e.target.value })}
                    placeholder="أدخل عنوان الإحصائية"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="value">القيمة</Label>
                  <Input
                    id="value"
                    value={newStat.value}
                    onChange={(e) => setNewStat({ ...newStat, value: e.target.value })}
                    placeholder="أدخل القيمة الرقمية"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">الوصف الفرعي</Label>
                <Input
                  id="subtitle"
                  value={newStat.subtitle}
                  onChange={(e) => setNewStat({ ...newStat, subtitle: e.target.value })}
                  placeholder="أدخل وصفاً مختصراً"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الأيقونة</Label>
                  <Select value={newStat.icon} onValueChange={(value) => setNewStat({ ...newStat, icon: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر أيقونة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mail">البريد</SelectItem>
                      <SelectItem value="CheckSquare">المربعات المحددة</SelectItem>
                      <SelectItem value="Calendar">التقويم</SelectItem>
                      <SelectItem value="TrendingUp">الاتجاه الصاعد</SelectItem>
                      <SelectItem value="Users">المستخدمين</SelectItem>
                      <SelectItem value="Target">الهدف</SelectItem>
                      <SelectItem value="Award">الجوائز</SelectItem>
                      <SelectItem value="AlertTriangle">تحذير</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>اللون</Label>
                  <Select value={newStat.color} onValueChange={(value) => setNewStat({ ...newStat, color: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر لون" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text-blue-600">أزرق</SelectItem>
                      <SelectItem value="text-green-600">أخضر</SelectItem>
                      <SelectItem value="text-purple-600">بنفسجي</SelectItem>
                      <SelectItem value="text-orange-600">برتقالي</SelectItem>
                      <SelectItem value="text-red-600">أحمر</SelectItem>
                      <SelectItem value="text-indigo-600">نيلي</SelectItem>
                      <SelectItem value="text-cyan-600">سماوي</SelectItem>
                      <SelectItem value="text-emerald-600">زمردي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="trend">الاتجاه</Label>
                  <Input
                    id="trend"
                    value={newStat.trend}
                    onChange={(e) => setNewStat({ ...newStat, trend: e.target.value })}
                    placeholder="مثال: +12%"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target">الهدف</Label>
                  <Input
                    id="target"
                    value={newStat.target}
                    onChange={(e) => setNewStat({ ...newStat, target: e.target.value })}
                    placeholder="أدخل الهدف المطلوب"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="progress">نسبة التقدم</Label>
                <Input
                  id="progress"
                  type="number"
                  min="0"
                  max="100"
                  value={newStat.progress}
                  onChange={(e) => setNewStat({ ...newStat, progress: Number(e.target.value) })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                إلغاء
              </Button>
              <Button onClick={handleCreateStat} disabled={createStatMutation.isPending}>
                {createStatMutation.isPending ? 'جاري الإنشاء...' : 'إنشاء'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* حوار تحديث إحصائية */}
        <Dialog open={!!editingStat} onOpenChange={() => setEditingStat(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>تحديث الإحصائية</DialogTitle>
              <DialogDescription>
                قم بتعديل بيانات الإحصائية المحددة
              </DialogDescription>
            </DialogHeader>
            {editingStat && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-title">العنوان</Label>
                    <Input
                      id="edit-title"
                      value={editingStat.title}
                      onChange={(e) => setEditingStat({ ...editingStat, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-value">القيمة</Label>
                    <Input
                      id="edit-value"
                      value={editingStat.value}
                      onChange={(e) => setEditingStat({ ...editingStat, value: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-subtitle">الوصف الفرعي</Label>
                  <Input
                    id="edit-subtitle"
                    value={editingStat.subtitle || ''}
                    onChange={(e) => setEditingStat({ ...editingStat, subtitle: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>الاتجاه</Label>
                    <Input
                      value={editingStat.trend}
                      onChange={(e) => setEditingStat({ ...editingStat, trend: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الهدف</Label>
                    <Input
                      value={editingStat.target || ''}
                      onChange={(e) => setEditingStat({ ...editingStat, target: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>نسبة التقدم</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={editingStat.progress || 0}
                    onChange={(e) => setEditingStat({ ...editingStat, progress: Number(e.target.value) })}
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingStat(null)}>
                إلغاء
              </Button>
              <Button onClick={handleUpdateStat} disabled={updateStatMutation.isPending}>
                {updateStatMutation.isPending ? 'جاري التحديث...' : 'تحديث'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* حوار تأكيد الحذف */}
        <AlertDialog open={!!deletingStat} onOpenChange={() => setDeletingStat(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>تأكيد الحذف</AlertDialogTitle>
              <AlertDialogDescription>
                هل أنت متأكد من حذف إحصائية "{deletingStat?.title}"؟ لا يمكن التراجع عن هذا الإجراء.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteStat} className="bg-red-600 hover:bg-red-700">
                {deleteStatMutation.isPending ? 'جاري الحذف...' : 'حذف'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </motion.div>
    </TooltipProvider>
  );
};

export default MinisterStats;
