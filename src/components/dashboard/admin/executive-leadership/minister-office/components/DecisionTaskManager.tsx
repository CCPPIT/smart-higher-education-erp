'use client';

// استيراد المكتبات الأساسية للتطبيق
import React, { useState, useMemo, useEffect } from 'react'; // مكتبة React و hooks لإدارة الحالة والتأثيرات
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الرسوم المتحركة
import {
  // أيقونات نظام إدارة المهام
  CheckSquare, // أيقونة صندوق الاختيار
  Plus, // أيقونة الإضافة
  Edit, // أيقونة التعديل
  Trash2, // أيقونة الحذف
  Calendar, // أيقونة التقويم
  Clock, // أيقونة الساعة
  Users, // أيقونة المستخدمين
  AlertTriangle, // أيقونة التحذير
  CheckCircle, // أيقونة الموافقة
  Circle, // أيقونة الدائرة
  Play, // أيقونة التشغيل
  Pause, // أيقونة الإيقاف المؤقت
  Flag, // أيقونة العلم
  Paperclip, // أيقونة المرفقات
  MessageSquare, // أيقونة التعليقات
  Filter, // أيقونة الفلترة
  Search, // أيقونة البحث
  UserPlus, // أيقونة إضافة مستخدم
  FileText, // أيقونة الملف النصي
  Target, // أيقونة الهدف
  TrendingUp, // أيقونة الاتجاه الصاعد
  BarChart3 // أيقونة الرسم البياني
} from 'lucide-react'; // استيراد الأيقونات من مكتبة Lucide React

// استيراد مكونات واجهة المستخدم الأساسية
import { Button } from '@/components/ui/button'; // مكون الزر
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'; // مكون البطاقة
import { Badge } from '@/components/ui/badge'; // مكون الشارة
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'; // مكون النافذة المنبثقة
import { Input } from '@/components/ui/input'; // مكون حقل الإدخال
import { Label } from '@/components/ui/label'; // مكون التسمية
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; // مكون القائمة المنسدلة
import { Textarea } from '@/components/ui/textarea'; // مكون منطقة النص
import { Progress } from '@/components/ui/progress'; // مكون شريط التقدم
import { Alert, AlertDescription } from '@/components/ui/alert'; // مكون التنبيه
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'; // مكون التبويبات
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'; // مكون القائمة المنسدلة المتقدمة

// استيراد مكتبة التنبيهات
import toast from 'react-hot-toast'; // مكتبة التنبيهات

// استيراد أنواع البيانات من ملف types.ts
import {
  DecisionTask, // نوع بيانات المهمة
  TaskManagerProps, // خصائص مكون إدارة المهام
  TASK_STATUSES, // حالات المهام المتاحة
  TASK_PRIORITIES, // أولويات المهام المتاحة
  TaskAttachment, // نوع بيانات المرفقات
  TaskComment // نوع بيانات التعليقات
} from './types'; // استيراد أنواع البيانات

