/**
 * ملف الثوابت والإعدادات الخاص بـ DecisionDashboard
 * يحتوي على جميع الثوابت والتكوينات المستخدمة في النظام
 */

import React from 'react';
import {
  FileText,
  DollarSign,
  Award,
  Target,
  CheckSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Activity
} from 'lucide-react';

// خرائط الألوان والأنماط للحالات
export const STATUS_CONFIG = {
  /** مسودة القرار */
  draft: {
    label: 'مسودة',
    color: 'bg-gray-100 text-gray-800',
    iconColor: 'text-gray-600',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200'
  },
  /** قيد المراجعة */
  review: {
    label: 'قيد المراجعة',
    color: 'bg-blue-100 text-blue-800',
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  /** معتمد */
  approved: {
    label: 'معتمد',
    color: 'bg-green-100 text-green-800',
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  /** منفذ */
  implemented: {
    label: 'منفذ',
    color: 'bg-purple-100 text-purple-800',
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200'
  },
  /** ملغي */
  cancelled: {
    label: 'ملغي',
    color: 'bg-red-100 text-red-800',
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  }
} as const;

// خرائط الألوان والأنماط للأولويات
export const PRIORITY_CONFIG = {
  /** أولوية منخفضة */
  low: {
    label: 'منخفضة',
    color: 'bg-green-100 text-green-800',
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  /** أولوية متوسطة */
  medium: {
    label: 'متوسطة',
    color: 'bg-yellow-100 text-yellow-800',
    iconColor: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200'
  },
  /** أولوية عالية */
  high: {
    label: 'عالية',
    color: 'bg-orange-100 text-orange-800',
    iconColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
  /** أولوية عاجلة */
  urgent: {
    label: 'عاجلة',
    color: 'bg-red-100 text-red-800',
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  }
} as const;

// خرائط الألوان والأيقونات لأنواع القرارات
export const DECISION_TYPE_CONFIG = {
  /** قرار إداري */
  administrative: {
    label: 'إداري',
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    icon: FileText
  },
  /** قرار مالي */
  financial: {
    label: 'مالي',
    color: 'bg-green-50 border-green-200',
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    icon: DollarSign
  },
  /** قرار أكاديمي */
  academic: {
    label: 'أكاديمي',
    color: 'bg-purple-50 border-purple-200',
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    icon: Award
  },
  /** قرار سياسة */
  policy: {
    label: 'سياسة',
    color: 'bg-orange-50 border-orange-200',
    iconColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    icon: Target
  }
} as const;

// إعدادات التنبيهات والإشعارات
export const NOTIFICATION_CONFIG = {
  /** قرارات متأخرة */
  overdue: {
    title: 'قرارات متأخرة',
    color: 'border-l-red-500 bg-red-50',
    icon: AlertTriangle,
    iconColor: 'text-red-600',
    bgColor: 'bg-red-100'
  },
  /** قرارات قيد المراجعة */
  underReview: {
    title: 'قيد المراجعة',
    color: 'border-l-yellow-500 bg-yellow-50',
    icon: Clock,
    iconColor: 'text-yellow-600',
    bgColor: 'bg-yellow-100'
  },
  /** قرارات معتمدة هذا الشهر */
  approvedThisMonth: {
    title: 'معتمدة هذا الشهر',
    color: 'border-l-green-500 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  /** قرارات عالية الأولوية */
  highPriority: {
    title: 'عالية الأولوية',
    color: 'border-l-purple-500 bg-purple-50',
    icon: TrendingUp,
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }
} as const;

// إعدادات التبويبات
export const TABS_CONFIG = [
  {
    value: 'decisions',
    label: 'القرارات',
    icon: CheckSquare
  },
  {
    value: 'tasks',
    label: 'المهام',
    icon: CheckSquare
  },
  {
    value: 'signatures',
    label: 'التصديق',
    icon: React.createElement('div', { className: 'w-4 h-4' }) // Placeholder for Shield icon
  },
  {
    value: 'tracking',
    label: 'التتبع',
    icon: Activity
  }
] as const;

// إعدادات التصدير
export const EXPORT_CONFIG = {
  formats: [
    { value: 'csv', label: 'تصدير CSV', icon: FileText },
    { value: 'excel', label: 'تصدير Excel', icon: FileText },
    { value: 'pdf', label: 'تصدير PDF', icon: FileText }
  ] as const,
  filename: {
    csv: 'قرارات',
    excel: 'قرارات-Excel',
    pdf: 'تقرير-القرارات'
  },
  extension: {
    csv: 'csv',
    excel: 'csv',
    pdf: 'pdf'
  }
} as const;

// إعدادات التحقق من صحة البيانات
export const VALIDATION_CONFIG = {
  title: {
    minLength: 5,
    maxLength: 200,
    required: true
  },
  description: {
    minLength: 10,
    maxLength: 1000,
    required: true
  },
  decisionNumber: {
    pattern: /^[\w\-]+\/\d{4}$/,
    required: true
  },
  budget: {
    min: 0,
    max: 999999999,
    required: false
  }
} as const;

// إعدادات التخطيط المتجاوب
export const RESPONSIVE_CONFIG = {
  breakpoints: {
    mobile: 'xs',
    tablet: 'sm',
    desktop: 'md',
    large: 'lg',
    extraLarge: 'xl',
    ultraWide: '2xl'
  },
  gridColumns: {
    mobile: 1,
    tablet: 2,
    desktop: 3,
    large: 4,
    extraLarge: 5,
    ultraWide: 6
  }
} as const;

// إعدادات الرسوم المتحركة
export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.2,
    normal: 0.5,
    slow: 0.8
  },
  delay: {
    stagger: 0.1,
    card: 0.2,
    dialog: 0.3
  },
  easing: {
    default: [0.4, 0.0, 0.2, 1],
    bounce: [0.68, -0.55, 0.265, 1.55]
  }
} as const;

// إعدادات API والبيانات
export const API_CONFIG = {
  pagination: {
    defaultLimit: 50,
    maxLimit: 100
  },
  staleTime: 5 * 60 * 1000, // 5 دقائق
  retryCount: 3,
  timeout: 30000
} as const;

// إعدادات التواريخ والتوقيت
export const DATE_CONFIG = {
  locale: 'ar-SA',
  timeZone: 'Asia/Riyadh',
  formats: {
    short: { year: 'numeric', month: 'short', day: 'numeric' },
    long: { year: 'numeric', month: 'long', day: 'numeric' },
    full: { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
  }
} as const;

// إعدادات العملة
export const CURRENCY_CONFIG = {
  locale: 'ar-SA',
  currency: 'SAR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
} as const;

// إعدادات الألوان العامة
export const THEME_CONFIG = {
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1'
    },
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d'
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309'
    },
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c'
    }
  }
} as const;
