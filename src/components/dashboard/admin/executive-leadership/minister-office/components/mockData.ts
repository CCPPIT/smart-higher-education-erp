// استيراد أنواع البيانات من ملف types.ts
import { Decision, DecisionStats } from './types';

// بيانات تجريبية للقرارات الوزارية
export const mockDecisions: Decision[] = [
  {
    id: '1',
    title: 'تطوير المناهج الدراسية للمرحلة الثانوية',
    description: 'قرار وزاري بتطوير وتحديث المناهج الدراسية للمرحلة الثانوية لتتوافق مع متطلبات سوق العمل واحتياجات التنمية المستدامة',
    decisionNumber: '456/2024',
    decisionType: 'academic',
    priority: 'high',
    status: 'approved',
    budget: 2500000,
    implementationDate: '2024-09-01',
    approvedBy: 'معالي وزير التعليم العالي',
    approvedAt: '2024-01-15T10:30:00Z',
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'إنشاء مركز البحوث والابتكار التكنولوجي',
    description: 'قرار بإنشاء مركز متخصص في البحوث التكنولوجية والابتكار لتعزيز القدرات البحثية في المجالات التقنية الحديثة',
    decisionNumber: '789/2024',
    decisionType: 'policy',
    priority: 'urgent',
    status: 'implemented',
    budget: 5000000,
    implementationDate: '2024-03-15',
    approvedBy: 'مجلس الوزراء',
    approvedAt: '2024-02-20T14:00:00Z',
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-03-15T16:00:00Z'
  },
  {
    id: '3',
    title: 'تحديث نظام الرواتب والحوافز للعاملين',
    description: 'مراجعة شاملة لنظام الرواتب والحوافز لضمان العدالة والتحفيز للعاملين في القطاع التعليمي العالي',
    decisionNumber: '234/2024',
    decisionType: 'financial',
    priority: 'medium',
    status: 'review',
    budget: 1200000,
    implementationDate: '2024-07-01',
    approvedBy: 'لجنة الشؤون المالية',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-15T11:00:00Z'
  },
  {
    id: '4',
    title: 'توسيع برنامج الابتعاث الخارجي',
    description: 'زيادة عدد المبتعثين للدراسات العليا في التخصصات الحيوية لدعم خطط التنمية الوطنية',
    decisionNumber: '567/2024',
    decisionType: 'academic',
    priority: 'high',
    status: 'approved',
    budget: 8000000,
    implementationDate: '2024-09-01',
    approvedBy: 'معالي وزير التعليم العالي',
    approvedAt: '2024-02-10T13:00:00Z',
    createdAt: '2024-01-25T08:30:00Z',
    updatedAt: '2024-02-10T13:00:00Z'
  },
  {
    id: '5',
    title: 'إنشاء نظام إدارة الجودة الشاملة',
    description: 'تطبيق نظام إدارة الجودة الشاملة في جميع المؤسسات التعليمية العالية لضمان جودة التعليم والخدمات',
    decisionNumber: '890/2024',
    decisionType: 'administrative',
    priority: 'medium',
    status: 'draft',
    budget: 1500000,
    implementationDate: '2024-10-01',
    createdAt: '2024-03-10T14:00:00Z',
    updatedAt: '2024-03-10T14:00:00Z'
  },
  {
    id: '6',
    title: 'تطوير البنية التحتية الرقمية',
    description: 'تحديث وتطوير البنية التحتية الرقمية في الجامعات والكليات لمواكبة التطورات التكنولوجية',
    decisionNumber: '123/2024',
    decisionType: 'policy',
    priority: 'high',
    status: 'implemented',
    budget: 3500000,
    implementationDate: '2024-01-15',
    approvedBy: 'مجلس الجامعات',
    approvedAt: '2023-12-20T15:00:00Z',
    createdAt: '2023-12-01T09:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '7',
    title: 'برنامج تدريب المعلمين الجدد',
    description: 'إطلاق برنامج تدريب شامل للمعلمين الجدد في التعليم العالي لضمان جودة التعليم والتدريس',
    decisionNumber: '345/2024',
    decisionType: 'academic',
    priority: 'medium',
    status: 'approved',
    budget: 900000,
    implementationDate: '2024-08-01',
    approvedBy: 'لجنة التعليم العالي',
    approvedAt: '2024-03-05T11:30:00Z',
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-03-05T11:30:00Z'
  },
  {
    id: '8',
    title: 'إعادة هيكلة الإدارات المالية',
    description: 'إعادة هيكلة شاملة للإدارات المالية في الوزارة لتحسين الكفاءة والفعالية في إدارة الموارد المالية',
    decisionNumber: '678/2024',
    decisionType: 'administrative',
    priority: 'low',
    status: 'cancelled',
    budget: 500000,
    implementationDate: '2024-06-01',
    approvedBy: 'الإدارة العليا',
    approvedAt: '2024-01-30T09:00:00Z',
    createdAt: '2024-01-20T13:00:00Z',
    updatedAt: '2024-02-28T16:00:00Z'
  }
];

// دالة للحصول على إحصائيات القرارات
export const getDecisionStats = () => {
  return {
    total: mockDecisions.length,
    draft: mockDecisions.filter(d => d.status === 'draft').length,
    review: mockDecisions.filter(d => d.status === 'review').length,
    approved: mockDecisions.filter(d => d.status === 'approved').length,
    implemented: mockDecisions.filter(d => d.status === 'implemented').length,
    cancelled: mockDecisions.filter(d => d.status === 'cancelled').length,
    budget: mockDecisions.reduce((sum, d) => sum + (d.budget || 0), 0)
  };
};

// بيانات إضافية للتطوير والاختبار
export const decisionTypes = [
  { value: 'administrative', label: 'إداري', color: 'bg-blue-100 text-blue-800' },
  { value: 'financial', label: 'مالي', color: 'bg-green-100 text-green-800' },
  { value: 'academic', label: 'أكاديمي', color: 'bg-purple-100 text-purple-800' },
  { value: 'policy', label: 'سياسة', color: 'bg-orange-100 text-orange-800' }
];

export const priorityLevels = [
  { value: 'low', label: 'منخفضة', color: 'bg-green-100 text-green-800' },
  { value: 'medium', label: 'متوسطة', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'high', label: 'عالية', color: 'bg-orange-100 text-orange-800' },
  { value: 'urgent', label: 'عاجلة', color: 'bg-red-100 text-red-800' }
];

export const statusTypes = [
  { value: 'draft', label: 'مسودة', color: 'bg-gray-100 text-gray-800' },
  { value: 'review', label: 'قيد المراجعة', color: 'bg-blue-100 text-blue-800' },
  { value: 'approved', label: 'معتمد', color: 'bg-green-100 text-green-800' },
  { value: 'implemented', label: 'منفذ', color: 'bg-purple-100 text-purple-800' },
  { value: 'cancelled', label: 'ملغي', color: 'bg-red-100 text-red-800' }
];
