import React from 'react';
import {
  Activity,
  Mail,
  FileCheck,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Building2,
  AlertTriangle,
  Info,
  Shield,
  Globe,
  Timer,
  Users,
  Clock
} from 'lucide-react';

// دوال مساعدة للأنشطة
export const getActivityIcon = (type: string) => {
  switch (type) {
    case 'مراسلة واردة': return Mail;
    case 'قرار صادر': return FileCheck;
    case 'اجتماع': return Calendar;
    case 'مهمة مكتملة': return CheckCircle2;
    case 'تنبيه أمني': return AlertCircle;
    default: return Activity;
  }
};

export const getStatusColor = (status?: string) => {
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

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'عالي': return 'bg-red-100 text-red-800';
    case 'متوسط': return 'bg-yellow-100 text-yellow-800';
    case 'منخفض': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const getRiskColor = (risk?: string) => {
  switch (risk) {
    case 'critical': return 'bg-red-100 text-red-800 border-red-300';
    case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'low': return 'bg-green-100 text-green-800 border-green-300';
    default: return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

export const getConfidentialityColor = (level?: string) => {
  switch (level) {
    case 'restricted': return 'bg-red-50 text-red-700 border-red-200';
    case 'confidential': return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'internal': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'public': return 'bg-green-50 text-green-700 border-green-200';
    default: return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

export const getRiskIcon = (risk?: string) => {
  switch (risk) {
    case 'critical': return AlertTriangle;
    case 'high': return AlertTriangle;
    case 'medium': return Timer;
    case 'low': return CheckCircle2;
    default: return Info;
  }
};

export const getConfidentialityIcon = (level?: string) => {
  switch (level) {
    case 'restricted': return Shield;
    case 'confidential': return Shield;
    case 'internal': return Users;
    case 'public': return Globe;
    default: return Info;
  }
};

export const getRelativeTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) {
    const overdueDays = Math.abs(diffDays);
    return {
      text: `متأخر ${overdueDays} يوم${overdueDays > 1 ? '' : ''}`,
      overdue: true,
      urgent: overdueDays >= 7
    };
  } else if (diffDays === 0) {
    return { text: 'اليوم', overdue: false, urgent: false };
  } else if (diffDays === 1) {
    return { text: 'غداً', overdue: false, urgent: false };
  } else if (diffDays <= 3) {
    return { text: `بعد ${diffDays} أيام`, overdue: false, urgent: false };
  } else {
    return { text: `بعد ${diffDays} يوم${diffDays > 1 ? '' : ''}`, overdue: false, urgent: false };
  }
};

export const getProgressIndicator = (progress: number) => {
  const percentage = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className={`h-2 rounded-full transition-all duration-300 ${
          percentage < 25 ? 'bg-red-500' :
          percentage < 50 ? 'bg-yellow-500' :
          percentage < 75 ? 'bg-blue-500' :
          'bg-green-500'
        }`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

// دالة لتنسيق التاريخ
export const formatDateTime = (dateString: string) => {
  const date = new Date(dateString);
  return {
    date: date.toLocaleDateString('ar-SA', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    }),
    time: date.toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit'
    })
  };
};
