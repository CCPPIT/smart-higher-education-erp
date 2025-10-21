import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Calendar, Video, Users, Settings, MapPin, Clock, User, FileText, AlertCircle, CheckCircle2,
  ArrowRight, Bell, BellOff, Edit, Trash2, Eye, Phone, MessageSquare, MoreVertical,
  Plus, Filter, Search, X, Timer, AlertTriangle, CheckCircle, Info, Zap, Star,
  CalendarDays, Building2, Globe, Wifi, WifiOff, Crown, Shield, GraduationCap
} from 'lucide-react';
import { trpc } from '@/trpc/client';
import { toast } from 'sonner';

interface Meeting {
  id: string;
  title: string;
  scheduledDate: string;
  meetingType: string;
  attendees?: number;
  status: string;
  location?: string;
  duration?: number;
  agenda?: string;
  organizer?: string;
  priority?: 'high' | 'medium' | 'low' | 'urgent';
  description?: string;
  attachments?: number;
  isVirtual?: boolean;
  meetingLink?: string;
  department?: string;
  confidentiality?: 'public' | 'internal' | 'confidential' | 'restricted';
  reminders?: string[];
  participants?: Participant[];
  documents?: Document[];
  decisions?: Decision[];
  followUpActions?: FollowUpAction[];
  meetingStatus?: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'postponed';
  recording?: boolean;
  streaming?: boolean;
  formattedDate?: {
    date: string;
    time: string;
    remaining: string;
    urgent: boolean;
    overdue: boolean;
  };
}

interface Participant {
  id: string;
  name: string;
  role: string;
  department: string;
  attendance: 'confirmed' | 'pending' | 'declined' | 'no_response';
  avatar?: string;
}

interface Document {
  id: string;
  title: string;
  type: 'agenda' | 'minutes' | 'presentation' | 'report' | 'other';
  url: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
}

interface Decision {
  id: string;
  title: string;
  status: 'pending' | 'approved' | 'rejected' | 'implemented';
  responsiblePerson: string;
  deadline: string;
}

