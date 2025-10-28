/**
 * بيانات محاكاة لمتتبع الميزانية
 * تحتوي على بيانات واقعية للميزانيات والمعاملات المالية
 * في نظام التعليم العالي
 */

// أنواع البيانات
export interface BudgetItem {
  id: string;
  name: string;
  description: string;
  allocatedAmount: number;
  usedAmount: number;
  remainingAmount: number;
  utilizationRate: number;
  category: 'capital' | 'operational' | 'research' | 'infrastructure' | 'administrative' | 'emergency';
  status: 'active' | 'frozen' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
  projectId?: string;
  decisionIds: string[];
  metadata?: Record<string, any>;
}

export interface BudgetTransaction {
  id: string;
  budgetId: string;
  type: 'allocation' | 'expense' | 'transfer' | 'adjustment' | 'refund';
  amount: number;
  description: string;
  reference?: string;
  category: string;
  timestamp: string;
  createdBy: string;
  approvedBy?: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  attachments?: string[];
  metadata?: Record<string, any>;
}

// أسماء الميزانيات الواقعية
const BUDGET_NAMES = [
  'ميزانية تطوير المناهج التعليمية 2024',
  'ميزانية البنية التحتية الرقمية',
  'ميزانية البحث العلمي والتطوير',
  'ميزانية تدريب المعلمين والكوادر',
  'ميزانية الصيانة والتشغيل',
  'ميزانية الشراكات الدولية',
  'ميزانية تطوير المختبرات العلمية',
  'ميزانية الرعاية الطلابية',
  'ميزانية التسويق والتواصل',
  'ميزانية الطوارئ والأزمات',
  'ميزانية تطوير البرامج الأكاديمية',
  'ميزانية التحول الرقمي',
  'ميزانية التعاون مع القطاع الخاص',
  'ميزانية الدراسات العليا والبحث',
  'ميزانية الجودة والاعتماد الأكاديمي'
];

// وصفات الميزانيات
const BUDGET_DESCRIPTIONS = [
  'مخصصة لتطوير وتحديث المناهج التعليمية في جميع التخصصات',
  'تشمل شراء الأجهزة والبرمجيات وتطوير المنصات الإلكترونية',
  'دعم البحوث العلمية والمشاريع التطويرية في الجامعات',
  'تدريب أعضاء هيئة التدريس والموظفين على المهارات الحديثة',
  'صيانة المباني والمرافق والأجهزة في المؤسسات التعليمية',
  'تمويل الشراكات والتعاون مع الجامعات الدولية',
  'تجهيز المختبرات بالأجهزة والمواد الحديثة',
  'دعم الطلاب المحتاجين والأنشطة الطلابية',
  'الترويج للبرامج التعليمية والتواصل مع المجتمع',
  'مواجهة الأزمات والطوارئ في المؤسسات التعليمية',
  'تطوير برامج أكاديمية جديدة ومتخصصة',
  'تحويل الخدمات التعليمية للمنصات الرقمية',
  'شراكات مع الشركات والمؤسسات الخاصة',
  'دعم برامج الماجستير والدكتوراه',
  'ضمان الجودة والحصول على الاعتمادات الأكاديمية'
];

// فئات الميزانيات
const CATEGORIES: BudgetItem['category'][] = [
  'capital', 'operational', 'research', 'infrastructure', 'administrative', 'emergency'
];

// أسماء المستخدمين
const USERS = [
  'د. أحمد محمد علي',
  'د. سارة أحمد حسن',
  'د. محمد عبدالله سالم',
  'أ. فاطمة خالد المطيري',
  'أ. عمر يوسف الخالدي',
  'د. لينا عبدالرحمن',
  'أ. خالد سعد الدوسري'
];

// المعاملات المالية
const TRANSACTION_DESCRIPTIONS = [
  'شراء أجهزة حاسوب للمختبرات',
  'دفع رواتب المدربين الخارجيين',
  'صيانة أنظمة التكييف المركزي',
  'شراء كتب ومراجع علمية',
  'تطوير الموقع الإلكتروني',
  'رسوم اشتراك في المجلات العلمية',
  'شراء مواد كيميائية للمختبرات',
  'تنظيم ورش عمل تدريبية',
  'دفع فواتير الكهرباء والمياه',
  'شراء أثاث مكتبي جديد',
  'تطوير تطبيقات الهواتف الذكية',
  'رسوم سفر للمؤتمرات الدولية',
  'شراء معدات رياضية',
  'تطوير المنصات التعليمية',
  'صيانة الشبكات والخوادم'
];

