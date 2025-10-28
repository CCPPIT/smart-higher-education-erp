/**
 * ملف أنواع البيانات الخاص بـ DecisionDashboard
 * يحتوي على جميع الأنواع والواجهات المستخدمة في نظام إدارة القرارات
 */

// الأنواع الأساسية للقرارات
export type DecisionType = 'administrative' | 'financial' | 'academic' | 'policy';
export type DecisionPriority = 'low' | 'medium' | 'high' | 'urgent';
export type DecisionStatus = 'draft' | 'review' | 'approved' | 'implemented' | 'cancelled';

// واجهة القرار الأساسية
export interface Decision {
  /** معرف القرار الفريد */
  id: string;
  /** عنوان القرار */
  title: string;
  /** وصف مفصل للقرار */
  description: string;
  /** رقم القرار الرسمي */
  decisionNumber: string;
  /** نوع القرار */
  decisionType: DecisionType;
  /** أولوية القرار */
  priority: DecisionPriority;
  /** حالة القرار الحالية */
  status: DecisionStatus;
  /** الميزانية المخصصة للقرار (اختياري) */
  budget: number | null;
  /** تاريخ التنفيذ المخطط (اختياري) */
  implementationDate: Date | string | null;
  /** معرف المراسلة المرتبطة (اختياري) */
  relatedCorrespondenceId: string | null;
  /** اسم الموظف المعتمد (اختياري) */
  approvedBy: string | null;
  /** تاريخ الاعتماد (اختياري) */
  approvedAt: Date | string | null;
  /** تاريخ إنشاء القرار */
  createdAt: Date | string;
  /** تاريخ آخر تحديث للقرار */
  updatedAt: Date | string;
}

// واجهة إحصائيات القرارات
export interface DecisionStats {
  /** إجمالي عدد القرارات */
  total: number;
  /** عدد القرارات في المسودة */
  draft: number;
  /** عدد القرارات قيد المراجعة */
  review: number;
  /** عدد القرارات المعتمدة */
  approved: number;
  /** عدد القرارات المنفذة */
  implemented: number;
  /** عدد القرارات الملغاة */
  cancelled: number;
  /** إجمالي الميزانية المخصصة */
  budget: number;
}

// واجهة خاصية المكون الرئيسي
export interface DecisionDashboardProps {
  /** أصناف CSS إضافية للمكون */
  className?: string;
}

// واجهة حالة النموذج
export interface DecisionFormState {
  /** عنوان القرار */
  title: string;
  /** وصف القرار */
  description: string;
  /** نوع القرار */
  decisionType: DecisionType;
  /** أولوية القرار */
  priority: DecisionPriority;
  /** رقم القرار */
  decisionNumber: string;
  /** الميزانية المخصصة */
  budget: number;
  /** تاريخ التنفيذ */
  implementationDate: string;
}

// واجهة فلاتر البحث
export interface DecisionFilters {
  /** نص البحث */
  searchQuery: string;
  /** فلتر الحالة */
  statusFilter: string;
  /** فلتر النوع */
  typeFilter: string;
  /** فلتر الأولوية */
  priorityFilter: string;
  /** فلتر تاريخ الإنشاء من */
  createdFrom?: string;
  /** فلتر تاريخ الإنشاء إلى */
  createdTo?: string;
  /** فلتر الحد الأدنى للميزانية */
  minBudget?: number;
  /** فلتر الحد الأقصى للميزانية */
  maxBudget?: number;
  /** فلتر المعتمد من */
  approvedBy?: string;
}

// واجهة إعدادات التصدير
export type ExportFormat = 'csv' | 'excel' | 'pdf';

// واجهة عنصر القائمة المنسدلة
export interface DropdownItem {
  /** قيمة العنصر */
  value: string;
  /** النص المعروض */
  label: string;
  /** أيقونة العنصر (اختياري) */
  icon?: React.ReactNode;
}

// واجهة إحصائيات متقدمة
export interface AdvancedStats extends DecisionStats {
  /** التوزيع الشهري للقرارات */
  monthlyDistribution: Record<string, number>;
  /** نسبة الكفاءة العامة */
  efficiencyRate: string;
  /** متوسط وقت الاعتماد */
  averageApprovalTime: string;
  /** نسبة استغلال الميزانية */
  budgetUtilizationRate: string;
  /** أفضل الموظفين أداءً */
  topPerformers: Array<{
    /** اسم الموظف */
    name: string;
    /** عدد القرارات */
    decisionsCount: number;
    /** نسبة الكفاءة */
    efficiency: string;
  }>;
}

// واجهة بيانات التقرير
export interface ReportData {
  /** عنوان التقرير */
  title: string;
  /** تاريخ إنشاء التقرير */
  generatedAt: string;
  /** ملخص التقرير */
  summary: {
    /** إجمالي القرارات */
    totalDecisions: number;
    /** القرارات المعتمدة */
    approvedDecisions: number;
    /** القرارات المنفذة */
    implementedDecisions: number;
    /** إجمالي الميزانية */
    totalBudget: string;
    /** متوسط الميزانية */
    averageBudget: string;
  };
  /** قائمة القرارات */
  decisions: Decision[];
  /** الإحصائيات التفصيلية */
  statistics: {
    /** إحصائيات حسب النوع */
    byType: Record<DecisionType, number>;
    /** إحصائيات حسب الأولوية */
    byPriority: Record<DecisionPriority, number>;
    /** إحصائيات حسب الحالة */
    byStatus: Record<DecisionStatus, number>;
  };
  /** التوصيات */
  recommendations: string[];
}