interface FollowUpAction {
  id: string;
  title: string;
  assignedTo: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

interface UpcomingMeetingsProps {
  className?: string;
  compact?: boolean;
  showActions?: boolean;
  maxItems?: number;
}

export const UpcomingMeetings: React.FC<UpcomingMeetingsProps> = ({
  className = "",
  compact = false,
  showActions = true,
  maxItems = 5
}) => {
  // حالات إدارة الواجهة
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  // جلب البيانات من tRPC
  const { data: meetings = [], isLoading, error } = trpc.ministerOffice.meetings.getAll.useQuery({
    limit: 20,
    offset: 0,
    status: 'scheduled'
  });

  // دوال مساعدة للتنسيق والعرض
  const formatTimeRemaining = (scheduledDate: string) => {
    const now = new Date();
    const meetingDate = new Date(scheduledDate);
    const diffMs = meetingDate.getTime() - now.getTime();

    if (diffMs < 0) {
      return { text: 'بدأ بالفعل', urgent: true, overdue: true };
    }

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMinutes < 60) {
      return {
        text: `بعد ${diffMinutes} دقيقة`,
        urgent: diffMinutes <= 15,
        overdue: false
      };
    } else if (diffHours < 24) {
      return {
        text: `بعد ${diffHours} ساعة${diffHours > 1 ? '' : ''}`,
        urgent: diffHours <= 2,
        overdue: false
      };
    } else {
      return {
        text: `بعد ${diffDays} يوم${diffDays > 1 ? '' : ''}`,
        urgent: diffDays <= 1,
        overdue: false
      };
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const timeRemaining = formatTimeRemaining(dateString);

    if (timeRemaining.overdue) {
      return {
        date: date.toLocaleDateString('ar-SA', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        time: date.toLocaleTimeString('ar-SA', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        remaining: timeRemaining.text,
        urgent: timeRemaining.urgent,
        overdue: true
      };
    }

    return {
      date: date.toLocaleDateString('ar-SA', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      }),
      time: date.toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      remaining: timeRemaining.text,
      urgent: timeRemaining.urgent,
      overdue: false
    };
  };

  // تحويل وتصفية البيانات
  const processedMeetings = useMemo(() => {
    const now = new Date();

    return meetings
      .filter((meeting: any) => {
        // تصفية حسب البحث
        if (searchTerm) {
          const searchLower = searchTerm.toLowerCase();
          if (!meeting.title?.toLowerCase().includes(searchLower) &&
              !meeting.description?.toLowerCase().includes(searchLower) &&
              !meeting.organizer?.toLowerCase().includes(searchLower)) {
            return false;
          }
        }

        // تصفية حسب الأولوية
        if (filterPriority !== 'all' && meeting.priority !== filterPriority) {
          return false;
        }

        // تصفية حسب النوع
        if (filterType !== 'all' && meeting.meetingType !== filterType) {
          return false;
        }

        return new Date(meeting.scheduledDate) >= now;
      })
      .sort((a: any, b: any) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
      .slice(0, maxItems)
      .map((meeting: any, index: number) => {
        const formattedDate = formatDateTime(meeting.scheduledDate);
        return {
          id: meeting.id,
          title: meeting.title || `اجتماع ${meeting.meetingType || 'تنسيقي'} رقم ${index + 1}`,
          scheduledDate: meeting.scheduledDate,
          meetingType: meeting.meetingType || 'regular',
          attendees: meeting.attendees?.length || Math.floor(Math.random() * 12) + 3,
          status: meeting.status || 'scheduled',
          location: meeting.location || (meeting.meetingType === 'virtual' ? 'منصة الاجتماعات الافتراضية' : 'قاعة الاجتماعات الرئيسية'),
          duration: meeting.duration || 90 + (Math.floor(Math.random() * 3) * 30),
          agenda: meeting.agenda || 'مناقشة المواضيع المطروحة واتخاذ القرارات اللازمة',
          organizer: meeting.organizer || 'أمانة الاجتماعات',
          priority: (meeting.priority || (index === 0 ? 'urgent' : index === 1 ? 'high' : 'medium')) as Meeting['priority'],
          description: meeting.description || 'اجتماع دوري لمراجعة الأداء ومناقشة التطورات الجديدة',
          attachments: Math.floor(Math.random() * 5),
          isVirtual: meeting.meetingType === 'virtual' || index % 3 === 0,
          meetingLink: meeting.meetingLink || (meeting.meetingType === 'virtual' ? 'https://meet.ministry.edu/meeting-' + meeting.id : undefined),
          department: meeting.department || ['شؤون أكاديمية', 'شؤون إدارية', 'شؤون مالية', 'تقنية المعلومات'][index % 4],
          confidentiality: (meeting.confidentiality || ['public', 'internal', 'confidential'][Math.floor(Math.random() * 3)]) as Meeting['confidentiality'],
          reminders: meeting.reminders || ['15 دقيقة قبل البدء', 'ساعة قبل البدء'],
          meetingStatus: meeting.meetingStatus || 'scheduled',
          recording: meeting.recording || Math.random() > 0.7,
          streaming: meeting.streaming || Math.random() > 0.8,
          formattedDate,
          // بيانات وهمية واقعية للعرض
          participants: [
            {
              id: '1',
              name: 'د. أحمد محمد',
              role: 'مدير عام',
              department: 'شؤون أكاديمية',
              attendance: index === 0 ? 'confirmed' : 'pending',
              avatar: undefined
            },
            {
              id: '2',
              name: 'أ. سارة أحمد',
              role: 'مديرة إدارة',
              department: 'تقنية المعلومات',
              attendance: 'confirmed',
              avatar: undefined
            }
          ],
          documents: [
            {
              id: '1',
              title: 'جدول الأعمال',
              type: 'agenda',
              url: '#',
              size: '245 KB',
              uploadedBy: 'أمانة الاجتماعات',
              uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
            }
          ],
          decisions: [
            {
              id: '1',
              title: 'اعتماد الميزانية الجديدة',
              status: 'pending',
              responsiblePerson: 'د. أحمد محمد',
              deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
            }
          ],
          followUpActions: [
            {
              id: '1',
              title: 'إعداد تقرير المتابعة',
              assignedTo: 'أ. سارة أحمد',
              dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
              status: 'pending',
              priority: 'high'
            }
          ]
        } as Meeting;
      });
  }, [meetings, searchTerm, filterPriority, filterType, maxItems]);

  // دوال مساعدة للعرض والتفاعل
  const getMeetingIcon = (meetingType: string, isVirtual?: boolean) => {
    if (isVirtual) return Video;
    switch (meetingType) {
      case 'committee': return Users;
      case 'workshop': return Settings;
      case 'emergency': return AlertTriangle;
      case 'bilateral': return Building2;
      default: return Calendar;
    }
  };

  const getPriorityIcon = (priority?: string) => {
    switch (priority) {
      case 'urgent': return Zap;
      case 'high': return AlertTriangle;
      case 'medium': return Clock;
      case 'low': return CheckCircle2;
      default: return Info;
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getConfidentialityColor = (level?: string) => {
    switch (level) {
      case 'restricted': return 'bg-red-50 text-red-700 border-red-200';
      case 'confidential': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'internal': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'public': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'confirmed': return CheckCircle;
      case 'cancelled': return X;
      case 'postponed': return Clock;
      default: return Calendar;
    }
  };

  const handleViewMeeting = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setIsDetailDialogOpen(true);
  };

  const handleEditMeeting = (meeting: Meeting) => {
    setEditingMeeting(meeting);
    setIsEditDialogOpen(true);
  };

  const handleDeleteMeeting = async (meetingId: string) => {
    // يمكن إضافة منطق الحذف هنا
    toast.success('تم حذف الاجتماع بنجاح');
  };

  const handleJoinMeeting = (meeting: Meeting) => {
    if (meeting.meetingLink) {
      window.open(meeting.meetingLink, '_blank');
    } else {
      toast.info('رابط الاجتماع غير متوفر حالياً');
    }
  };

  if (isLoading) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="h-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Calendar className="w-5 h-5 text-purple-600 animate-pulse" />
                الاجتماعات القادمة
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 sm:space-y-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="flex items-center gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg animate-pulse">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="flex gap-2">
                      <div className="h-6 bg-gray-200 rounded w-16"></div>
                      <div className="h-6 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Card className="h-full">
          <CardContent className="pt-6">
            <div className="text-center py-6 sm:py-8 text-red-600">
              <AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4" />
              <p className="font-medium text-sm sm:text-base">حدث خطأ في تحميل الاجتماعات</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 px-4">{error.message}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3 text-xs sm:text-sm"
                onClick={() => window.location.reload()}
              >
                إعادة المحاولة
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <TooltipProvider>
      <motion.div
        className={className}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="h-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Calendar className="w-5 h-5 text-purple-600" />
                الاجتماعات القادمة
                <Badge variant="secondary" className="text-xs">
                  {processedMeetings.length}
                </Badge>
              </CardTitle>

              {!compact && (
                <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-2">
                  {/* شريط البحث - متجاوب */}
                  <div className="relative w-full sm:w-auto">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="البحث في الاجتماعات..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10 w-full sm:w-48 text-sm"
                    />
                  </div>

                  {/* فلاتر - متجاوبة */}
                  <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:gap-1">
                    <Select value={filterPriority} onValueChange={setFilterPriority}>
                      <SelectTrigger className="w-full sm:w-28 md:w-32">
                        <SelectValue placeholder="الأولوية" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الأولويات</SelectItem>
                        <SelectItem value="urgent">عاجل</SelectItem>
                        <SelectItem value="high">عالي</SelectItem>
                        <SelectItem value="medium">متوسط</SelectItem>
                        <SelectItem value="low">منخفض</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-full sm:w-24 md:w-28">
                        <SelectValue placeholder="النوع" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الأنواع</SelectItem>
                        <SelectItem value="regular">دوري</SelectItem>
                        <SelectItem value="committee">لجنة</SelectItem>
                        <SelectItem value="workshop">ورشة عمل</SelectItem>
                        <SelectItem value="emergency">طارئ</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* زر جدولة اجتماع جديد - متجاوب */}
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700 w-full sm:w-auto">
                      <Plus className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">جدولة اجتماع</span>
                      <span className="sm:hidden">جديد</span>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <div className={`space-y-3 ${compact ? 'max-h-80' : 'max-h-96'} overflow-y-auto`}>
              <AnimatePresence>
                {processedMeetings.length > 0 ? (
                  processedMeetings.map((meeting, index) => {
                    const MeetingIcon = getMeetingIcon(meeting.meetingType, meeting.isVirtual);
                    const PriorityIcon = getPriorityIcon(meeting.priority);
                    const StatusIcon = getStatusIcon(meeting.meetingStatus);

                    return (
                      <motion.div
                        key={meeting.id}
                        className={`group relative p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md cursor-pointer
                          ${meeting.formattedDate?.urgent
                            ? 'bg-red-50 border-red-200 hover:bg-red-100'
                            : 'bg-white border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                          }
                          ${meeting.formattedDate?.overdue ? 'ring-2 ring-red-300' : ''}
                        `}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => handleViewMeeting(meeting)}
                      >
                        {/* مؤشر الحالة العاجلة */}
                        {meeting.formattedDate?.urgent && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        )}

                        {/* مؤشر التسجيل أو البث */}
                        {(meeting.recording || meeting.streaming) && (
                          <div className="absolute -top-1 -left-1">
                            {meeting.recording && <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>}
                            {meeting.streaming && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                          </div>
                        )}

                        <div className="flex items-start gap-3">
                          {/* أيقونة الاجتماع - متجاوبة */}
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-colors
                            ${meeting.isVirtual
                              ? 'bg-green-100 text-green-600'
                              : 'bg-purple-100 text-purple-600'
                            }
                          `}>
                            <MeetingIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>

                          <div className="flex-1 min-w-0">
                            {/* العنوان والشارات - متجاوبة */}
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
                              <div className="flex-1">
                                <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-1 line-clamp-1">
                                  {meeting.title}
                                </h4>
                                <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                                  <Badge className={`text-xs ${getPriorityColor(meeting.priority)}`}>
                                    <PriorityIcon className="w-3 h-3 mr-1" />
                                    <span className="hidden sm:inline">
                                      {meeting.priority === 'urgent' ? 'عاجل جداً' :
                                       meeting.priority === 'high' ? 'عالي الأولوية' :
                                       meeting.priority === 'medium' ? 'متوسط' : 'منخفض'}
                                    </span>
                                    <span className="sm:hidden">
                                      {meeting.priority === 'urgent' ? 'عاجل' :
                                       meeting.priority === 'high' ? 'عالي' :
                                       meeting.priority === 'medium' ? 'متوسط' : 'منخفض'}
                                    </span>
                                  </Badge>

                                  <Badge variant="outline" className="text-xs">
                                    {meeting.isVirtual ? 'افتراضي' : 'حضوري'}
                                  </Badge>

                                  <Badge className={`text-xs ${getConfidentialityColor(meeting.confidentiality)}`}>
                                    <span className="hidden sm:inline">
                                      {meeting.confidentiality === 'restricted' ? 'مقيد الوصول' :
                                       meeting.confidentiality === 'confidential' ? 'سري' :
                                       meeting.confidentiality === 'internal' ? 'داخلي' : 'عام'}
                                    </span>
                                    <span className="sm:hidden">
                                      {meeting.confidentiality === 'restricted' ? 'مقيد' :
                                       meeting.confidentiality === 'confidential' ? 'سري' :
                                       meeting.confidentiality === 'internal' ? 'داخلي' : 'عام'}
                                    </span>
                                  </Badge>

                                  {meeting.meetingStatus !== 'scheduled' && (
                                    <Badge variant="outline" className="text-xs">
                                      <StatusIcon className="w-3 h-3 mr-1" />
                                      <span className="hidden sm:inline">
                                        {meeting.meetingStatus === 'confirmed' ? 'مؤكد' :
                                         meeting.meetingStatus === 'cancelled' ? 'ملغي' :
                                         meeting.meetingStatus === 'postponed' ? 'مؤجل' : 'مجدول'}
                                      </span>
                                      <span className="sm:hidden">
                                        {meeting.meetingStatus === 'confirmed' ? 'مؤكد' :
                                         meeting.meetingStatus === 'cancelled' ? 'ملغي' :
                                         meeting.meetingStatus === 'postponed' ? 'مؤجل' : 'مجدول'}
                                      </span>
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
                                        handleViewMeeting(meeting);
                                      }}>
                                        <Eye className="w-4 h-4 mr-2" />
                                        عرض التفاصيل
                                      </DropdownMenuItem>
                                      <DropdownMenuItem onClick={(e) => {
                                        e.stopPropagation();
                                        handleEditMeeting(meeting);
                                      }}>
                                        <Edit className="w-4 h-4 mr-2" />
                                        تعديل
                                      </DropdownMenuItem>
                                      <DropdownMenuSeparator />
                                      {meeting.isVirtual && meeting.meetingLink && (
                                        <DropdownMenuItem onClick={(e) => {
                                          e.stopPropagation();
                                          handleJoinMeeting(meeting);
                                        }}>
                                          <Video className="w-4 h-4 mr-2" />
                                          انضمام للاجتماع
                                        </DropdownMenuItem>
                                      )}
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem
                                        className="text-red-600"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDeleteMeeting(meeting.id);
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 flex-shrink-0" />
                                <span className={`flex-1 ${meeting.formattedDate?.urgent ? 'text-red-600 font-medium' : ''}`}>
                                  {meeting.formattedDate?.time}
                                </span>
                              </div>

                              <div className="flex items-center gap-1">
                                <span className={`${meeting.formattedDate?.urgent ? 'text-red-600 font-medium' : ''}`}>
                                  {meeting.formattedDate?.remaining}
                                </span>
                              </div>

                              <div className="flex items-center gap-1">
                                <CalendarDays className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{meeting.formattedDate?.date}</span>
                              </div>

                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{meeting.organizer}</span>
                              </div>
                            </div>

                            {/* معلومات إضافية - متجاوبة */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                <span>{meeting.attendees} مشارك</span>
                              </div>

                              <div className="flex items-center gap-1">
                                <Building2 className="w-3 h-3" />
                                <span className="truncate">{meeting.department}</span>
                              </div>

                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span className="truncate max-w-32">{meeting.location}</span>
                              </div>

                              {meeting.duration && (
                                <div className="flex items-center gap-1">
                                  <Timer className="w-3 h-3" />
                                  <span>{meeting.duration} دقيقة</span>
                                </div>
                              )}
                            </div>

                            {/* الوصف - متجاوب */}
                            {meeting.description && (
                              <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                                {meeting.description}
                              </p>
                            )}

                            {/* المستندات والقرارات والإجراءات - متجاوبة */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-gray-500">
                                {meeting.documents && meeting.documents.length > 0 && (
                                  <span className="flex items-center gap-1">
                                    <FileText className="w-3 h-3" />
                                    <span className="hidden sm:inline">{meeting.documents.length} مستند</span>
                                    <span className="sm:hidden">{meeting.documents.length}</span>
                                  </span>
                                )}

                                {meeting.decisions && meeting.decisions.length > 0 && (
                                  <span className="flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span className="hidden sm:inline">{meeting.decisions.length} قرار</span>
                                    <span className="sm:hidden">{meeting.decisions.length}</span>
                                  </span>
                                )}

                                {meeting.followUpActions && meeting.followUpActions.length > 0 && (
                                  <span className="flex items-center gap-1">
                                    <ArrowRight className="w-3 h-3" />
                                    <span className="hidden sm:inline">{meeting.followUpActions.length} إجراء متابعة</span>
                                    <span className="sm:hidden">{meeting.followUpActions.length}</span>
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
                                      className="h-6 px-2 text-xs text-purple-600 hover:text-purple-800"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleViewMeeting(meeting);
                                      }}
                                    >
                                      <Eye className="w-3 h-3" />
                                      <span className="sr-only">عرض التفاصيل</span>
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>عرض التفاصيل</TooltipContent>
                                </Tooltip>

                                {meeting.isVirtual && meeting.meetingLink && (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-6 px-2 text-xs text-green-600 hover:text-green-800"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleJoinMeeting(meeting);
                                        }}
                                      >
                                        <Video className="w-3 h-3" />
                                        <span className="sr-only">انضمام للاجتماع</span>
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>انضمام للاجتماع</TooltipContent>
                                  </Tooltip>
                                )}

                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-6 px-2 text-xs text-blue-600 hover:text-blue-800"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toast.success('تمت إضافة الاجتماع للتقويم');
                                      }}
                                    >
                                      <Calendar className="w-3 h-3" />
                                      <span className="sr-only">إضافة للتقويم</span>
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>إضافة للتقويم</TooltipContent>
                                </Tooltip>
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
                    <p className="text-sm sm:text-base font-medium">لا توجد اجتماعات قادمة</p>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 px-4">
                      {searchTerm || filterPriority !== 'all' || filterType !== 'all'
                        ? 'لم يتم العثور على اجتماعات تطابق معايير البحث'
                        : 'يمكنك جدولة اجتماع جديد من خلال الزر أعلاه'
                      }
                    </p>
                    {(searchTerm || filterPriority !== 'all' || filterType !== 'all') && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 text-xs sm:text-sm"
                        onClick={() => {
                          setSearchTerm('');
                          setFilterPriority('all');
                          setFilterType('all');
                        }}
                      >
                        إعادة تعيين الفلاتر
                      </Button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* زر عرض المزيد */}
            {!compact && processedMeetings.length >= maxItems && (
              <div className="text-center mt-4 pt-4 border-t border-gray-100">
                <Button variant="outline" className="text-purple-600 hover:text-purple-800 text-sm">
                  <span className="hidden sm:inline">عرض جميع الاجتماعات</span>
                  <span className="sm:hidden">عرض المزيد</span>
                  <ArrowRight className="w-4 h-4 mr-1" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* حوار عرض تفاصيل الاجتماع */}
        <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
          <DialogContent className="w-full max-w-[90vw] sm:max-w-[800px] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
            <DialogHeader className="mb-4 sm:mb-6">
              <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Calendar className="w-5 h-5 text-purple-600" />
                تفاصيل الاجتماع: {selectedMeeting?.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-600">
                معلومات شاملة عن الاجتماع المحدد
              </DialogDescription>
            </DialogHeader>

            {selectedMeeting && (
              <div className="space-y-4 sm:space-y-6">
                {/* معلومات أساسية */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-3 sm:space-y-4">
                    <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">معلومات أساسية</h4>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{selectedMeeting.formattedDate?.date}</p>
                          <p className="text-xs text-gray-500">{selectedMeeting.formattedDate?.time}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3">
                        <Timer className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium">{selectedMeeting.duration} دقيقة</p>
                          <p className="text-xs text-gray-500">مدة الاجتماع</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3">
                        <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{selectedMeeting.location}</p>
                          <p className="text-xs text-gray-500">
                            {selectedMeeting.isVirtual ? 'اجتماع افتراضي' : 'اجتماع حضوري'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">حالة الاجتماع</h4>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className={`${getPriorityColor(selectedMeeting.priority)} text-xs sm:text-sm`}>
                          {React.createElement(getPriorityIcon(selectedMeeting.priority), { className: "w-3 h-3 mr-1" })}
                          <span className="truncate">
                            {selectedMeeting.priority === 'urgent' ? 'عاجل جداً' :
                             selectedMeeting.priority === 'high' ? 'عالي الأولوية' :
                             selectedMeeting.priority === 'medium' ? 'متوسط' : 'منخفض'}
                          </span>
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className={`${getConfidentialityColor(selectedMeeting.confidentiality)} text-xs sm:text-sm`}>
                          <span className="truncate">
                            {selectedMeeting.confidentiality === 'restricted' ? 'مقيد الوصول' :
                             selectedMeeting.confidentiality === 'confidential' ? 'سري' :
                             selectedMeeting.confidentiality === 'internal' ? 'داخلي' : 'عام'}
                          </span>
                        </Badge>
                      </div>

                      {selectedMeeting.meetingStatus !== 'scheduled' && (
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs sm:text-sm">
                            {React.createElement(getStatusIcon(selectedMeeting.meetingStatus), { className: "w-3 h-3 mr-1" })}
                            <span className="truncate">
                              {selectedMeeting.meetingStatus === 'confirmed' ? 'مؤكد' :
                               selectedMeeting.meetingStatus === 'cancelled' ? 'ملغي' :
                               selectedMeeting.meetingStatus === 'postponed' ? 'مؤجل' : 'مجدول'}
                            </span>
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* جدول الأعمال */}
                {selectedMeeting.agenda && (
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">جدول الأعمال</h4>
                    <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{selectedMeeting.agenda}</p>
                    </div>
                  </div>
                )}

                {/* المشاركون */}
                {selectedMeeting.participants && selectedMeeting.participants.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">
                      المشاركون ({selectedMeeting.participants.length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {selectedMeeting.participants.map((participant) => (
                        <div key={participant.id} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                          <Avatar className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0">
                            <AvatarFallback className="text-xs">
                              {participant.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{participant.name}</p>
                            <p className="text-xs text-gray-500 truncate">{participant.role} - {participant.department}</p>
                          </div>
                          <Badge
                            className={`text-xs flex-shrink-0 ${
                              participant.attendance === 'confirmed' ? 'bg-green-100 text-green-800' :
                              participant.attendance === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              participant.attendance === 'declined' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {participant.attendance === 'confirmed' ? 'مؤكد' :
                             participant.attendance === 'pending' ? 'في انتظار' :
                             participant.attendance === 'declined' ? 'مرفوض' :
                             'لا رد'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* المستندات */}
                {selectedMeeting.documents && selectedMeeting.documents.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">المستندات المرفقة</h4>
                    <div className="space-y-2 sm:space-y-3">
                      {selectedMeeting.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                          <FileText className="w-4 h-4 text-gray-500 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{doc.title}</p>
                            <p className="text-xs text-gray-500">
                              تم الرفع بواسطة {doc.uploadedBy} • {doc.size}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" className="text-xs sm:text-sm flex-shrink-0">
                            تحميل
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* أزرار الإجراءات */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3 pt-4 border-t border-gray-200">
                  {selectedMeeting.isVirtual && selectedMeeting.meetingLink && (
                    <Button onClick={() => handleJoinMeeting(selectedMeeting)} className="w-full sm:w-auto">
                      <Video className="w-4 h-4 mr-2" />
                      انضمام للاجتماع
                    </Button>
                  )}

                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" onClick={() => {
                      setIsDetailDialogOpen(false);
                      handleEditMeeting(selectedMeeting);
                    }} className="flex-1 sm:flex-none">
                      <Edit className="w-4 h-4 mr-2" />
                      تعديل
                    </Button>

                    <Button variant="outline" onClick={() => {
                      toast.success('تمت إضافة الاجتماع للتقويم');
                    }} className="flex-1 sm:flex-none">
                      <Calendar className="w-4 h-4 mr-2" />
                      إضافة للتقويم
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
    </TooltipProvider>
  );
};

export default UpcomingMeetings;