// فئات المعاملات
const TRANSACTION_CATEGORIES = [
  'معدات وأجهزة',
  'تدريب وتطوير',
  'صيانة وتشغيل',
  'مواد ومستلزمات',
  'تطوير تقني',
  'اشتراكات وخدمات',
  'سفر ومؤتمرات',
  'أثاث وتجهيزات',
  'مرافق عامة',
  'استشارات خارجية'
];

/**
 * إنشاء بيانات ميزانية محاكاة واقعية
 */
export const generateMockBudgetData = (count: number = 15): BudgetItem[] => {
  const budgets: BudgetItem[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const startDate = new Date(now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000);
    const duration = Math.floor(Math.random() * 12) + 3; // 3-15 شهراً
    const endDate = new Date(startDate.getTime() + duration * 30 * 24 * 60 * 60 * 1000);

    const allocatedAmount = Math.floor(Math.random() * 5000000) + 100000; // 100k - 5M ريال
    const usedAmount = Math.floor(allocatedAmount * (Math.random() * 0.9)); // 0-90% مستخدم
    const utilizationRate = (usedAmount / allocatedAmount) * 100;

    // تحديد الحالة بناءً على التاريخ والاستخدام
    let status: BudgetItem['status'] = 'active';
    if (endDate < now) {
      status = utilizationRate > 95 ? 'completed' : 'cancelled';
    } else if (utilizationRate > 95) {
      status = 'completed';
    } else if (utilizationRate < 5 && Math.random() > 0.7) {
      status = 'frozen';
    }

    budgets.push({
      id: `budget_${startDate.getTime()}_${i}`,
      name: BUDGET_NAMES[i % BUDGET_NAMES.length],
      description: BUDGET_DESCRIPTIONS[i % BUDGET_DESCRIPTIONS.length],
      allocatedAmount,
      usedAmount,
      remainingAmount: allocatedAmount - usedAmount,
      utilizationRate,
      category: CATEGORIES[i % CATEGORIES.length],
      status,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      createdAt: startDate.toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: USERS[i % USERS.length],
      approvedBy: Math.random() > 0.3 ? USERS[(i + 1) % USERS.length] : undefined,
      approvedAt: Math.random() > 0.3 ? new Date(startDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      projectId: Math.random() > 0.5 ? `proj_${2024}_${String(i + 1).padStart(3, '0')}` : undefined,
      decisionIds: Math.random() > 0.4 ? [`DEC_2024_${String(Math.floor(Math.random() * 100) + 1).padStart(3, '0')}`] : [],
      metadata: {
        priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
        department: ['الإدارة العامة', 'الكليات', 'البحث العلمي', 'الخدمات الطلابية'][Math.floor(Math.random() * 4)],
        fundingSource: ['الميزانية الحكومية', 'المنح الدولية', 'الشراكات الخاصة'][Math.floor(Math.random() * 3)]
      }
    });
  }

  return budgets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

/**
 * إنشاء معاملات مالية محاكاة
 */
export const generateMockTransactions = (budgets: BudgetItem[], count: number = 100): BudgetTransaction[] => {
  const transactions: BudgetTransaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const budget = budgets[Math.floor(Math.random() * budgets.length)];
    const transactionDate = new Date(now.getTime() - Math.random() * 180 * 24 * 60 * 60 * 1000); // آخر 6 أشهر
    const amount = Math.floor(Math.random() * 50000) + 1000; // 1k - 50k ريال

    // تحديد نوع المعاملة بناءً على نسبة الاستخدام
    let type: BudgetTransaction['type'] = 'expense';
    if (budget.utilizationRate < 20) {
      type = Math.random() > 0.7 ? 'allocation' : 'expense';
    } else if (budget.utilizationRate > 80) {
      type = Math.random() > 0.6 ? 'adjustment' : 'expense';
    }

    transactions.push({
      id: `trans_${transactionDate.getTime()}_${i}`,
      budgetId: budget.id,
      type,
      amount,
      description: TRANSACTION_DESCRIPTIONS[i % TRANSACTION_DESCRIPTIONS.length],
      reference: `REF-${2024}-${String(i + 1).padStart(4, '0')}`,
      category: TRANSACTION_CATEGORIES[i % TRANSACTION_CATEGORIES.length],
      timestamp: transactionDate.toISOString(),
      createdBy: USERS[i % USERS.length],
      approvedBy: Math.random() > 0.2 ? USERS[(i + 1) % USERS.length] : undefined,
      status: Math.random() > 0.1 ? 'completed' : 'approved',
      metadata: {
        paymentMethod: ['تحويل بنكي', 'شيك', 'نقداً', 'بطاقة ائتمان'][Math.floor(Math.random() * 4)],
        vendor: Math.random() > 0.5 ? ['شركة التقنية المتقدمة', 'مؤسسة التطوير التعليمي', 'شركة الحلول الذكية'][Math.floor(Math.random() * 3)] : undefined,
        invoiceNumber: `INV-${2024}-${String(Math.floor(Math.random() * 1000) + 1000)}`
      }
    });
  }

  return transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

/**
 * إنشاء سيناريوهات ميزانية محددة للاختبار
 */
export const generateSpecificBudgetScenarios = () => {
  const scenarios: BudgetItem[] = [];
  const now = new Date();

  // سيناريو 1: ميزانية بحث علمي كبيرة
  scenarios.push({
    id: 'budget_scenario_1',
    name: 'ميزانية البحث العلمي المتقدم 2024',
    description: 'ميزانية مخصصة للبحوث العلمية المتقدمة في الذكاء الاصطناعي والتكنولوجيا',
    allocatedAmount: 5000000,
    usedAmount: 4200000,
    remainingAmount: 800000,
    utilizationRate: 84,
    category: 'research',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: new Date().toISOString(),
    createdBy: 'د. أحمد محمد علي',
    approvedBy: 'د. سارة أحمد حسن',
    approvedAt: '2023-12-15T14:30:00Z',
    projectId: 'proj_2024_001',
    decisionIds: ['DEC_2024_001', 'DEC_2024_015'],
    metadata: {
      priority: 'high',
      department: 'البحث العلمي',
      fundingSource: 'الميزانية الحكومية',
      researchAreas: ['الذكاء الاصطناعي', 'التعلم الآلي', 'البيانات الضخمة']
    }
  });

  // سيناريو 2: ميزانية طوارئ
  scenarios.push({
    id: 'budget_scenario_2',
    name: 'ميزانية الطوارئ والأزمات',
    description: 'ميزانية احتياطية لمواجهة الأزمات والطوارئ في المؤسسات التعليمية',
    allocatedAmount: 2000000,
    usedAmount: 150000,
    remainingAmount: 1850000,
    utilizationRate: 7.5,
    category: 'emergency',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    createdAt: '2023-12-01T11:00:00Z',
    updatedAt: new Date().toISOString(),
    createdBy: 'د. سارة أحمد حسن',
    approvedBy: 'د. أحمد محمد علي',
    approvedAt: '2023-12-16T09:15:00Z',
    decisionIds: ['DEC_2024_002'],
    metadata: {
      priority: 'medium',
      department: 'الإدارة العامة',
      fundingSource: 'الميزانية الحكومية',
      coverage: ['كوارث طبيعية', 'أزمات صحية', 'طوارئ تقنية']
    }
  });

  // سيناريو 3: ميزانية مشروع مكتمل
  scenarios.push({
    id: 'budget_scenario_3',
    name: 'ميزانية تطوير المناهج - المرحلة الأولى',
    description: 'ميزانية مكتملة لتطوير مناهج البرمجة وعلوم الحاسوب',
    allocatedAmount: 1500000,
    usedAmount: 1480000,
    remainingAmount: 20000,
    utilizationRate: 98.7,
    category: 'operational',
    status: 'completed',
    startDate: '2023-06-01',
    endDate: '2023-11-30',
    createdAt: '2023-05-01T08:00:00Z',
    updatedAt: '2023-12-01T16:45:00Z',
    createdBy: 'أ. فاطمة خالد المطيري',
    approvedBy: 'د. أحمد محمد علي',
    approvedAt: '2023-05-15T10:30:00Z',
    projectId: 'proj_2023_045',
    decisionIds: ['DEC_2023_078'],
    metadata: {
      priority: 'high',
      department: 'الكليات',
      fundingSource: 'الميزانية الحكومية',
      deliverables: ['مناهج محدثة', 'كتب دراسية', 'تدريب المعلمين']
    }
  });

  // سيناريو 4: ميزانية مجمدة
  scenarios.push({
    id: 'budget_scenario_4',
    name: 'ميزانية الشراكات الدولية المؤجلة',
    description: 'ميزانية مؤجلة للشراكات الدولية بسبب الظروف الراهنة',
    allocatedAmount: 3000000,
    usedAmount: 50000,
    remainingAmount: 2950000,
    utilizationRate: 1.7,
    category: 'administrative',
    status: 'frozen',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    createdAt: '2023-11-01T14:00:00Z',
    updatedAt: new Date().toISOString(),
    createdBy: 'د. محمد عبدالله سالم',
    projectId: 'proj_2024_023',
    decisionIds: ['DEC_2024_056'],
    metadata: {
      priority: 'low',
      department: 'العلاقات الدولية',
      fundingSource: 'المنح الدولية',
      reason: 'تأجيل بسبب الظروف الدولية'
    }
  });

  return scenarios;
};

/**
 * إنشاء معاملات مالية للسيناريوهات المحددة
 */
export const generateScenarioTransactions = (scenarios: BudgetItem[]): BudgetTransaction[] => {
  const transactions: BudgetTransaction[] = [];
  const now = new Date();

  scenarios.forEach((budget, budgetIndex) => {
    const transactionCount = Math.floor(Math.random() * 8) + 3; // 3-10 معاملات لكل ميزانية

    for (let i = 0; i < transactionCount; i++) {
      const transactionDate = new Date(budget.startDate);
      transactionDate.setDate(transactionDate.getDate() + Math.floor(Math.random() * 180));

      let type: BudgetTransaction['type'] = 'expense';
      let amount: number;

      if (budget.status === 'completed') {
        // معاملات تاريخية للميزانيات المكتملة
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.3 + 0.1)); // 10-40% من الميزانية لكل معاملة
        type = Math.random() > 0.8 ? 'adjustment' : 'expense';
      } else if (budget.status === 'frozen') {
        // معاملات قليلة للميزانيات المجمدة
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.05)); // أقل من 5%
        type = 'expense';
      } else {
        // معاملات نشطة للميزانيات الفعالة
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.15 + 0.05)); // 5-20% من الميزانية
        type = Math.random() > 0.7 ? 'allocation' : 'expense';
      }

      transactions.push({
        id: `trans_scenario_${budgetIndex}_${i}`,
        budgetId: budget.id,
        type,
        amount,
        description: `معاملة مالية - ${TRANSACTION_DESCRIPTIONS[i % TRANSACTION_DESCRIPTIONS.length]}`,
        reference: `REF-${budget.metadata?.department}-${2024}-${String(i + 1).padStart(3, '0')}`,
        category: TRANSACTION_CATEGORIES[i % TRANSACTION_CATEGORIES.length],
        timestamp: transactionDate.toISOString(),
        createdBy: USERS[i % USERS.length],
        approvedBy: Math.random() > 0.3 ? USERS[(i + 1) % USERS.length] : undefined,
        status: budget.status === 'completed' ? 'completed' : (Math.random() > 0.1 ? 'completed' : 'approved'),
        metadata: {
          paymentMethod: ['تحويل بنكي', 'شيك', 'بطاقة ائتمان'][Math.floor(Math.random() * 3)],
          vendor: Math.random() > 0.6 ? ['شركة التقنية المتقدمة', 'مؤسسة التطوير', 'شركة الحلول'][Math.floor(Math.random() * 3)] : undefined
        }
      });
    }
  });

  return transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