// واجهة خاصية مكون البطاقة
export interface DecisionCardProps {
  /** بيانات القرار */
  decision: Decision;
  /** دالة العرض */
  onView: (decision: Decision) => void;
  /** دالة التعديل */
  onEdit: (decision: Decision) => void;
  /** دالة الاعتماد */
  onApprove: (decisionId: string) => void;
  /** دالة الحذف */
  onDelete: (decisionId: string) => void;
  /** أصناف CSS إضافية */
  className?: string;
}

// واجهة خاصية مكون النموذج
export interface DecisionFormProps {
  /** حالة النموذج */
  formState: DecisionFormState;
  /** دالة تحديث الحالة */
  onChange: (field: keyof DecisionFormState, value: any) => void;
  /** دالة الإرسال */
  onSubmit: () => void;
  /** دالة إغلاق النافذة */
  onClose: () => void;
  /** حالة التحميل */
  isLoading?: boolean;
  /** الأخطاء */
  errors?: Partial<Record<keyof DecisionFormState, string>>;
  /** وضع التعديل */
  isEdit?: boolean;
  /** حالة فتح النافذة */
  isOpen: boolean;
}

// واجهة خاصية مكون الفلاتر
export interface DecisionFiltersProps {
  /** حالة الفلاتر */
  filters: DecisionFilters;
  /** دالة تحديث الفلاتر */
  onFiltersChange: (filters: Partial<DecisionFilters>) => void;
  /** دالة إعادة التعيين */
  onReset: () => void;
  /** عدد النتائج */
  resultsCount: number;
}

// واجهة خاصية مكون الإحصائيات
export interface DecisionStatsProps {
  /** بيانات الإحصائيات */
  stats: DecisionStats;
  /** إحصائيات متقدمة (اختياري) */
  advancedStats?: AdvancedStats;
  /** دالة توليد التقرير */
  onGenerateReport: (format: ExportFormat) => void;
  /** حالة التحميل */
  isLoading?: boolean;
}

// واجهة خاصية مكون قائمة القرارات
export interface DecisionListProps {
  /** قائمة القرارات */
  decisions: Decision[];
  /** دالة العرض */
  onView: (decision: Decision) => void;
  /** دالة التعديل */
  onEdit: (decision: Decision) => void;
  /** دالة الاعتماد */
  onApprove: (decisionId: string) => void;
  /** دالة الحذف */
  onDelete: (decisionId: string) => void;
  /** دالة تحديث الحالة */
  onStatusUpdate: (decisionId: string, status: DecisionStatus) => void;
  /** حالة التحميل */
  isLoading?: boolean;
  /** رسالة عدم وجود نتائج */
  emptyMessage?: string;
}

// واجهة خاصية مكون نافذة العرض
export interface DecisionViewDialogProps {
  /** القرار المحدد */
  decision: Decision | null;
  /** حالة الفتح */
  isOpen: boolean;
  /** دالة الإغلاق */
  onClose: () => void;
  /** دالة الاعتماد */
  onApprove: (decisionId: string) => void;
  /** دالة التعديل */
  onEdit: (decision: Decision) => void;
}

// واجهة خاصية مكون نافذة تأكيد الحذف
export interface DecisionDeleteDialogProps {
  /** القرار المراد حذفه */
  decision: Decision | null;
  /** حالة الفتح */
  isOpen: boolean;
  /** دالة الإغلاق */
  onClose: () => void;
  /** دالة التأكيد والحذف */
  onConfirm: (decisionId: string) => void;
  /** حالة التحميل */
  isLoading?: boolean;
}

// واجهة خاصية مكون التصدير
export interface ExportDropdownProps {
  /** دالة التصدير */
  onExport: (format: ExportFormat) => void;
  /** حالة التحميل */
  isLoading?: boolean;
  /** التنسيقات المدعومة */
  supportedFormats?: ExportFormat[];
}

// واجهة خاصية مكون التتبع
export interface DecisionTrackingProps {
  /** قائمة القرارات */
  decisions: Decision[];
  /** دالة تنسيق التاريخ */
  formatDate: (date: string | Date) => string;
}

// واجهة خاصية مكون مؤشرات الأداء
export interface PerformanceIndicatorsProps {
  /** قائمة القرارات */
  decisions: Decision[];
  /** دالة تنسيق التاريخ */
  formatDate: (date: string | Date) => string;
}

// واجهة خاصية مكون الأنشطة الحديثة
export interface RecentActivityProps {
  /** قائمة القرارات */
  decisions: Decision[];
  /** عدد العناصر المعروضة */
  maxItems?: number;
  /** دالة تنسيق التاريخ */
  formatDate: (date: string | Date) => string;
}