// تعريف مكون إدارة المهام مع خصائص المدخلات
const TaskManager: React.FC<TaskManagerProps> = ({
  decisionId, // معرف القرار المرتبط بالمهام
  tasks = [], // قائمة المهام المرتبطة بالقرار (افتراضياً فارغة)
  onTaskUpdate, // دالة التحديث عند تغيير حالة المهمة
  className = '' // فئة CSS إضافية للتخصيص
}) => {
  // ================================
  // إدارة حالة الفلترة والبحث
  // ================================
  const [filteredTasks, setFilteredTasks] = useState<DecisionTask[]>(tasks); // قائمة المهام المفلترة
  const [activeTab, setActiveTab] = useState('all'); // التبويب النشط في نظام المهام
  const [searchQuery, setSearchQuery] = useState(''); // نص البحث في المهام
  const [statusFilter, setStatusFilter] = useState<string>('all'); // فلتر حالة المهمة
  const [priorityFilter, setPriorityFilter] = useState<string>('all'); // فلتر أولوية المهمة

  // ================================
  // إدارة حالة النوافذ المنبثقة
  // ================================
  const [showCreateDialog, setShowCreateDialog] = useState(false); // نافذة إنشاء مهمة جديدة
  const [showEditDialog, setShowEditDialog] = useState(false); // نافذة تعديل مهمة موجودة
  const [showDeleteDialog, setShowDeleteDialog] = useState(false); // نافذة تأكيد حذف مهمة
  const [showTaskDetailsDialog, setShowTaskDetailsDialog] = useState(false); // نافذة تفاصيل المهمة
  const [selectedTask, setSelectedTask] = useState<DecisionTask | null>(null); // المهمة المحددة للعرض أو التعديل

  // ================================
  // إدارة حالة نماذج البيانات
  // ================================
  const [newTask, setNewTask] = useState({
    title: '', // عنوان المهمة الجديدة
    description: '', // وصف المهمة الجديدة
    assigneeName: '', // اسم المسؤول عن تنفيذ المهمة
    department: '', // القسم المسؤول عن المهمة
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent', // أولوية المهمة
    dueDate: '', // تاريخ استحقاق المهمة
    progress: 0, // نسبة تقدم المهمة (من 0 إلى 100)
    estimatedHours: 0, // عدد الساعات المقدرة لإنجاز المهمة
    tags: [] as string[] // العلامات الوصفية للمهمة
  });

  const [editTask, setEditTask] = useState({
    title: '', // عنوان المهمة المراد تعديلها
    description: '', // وصف المهمة المراد تعديلها
    assigneeName: '', // اسم المسؤول المراد تعديله
    department: '', // القسم المراد تعديله
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent', // أولوية المهمة المراد تعديلها
    dueDate: '', // تاريخ الاستحقاق المراد تعديله
    progress: 0, // نسبة التقدم المراد تعديلها
    status: 'pending' as 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled', // حالة المهمة المراد تعديلها
    estimatedHours: 0, // عدد الساعات المقدرة المراد تعديلها
    tags: [] as string[] // العلامات الوصفية المراد تعديلها
  });

  // ================================
  // تأثير جانبي لتحديث قائمة المهام المفلترة
  // ================================
  useEffect(() => {
    setFilteredTasks(tasks); // تحديث قائمة المهام المفلترة عند تغيير قائمة المهام الأصلية
  }, [tasks]); // تشغيل التأثير عند تغيير قائمة المهام

  // ================================
  // دوال الفلترة والبحث المتقدمة
  // ================================
  const filteredAndSearchedTasks = useMemo(() => {
    let result = filteredTasks; // بدء الفلترة من قائمة المهام المفلترة مسبقاً

    // فلترة حسب التبويب النشط
    if (activeTab !== 'all') {
      result = result.filter(task => task.status === activeTab); // فلترة المهام حسب الحالة
    }

    // فلترة حسب نص البحث
    if (searchQuery) {
      const query = searchQuery.toLowerCase(); // تحويل نص البحث إلى أحرف صغيرة
      result = result.filter(task =>
        task.title.toLowerCase().includes(query) || // البحث في العنوان
        task.description.toLowerCase().includes(query) || // البحث في الوصف
        task.assigneeName.toLowerCase().includes(query) || // البحث في اسم المسؤول
        task.department.toLowerCase().includes(query) || // البحث في القسم
        (task.tags && task.tags.some(tag => tag.toLowerCase().includes(query))) // البحث في العلامات
      );
    }

    // فلترة حسب الحالة
    if (statusFilter !== 'all') {
      result = result.filter(task => task.status === statusFilter); // فلترة المهام حسب الحالة المحددة
    }

    // فلترة حسب الأولوية
    if (priorityFilter !== 'all') {
      result = result.filter(task => task.priority === priorityFilter); // فلترة المهام حسب الأولوية المحددة
    }

    return result; // إرجاع النتائج المفلترة
  }, [filteredTasks, activeTab, searchQuery, statusFilter, priorityFilter]); // تحديث الفلترة عند تغيير أي من هذه القيم

  // ================================
  // حساب الإحصائيات المتقدمة للمهام
  // ================================
  const taskStats = useMemo(() => {
    const total = tasks.length; // إجمالي عدد المهام
    const pending = tasks.filter(t => t.status === 'pending').length; // عدد المهام المعلقة
    const inProgress = tasks.filter(t => t.status === 'in-progress').length; // عدد المهام قيد التنفيذ
    const completed = tasks.filter(t => t.status === 'completed').length; // عدد المهام المكتملة
    const overdue = tasks.filter(t => t.status === 'overdue').length; // عدد المهام المتأخرة
    const cancelled = tasks.filter(t => t.status === 'cancelled').length; // عدد المهام الملغية
    const totalProgress = tasks.reduce((sum, t) => sum + t.progress, 0) / total || 0; // متوسط نسبة التقدم

    return { total, pending, inProgress, completed, overdue, cancelled, totalProgress }; // إرجاع الإحصائيات
  }, [tasks]); // تحديث الإحصائيات عند تغيير قائمة المهام

  // ================================
  // دوال مساعدة لتنسيق العرض والألوان
  // ================================

  // دالة إرجاع لون خلفية حالة المهمة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'; // حالة مكتملة - لون أخضر
      case 'in-progress': return 'bg-blue-100 text-blue-800'; // حالة قيد التنفيذ - لون أزرق
      case 'pending': return 'bg-gray-100 text-gray-800'; // حالة معلقة - لون رمادي
      case 'overdue': return 'bg-red-100 text-red-800'; // حالة متأخرة - لون أحمر
      case 'cancelled': return 'bg-gray-100 text-gray-800'; // حالة ملغية - لون رمادي
      default: return 'bg-gray-100 text-gray-800'; // الحالة الافتراضية
    }
  };

  // دالة إرجاع أيقونة حالة المهمة
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle; // أيقونة الموافقة للمهام المكتملة
      case 'in-progress': return Play; // أيقونة التشغيل للمهام قيد التنفيذ
      case 'pending': return Circle; // أيقونة الدائرة للمهام المعلقة
      case 'overdue': return AlertTriangle; // أيقونة التحذير للمهام المتأخرة
      case 'cancelled': return Pause; // أيقونة الإيقاف للمهام الملغية
      default: return Circle; // الأيقونة الافتراضية
    }
  };

  // دالة إرجاع لون خلفية أولوية المهمة
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800'; // أولوية عاجلة - لون أحمر
      case 'high': return 'bg-orange-100 text-orange-800'; // أولوية عالية - لون برتقالي
      case 'medium': return 'bg-yellow-100 text-yellow-800'; // أولوية متوسطة - لون أصفر
      case 'low': return 'bg-green-100 text-green-800'; // أولوية منخفضة - لون أخضر
      default: return 'bg-gray-100 text-gray-800'; // الأولوية الافتراضية
    }
  };

  // دالة إرجاع أيقونة أولوية المهمة
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return AlertTriangle; // أيقونة التحذير للأولوية العاجلة
      case 'high': return Flag; // أيقونة العلم للأولوية العالية
      case 'medium': return Clock; // أيقونة الساعة للأولوية المتوسطة
      case 'low': return CheckCircle; // أيقونة الموافقة للأولوية المنخفضة
      default: return CheckCircle; // الأيقونة الافتراضية
    }
  };

  // دالة إرجاع اسم حالة المهمة باللغة العربية
  const getStatusName = (status: string) => {
    switch (status) {
      case 'completed': return 'مكتملة'; // ترجمة حالة مكتملة
      case 'in-progress': return 'قيد التنفيذ'; // ترجمة حالة قيد التنفيذ
      case 'pending': return 'معلقة'; // ترجمة حالة معلقة
      case 'overdue': return 'متأخرة'; // ترجمة حالة متأخرة
      case 'cancelled': return 'ملغية'; // ترجمة حالة ملغية
      default: return 'غير محدد'; // الحالة الافتراضية
    }
  };

  // دالة إرجاع اسم أولوية المهمة باللغة العربية
  const getPriorityName = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'عاجلة'; // ترجمة أولوية عاجلة
      case 'high': return 'عالية'; // ترجمة أولوية عالية
      case 'medium': return 'متوسطة'; // ترجمة أولوية متوسطة
      case 'low': return 'منخفضة'; // ترجمة أولوية منخفضة
      default: return 'غير محدد'; // الأولوية الافتراضية
    }
  };

  // دالة التحقق من تأخر المهمة
  const isTaskOverdue = (task: DecisionTask) => {
    if (!task.dueDate || task.status === 'completed' || task.status === 'cancelled') {
      return false; // عدم التأخير إذا لم يكن هناك تاريخ استحقاق أو كانت المهمة مكتملة أو ملغية
    }
    return new Date(task.dueDate) < new Date(); // مقارنة تاريخ الاستحقاق بالتاريخ الحالي
  };

  // دالة حساب الأيام المتبقية للمهمة
  const getDaysRemaining = (task: DecisionTask) => {
    if (!task.dueDate) return null; // عدم وجود تاريخ استحقاق
    const today = new Date(); // التاريخ الحالي
    const dueDate = new Date(task.dueDate); // تاريخ الاستحقاق
    const diffTime = dueDate.getTime() - today.getTime(); // الفرق بالمللي ثانية
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // تحويل الفرق إلى أيام
    return diffDays; // إرجاع عدد الأيام المتبقية
  };

  // دالة تنسيق تاريخ المهمة
  const formatTaskDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric', // السنة بالأرقام
      month: 'short', // الشهر مختصر
      day: 'numeric' // اليوم بالأرقام
    });
  };

  // دالة حساب نسبة التقدم بلون مناسب
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500'; // تقدم عالي - لون أخضر
    if (progress >= 50) return 'bg-blue-500'; // تقدم متوسط - لون أزرق
    if (progress >= 25) return 'bg-yellow-500'; // تقدم منخفض - لون أصفر
    return 'bg-gray-400'; // بدون تقدم - لون رمادي
  };

  // ================================
  // دوال إدارة المهام (CRUD Operations)
  // ================================

  // دالة إنشاء مهمة جديدة
  const handleCreateTask = () => {
    // التحقق من صحة البيانات المطلوبة قبل الإنشاء
    if (!newTask.title || !newTask.description || !newTask.assigneeName) {
      toast.error('يرجى ملء جميع الحقول المطلوبة'); // عرض رسالة خطأ للمستخدم
      return; // إيقاف التنفيذ في حالة عدم اكتمال البيانات
    }

    // إنشاء كائن المهمة الجديدة مع جميع البيانات المطلوبة
    const task: DecisionTask = {
      id: `task-${Date.now()}`, // معرف فريد للمهمة بناءً على الطابع الزمني
      decisionId, // ربط المهمة بالقرار المحدد
      title: newTask.title, // عنوان المهمة من النموذج
      description: newTask.description, // وصف المهمة من النموذج
      assigneeId: `user-${Date.now()}`, // معرف المستخدم المسؤول (مؤقت)
      assigneeName: newTask.assigneeName, // اسم المسؤول عن المهمة
      department: newTask.department, // القسم المسؤول عن المهمة
      priority: newTask.priority, // أولوية المهمة
      status: 'pending', // الحالة الافتراضية للمهمة الجديدة
      dueDate: newTask.dueDate, // تاريخ استحقاق المهمة
      progress: newTask.progress, // نسبة تقدم المهمة
      estimatedHours: newTask.estimatedHours, // عدد الساعات المقدرة
      tags: newTask.tags, // العلامات الوصفية للمهمة
      dependencies: [], // قائمة التبعيات (فارغة في البداية)
      attachments: [], // قائمة المرفقات (فارغة في البداية)
      comments: [], // قائمة التعليقات (فارغة في البداية)
      createdAt: new Date().toISOString(), // تاريخ إنشاء المهمة
      updatedAt: new Date().toISOString() // تاريخ آخر تحديث للمهمة
    };

    // إضافة المهمة الجديدة إلى قائمة المهام
    setFilteredTasks(prev => [...prev, task]);

    // إغلاق نافذة إنشاء المهمة
    setShowCreateDialog(false);

    // إعادة تعيين نموذج المهمة الجديدة إلى القيم الافتراضية
    setNewTask({
      title: '',
      description: '',
      assigneeName: '',
      department: '',
      priority: 'medium',
      dueDate: '',
      progress: 0,
      estimatedHours: 0,
      tags: []
    });

    // عرض رسالة نجاح للمستخدم
    toast.success('تم إنشاء المهمة بنجاح');

    // إشعار المكون الأب بإنشاء المهمة الجديدة
    onTaskUpdate?.(task);
  };

  // دالة تحضير مهمة للتعديل
  const handleEditTask = (task: DecisionTask) => {
    setSelectedTask(task); // تعيين المهمة المحددة للتعديل
    setEditTask({
      title: task.title, // نسخ عنوان المهمة للتعديل
      description: task.description, // نسخ وصف المهمة للتعديل
      assigneeName: task.assigneeName, // نسخ اسم المسؤول للتعديل
      department: task.department, // نسخ القسم للتعديل
      priority: task.priority, // نسخ الأولوية للتعديل
      dueDate: task.dueDate, // نسخ تاريخ الاستحقاق للتعديل
      progress: task.progress, // نسخ نسبة التقدم للتعديل
      status: task.status, // نسخ الحالة للتعديل
      estimatedHours: task.estimatedHours || 0, // نسخ الساعات المقدرة للتعديل
      tags: task.tags || [] // نسخ العلامات للتعديل
    });
    setShowEditDialog(true); // فتح نافذة التعديل
  };

  // دالة حفظ تعديلات المهمة
  const handleSaveEditTask = () => {
    if (!selectedTask) return; // التحقق من وجود مهمة محددة للتعديل

    // إنشاء نسخة محدثة من المهمة مع البيانات الجديدة
    const updatedTask: DecisionTask = {
      ...selectedTask, // نسخ جميع خصائص المهمة الأصلية
      title: editTask.title, // تحديث العنوان
      description: editTask.description, // تحديث الوصف
      assigneeName: editTask.assigneeName, // تحديث اسم المسؤول
      department: editTask.department, // تحديث القسم
      priority: editTask.priority, // تحديث الأولوية
      dueDate: editTask.dueDate, // تحديث تاريخ الاستحقاق
      progress: editTask.progress, // تحديث نسبة التقدم
      status: editTask.status, // تحديث الحالة
      estimatedHours: editTask.estimatedHours, // تحديث الساعات المقدرة
      tags: editTask.tags, // تحديث العلامات
      updatedAt: new Date().toISOString() // تحديث تاريخ آخر تعديل
    };

    // تحديث قائمة المهام بالمهمة المعدلة
    setFilteredTasks(prev => prev.map(task =>
      task.id === selectedTask.id ? updatedTask : task // استبدال المهمة القديمة بالمحدثة
    ));

    // إغلاق نوافذ التعديل والتفاصيل
    setShowEditDialog(false);
    setShowTaskDetailsDialog(false);
    setSelectedTask(null); // إزالة المهمة المحددة

    // عرض رسالة نجاح للمستخدم
    toast.success('تم تحديث المهمة بنجاح');

    // إشعار المكون الأب بتحديث المهمة
    onTaskUpdate?.(updatedTask);
  };

  // دالة تحضير مهمة للحذف
  const handleDeleteTask = (task: DecisionTask) => {
    setSelectedTask(task); // تعيين المهمة المحددة للحذف
    setShowDeleteDialog(true); // فتح نافذة تأكيد الحذف
  };

  // دالة تأكيد حذف المهمة
  const handleConfirmDeleteTask = () => {
    if (!selectedTask) return; // التحقق من وجود مهمة محددة للحذف

    // حذف المهمة من قائمة المهام
    setFilteredTasks(prev => prev.filter(task => task.id !== selectedTask.id));

    // إغلاق نوافذ الحذف والتفاصيل
    setShowDeleteDialog(false);
    setShowTaskDetailsDialog(false);
    setSelectedTask(null); // إزالة المهمة المحددة

    // عرض رسالة نجاح للمستخدم
    toast.success('تم حذف المهمة بنجاح');
  };

  // دالة تحديث حالة المهمة
  const handleStatusChange = (task: DecisionTask, newStatus: 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled') => {
    // إنشاء نسخة محدثة من المهمة مع الحالة الجديدة
    const updatedTask: DecisionTask = {
      ...task, // نسخ جميع خصائص المهمة الأصلية
      status: newStatus, // تحديث الحالة الجديدة
      updatedAt: new Date().toISOString(), // تحديث تاريخ آخر تعديل
      ...(newStatus === 'completed' && { completedAt: new Date().toISOString() }) // إضافة تاريخ الإكمال إذا تم إكمال المهمة
    };

    // تحديث قائمة المهام بالمهمة المحدثة
    setFilteredTasks(prev => prev.map(t => t.id === task.id ? updatedTask : t));

    // عرض رسالة نجاح للمستخدم مع ترجمة الحالة
    toast.success(`تم تحديث حالة المهمة إلى: ${getStatusName(newStatus)}`);

    // إشعار المكون الأب بتحديث المهمة
    onTaskUpdate?.(updatedTask);
  };

  // دالة عرض تفاصيل المهمة
  const handleViewTaskDetails = (task: DecisionTask) => {
    setSelectedTask(task); // تعيين المهمة المحددة للعرض
    setShowTaskDetailsDialog(true); // فتح نافذة تفاصيل المهمة
  };

  // دالة إضافة تعليق على المهمة
  const handleAddComment = (taskId: string, comment: string) => {
    if (!comment.trim()) return; // عدم إضافة تعليق فارغ

    // تحديث قائمة المهام بإضافة التعليق الجديد
    setFilteredTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newComment: TaskComment = {
          id: `comment-${Date.now()}`, // معرف فريد للتعليق
          taskId, // ربط التعليق بالمهمة
          authorName: 'المستخدم الحالي', // اسم كاتب التعليق (مؤقت)
          content: comment.trim(), // محتوى التعليق
          createdAt: new Date().toISOString() // تاريخ إنشاء التعليق
        };

        return {
          ...task, // نسخ جميع خصائص المهمة
          comments: [...(task.comments || []), newComment], // إضافة التعليق الجديد
          updatedAt: new Date().toISOString() // تحديث تاريخ آخر تعديل
        };
      }
      return task; // إرجاع المهام الأخرى بدون تغيير
    }));

    toast.success('تم إضافة التعليق بنجاح'); // عرض رسالة نجاح
  };

  // دالة تحديث نسبة تقدم المهمة
  const handleProgressUpdate = (taskId: string, newProgress: number) => {
    // التحقق من صحة نسبة التقدم
    if (newProgress < 0 || newProgress > 100) {
      toast.error('نسبة التقدم يجب أن تكون بين 0 و 100'); // رسالة خطأ للقيم غير الصحيحة
      return;
    }

    // تحديد الحالة الجديدة بناءً على نسبة التقدم
    let newStatus: 'pending' | 'in-progress' | 'completed' = 'pending';
    if (newProgress > 0) newStatus = 'in-progress';
    if (newProgress === 100) newStatus = 'completed';

    // تحديث قائمة المهام بنسبة التقدم والحالة الجديدة في تحديث واحد
    setFilteredTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        return {
          ...task, // نسخ جميع خصائص المهمة
          progress: newProgress, // تحديث نسبة التقدم
          status: newStatus, // تحديث الحالة
          updatedAt: new Date().toISOString(), // تحديث تاريخ آخر تعديل
          ...(newStatus === 'completed' && { completedAt: new Date().toISOString() }) // إضافة تاريخ الإكمال إذا تم إكمال المهمة
        };
      }
      return task; // إرجاع المهام الأخرى بدون تغيير
    }));

    toast.success(`تم تحديث التقدم إلى ${newProgress}%`); // عرض رسالة نجاح
  };

  // دالة تصدير قائمة المهام
  const handleExportTasks = (format: 'csv' | 'pdf' | 'excel') => {
    const dataToExport = filteredAndSearchedTasks.length > 0 ? filteredAndSearchedTasks : tasks; // تحديد البيانات المراد تصديرها

    if (format === 'csv') {
      // تصدير بتنسيق CSV
      const headers = ['العنوان', 'الوصف', 'المسؤول', 'القسم', 'الأولوية', 'الحالة', 'التقدم', 'تاريخ الاستحقاق'];
      const csvData = dataToExport.map(task => [
        task.title,
        task.description,
        task.assigneeName,
        task.department,
        getPriorityName(task.priority),
        getStatusName(task.status),
        `${task.progress}%`,
        task.dueDate ? formatTaskDate(task.dueDate) : 'غير محدد'
      ]);

      const csvContent = [headers, ...csvData]
        .map(row => row.map(cell => `"${cell}"`).join(',')) // تنسيق البيانات كـ CSV
        .join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' }); // إنشاء ملف CSV
      const link = document.createElement('a'); // إنشاء رابط تحميل
      link.href = URL.createObjectURL(blob); // تعيين رابط الملف
      link.download = `مهام-${new Date().toISOString().split('T')[0]}.csv`; // اسم الملف
      link.click(); // بدء التحميل
      URL.revokeObjectURL(link.href); // تنظيف الرابط

      toast.success(`تم تصدير ${dataToExport.length} مهمة بتنسيق CSV`); // رسالة نجاح
    } else {
      toast.success(`تصدير ${format.toUpperCase()} قيد التطوير`); // رسالة للتنسيقات الأخرى
    }
  };

  return (
    <Card className={`h-full ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-600" />
            إدارة المهام المرتبطة بالقرار
          </CardTitle>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                مهمة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إنشاء مهمة جديدة</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="taskTitle">عنوان المهمة</Label>
                    <Input
                      id="taskTitle"
                      value={newTask.title}
                      onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="أدخل عنوان المهمة"
                    />
                  </div>
                  <div>
                    <Label htmlFor="taskAssignee">المسؤول عن التنفيذ</Label>
                    <Input
                      id="taskAssignee"
                      value={newTask.assigneeName}
                      onChange={(e) => setNewTask(prev => ({ ...prev, assigneeName: e.target.value }))}
                      placeholder="أدخل اسم المسؤول"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="taskDescription">وصف المهمة</Label>
                  <Textarea
                    id="taskDescription"
                    value={newTask.description}
                    onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="أدخل وصف مفصل للمهمة"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>القسم</Label>
                    <Input
                      value={newTask.department}
                      onChange={(e) => setNewTask(prev => ({ ...prev, department: e.target.value }))}
                      placeholder="أدخل اسم القسم"
                    />
                  </div>
                  <div>
                    <Label>الأولوية</Label>
                    <Select
                      value={newTask.priority}
                      onValueChange={(value: 'low' | 'medium' | 'high' | 'urgent') =>
                        setNewTask(prev => ({ ...prev, priority: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">منخفضة</SelectItem>
                        <SelectItem value="medium">متوسطة</SelectItem>
                        <SelectItem value="high">عالية</SelectItem>
                        <SelectItem value="urgent">عاجلة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="taskDueDate">تاريخ الاستحقاق</Label>
                    <Input
                      id="taskDueDate"
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    إلغاء
                  </Button>
                  <Button
                    onClick={handleCreateTask}
                    disabled={!newTask.title || !newTask.assigneeName}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    إنشاء المهمة
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* إحصائيات المهام */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-gray-900">{taskStats.total}</p>
              <p className="text-sm text-gray-600">إجمالي المهام</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</p>
              <p className="text-sm text-gray-600">قيد التنفيذ</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-green-600">{taskStats.completed}</p>
              <p className="text-sm text-gray-600">مكتملة</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-red-600">{taskStats.overdue}</p>
              <p className="text-sm text-gray-600">متأخرة</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-yellow-600">{taskStats.pending}</p>
              <p className="text-sm text-gray-600">معلقة</p>
            </CardContent>
          </Card>
        </div>

        {/* فلاتر البحث */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="البحث في المهام..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الحالات</SelectItem>
                    <SelectItem value="pending">معلقة</SelectItem>
                    <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                    <SelectItem value="completed">مكتملة</SelectItem>
                    <SelectItem value="overdue">متأخرة</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="الأولوية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الأولويات</SelectItem>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="urgent">عاجلة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قائمة المهام */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredAndSearchedTasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8 text-gray-500"
              >
                <CheckSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>لا توجد مهام متاحة</p>
              </motion.div>
            ) : (
              filteredAndSearchedTasks.map((task) => {
                const StatusIcon = getStatusIcon(task.status);
                const PriorityIcon = getPriorityIcon(task.priority);

                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <StatusIcon className="w-5 h-5 text-gray-600" />
                          <h3 className="font-medium text-gray-900">{task.title}</h3>
                          <Badge className={getPriorityColor(task.priority)}>
                            <PriorityIcon className="w-3 h-3 mr-1" />
                            {task.priority === 'urgent' ? 'عاجلة' :
                             task.priority === 'high' ? 'عالية' :
                             task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                          </Badge>
                          <Badge className={getStatusColor(task.status)}>
                            {task.status === 'completed' ? 'مكتملة' :
                             task.status === 'in-progress' ? 'قيد التنفيذ' :
                             task.status === 'pending' ? 'معلقة' :
                             task.status === 'overdue' ? 'متأخرة' : 'ملغية'}
                          </Badge>
                        </div>

                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {task.description}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{task.assigneeName}</span>
                          </div>
                          {task.department && (
                            <div className="flex items-center gap-1">
                              <span>•</span>
                              <span>{task.department}</span>
                            </div>
                          )}
                          {task.dueDate && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(task.dueDate).toLocaleDateString('ar-SA')}</span>
                            </div>
                          )}
                        </div>

                        {/* شريط التقدم */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">التقدم</span>
                            <span className="font-medium">{task.progress}%</span>
                          </div>
                          <Progress value={task.progress} className="h-2" />
                        </div>

                        {/* التبعيات والمرفقات والتعليقات */}
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          {task.dependencies.length > 0 && (
                            <span className="flex items-center gap-1">
                              <span>•</span>
                              {task.dependencies.length} تبعية
                            </span>
                          )}
                          {task.attachments.length > 0 && (
                            <span className="flex items-center gap-1">
                              <Paperclip className="w-3 h-3" />
                              {task.attachments.length} مرفق
                            </span>
                          )}
                          {task.comments.length > 0 && (
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              {task.comments.length} تعليق
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Select
                          value={task.status}
                          onValueChange={(value: 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled') =>
                            handleStatusChange(task, value)
                          }
                        >
                          <SelectTrigger className="w-24 h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">معلقة</SelectItem>
                            <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                            <SelectItem value="completed">مكتملة</SelectItem>
                            <SelectItem value="overdue">متأخرة</SelectItem>
                            <SelectItem value="cancelled">ملغية</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditTask(task)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteTask(task)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </CardContent>

      {/* نافذة تعديل المهمة */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل المهمة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editTaskTitle">عنوان المهمة</Label>
                <Input
                  id="editTaskTitle"
                  value={editTask.title}
                  onChange={(e) => setEditTask(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="أدخل عنوان المهمة"
                />
              </div>
              <div>
                <Label htmlFor="editTaskAssignee">المسؤول عن التنفيذ</Label>
                <Input
                  id="editTaskAssignee"
                  value={editTask.assigneeName}
                  onChange={(e) => setEditTask(prev => ({ ...prev, assigneeName: e.target.value }))}
                  placeholder="أدخل اسم المسؤول"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="editTaskDescription">وصف المهمة</Label>
              <Textarea
                id="editTaskDescription"
                value={editTask.description}
                onChange={(e) => setEditTask(prev => ({ ...prev, description: e.target.value }))}
                placeholder="أدخل وصف مفصل للمهمة"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>القسم</Label>
                <Input
                  value={editTask.department}
                  onChange={(e) => setEditTask(prev => ({ ...prev, department: e.target.value }))}
                  placeholder="أدخل اسم القسم"
                />
              </div>
              <div>
                <Label>الحالة</Label>
                <Select
                  value={editTask.status}
                  onValueChange={(value: 'pending' | 'in-progress' | 'completed' | 'overdue' | 'cancelled') =>
                    setEditTask(prev => ({ ...prev, status: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">معلقة</SelectItem>
                    <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                    <SelectItem value="completed">مكتملة</SelectItem>
                    <SelectItem value="overdue">متأخرة</SelectItem>
                    <SelectItem value="cancelled">ملغية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الأولوية</Label>
                <Select
                  value={editTask.priority}
                  onValueChange={(value: 'low' | 'medium' | 'high' | 'urgent') =>
                    setEditTask(prev => ({ ...prev, priority: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="urgent">عاجلة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editTaskDueDate">تاريخ الاستحقاق</Label>
                <Input
                  id="editTaskDueDate"
                  type="date"
                  value={editTask.dueDate}
                  onChange={(e) => setEditTask(prev => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="editTaskProgress">نسبة التقدم (%)</Label>
                <Input
                  id="editTaskProgress"
                  type="number"
                  min="0"
                  max="100"
                  value={editTask.progress}
                  onChange={(e) => setEditTask(prev => ({ ...prev, progress: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                إلغاء
              </Button>
              <Button
                onClick={handleSaveEditTask}
                className="bg-blue-600 hover:bg-blue-700"
              >
                حفظ التغييرات
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* نافذة تأكيد الحذف */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تأكيد حذف المهمة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                هل أنت متأكد من أنك تريد حذف هذه المهمة؟ لا يمكن التراجع عن هذا الإجراء.
              </AlertDescription>
            </Alert>
            {selectedTask && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">تفاصيل المهمة</h4>
                <p className="text-sm text-gray-600">{selectedTask.title}</p>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                إلغاء
              </Button>
              <Button
                onClick={handleConfirmDeleteTask}
                className="bg-red-600 hover:bg-red-700"
              >
                حذف المهمة
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default TaskManager;
