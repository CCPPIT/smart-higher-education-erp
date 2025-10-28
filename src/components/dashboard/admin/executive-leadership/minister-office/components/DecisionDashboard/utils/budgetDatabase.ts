/**
 * إدخال البيانات الحقيقية لقاعدة البيانات
 * يحتوي على دوال لإدخال البيانات الأولية والمحاكاة
 */

import { BudgetItem, BudgetTransaction } from '../hooks/useBudgetTracker';

/**
 * إدخال البيانات الأولية للميزانيات
 */
export const insertInitialBudgetData = async (): Promise<BudgetItem[]> => {
  const initialBudgets: Omit<BudgetItem, 'id' | 'createdAt' | 'updatedAt' | 'utilizationRate' | 'remainingAmount'>[] = [
    {
      name: 'ميزانية تطوير المناهج التعليمية 2024',
      description: 'ميزانية مخصصة لتطوير وتحديث المناهج التعليمية في جميع التخصصات العلمية والأدبية',
      allocatedAmount: 2500000,
      usedAmount: 2100000,
      category: 'operational',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. أحمد محمد علي',
      approvedBy: 'د. سارة أحمد حسن',
      approvedAt: '2023-12-15T10:30:00Z',
      projectId: 'PROJ_2024_001',
      decisionIds: ['DEC_2024_001', 'DEC_2024_015'],
      metadata: {
        priority: 'high',
        department: 'الكليات',
        fundingSource: 'الميزانية الحكومية',
        targetAudience: 'جميع الطلاب',
        subjects: ['الرياضيات', 'الفيزياء', 'الكيمياء', 'الأحياء', 'العربية', 'الإنجليزية']
      }
    },
    {
      name: 'ميزانية البنية التحتية الرقمية',
      description: 'تطوير البنية التحتية الرقمية وشراء الأجهزة والبرمجيات الحديثة للمؤسسات التعليمية',
      allocatedAmount: 8000000,
      usedAmount: 6400000,
      category: 'infrastructure',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. سارة أحمد حسن',
      approvedBy: 'د. أحمد محمد علي',
      approvedAt: '2023-12-10T14:15:00Z',
      projectId: 'PROJ_2024_002',
      decisionIds: ['DEC_2024_002', 'DEC_2024_003'],
      metadata: {
        priority: 'high',
        department: 'تقنية المعلومات',
        fundingSource: 'الميزانية الحكومية',
        equipment: ['حواسيب', 'خوادم', 'شبكات', 'برمجيات', 'أنظمة أمان'],
        institutions: ['جميع الجامعات الحكومية', 'الكليات التقنية']
      }
    },
    {
      name: 'ميزانية البحث العلمي والتطوير',
      description: 'دعم البحوث العلمية والمشاريع التطويرية في الجامعات والمراكز البحثية',
      allocatedAmount: 5000000,
      usedAmount: 4200000,
      category: 'research',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. محمد عبدالله سالم',
      approvedBy: 'د. أحمد محمد علي',
      approvedAt: '2023-12-12T09:45:00Z',
      projectId: 'PROJ_2024_003',
      decisionIds: ['DEC_2024_004'],
      metadata: {
        priority: 'high',
        department: 'البحث العلمي',
        fundingSource: 'الميزانية الحكومية',
        researchAreas: ['الذكاء الاصطناعي', 'الطاقة المتجددة', 'الطب الحيوي', 'البيئة'],
        grants: ['منح دراسية', 'منح بحثية', 'جوائز علمية']
      }
    },
    {
      name: 'ميزانية تدريب المعلمين والكوادر',
      description: 'تدريب أعضاء هيئة التدريس والموظفين على المهارات الحديثة والتقنيات التعليمية',
      allocatedAmount: 1500000,
      usedAmount: 1200000,
      category: 'administrative',
      status: 'active',
      startDate: '2024-03-01',
      endDate: '2024-11-30',
      createdBy: 'أ. فاطمة خالد المطيري',
      approvedBy: 'د. سارة أحمد حسن',
      approvedAt: '2024-02-20T11:00:00Z',
      decisionIds: ['DEC_2024_005'],
      metadata: {
        priority: 'medium',
        department: 'التطوير المهني',
        fundingSource: 'الميزانية الحكومية',
        trainingTypes: ['تقنيات التعليم', 'البحث الأكاديمي', 'الإدارة التعليمية', 'اللغات'],
        participants: ['أعضاء هيئة التدريس', 'الموظفون الإداريون', 'الباحثون']
      }
    },
    {
      name: 'ميزانية الصيانة والتشغيل',
      description: 'صيانة المباني والمرافق والأجهزة في المؤسسات التعليمية',
      allocatedAmount: 3000000,
      usedAmount: 1800000,
      category: 'operational',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'أ. عمر يوسف الخالدي',
      approvedBy: 'د. محمد عبدالله سالم',
      approvedAt: '2023-12-18T16:30:00Z',
      projectId: 'PROJ_2024_004',
      decisionIds: ['DEC_2024_006'],
      metadata: {
        priority: 'medium',
        department: 'المرافق والصيانة',
        fundingSource: 'الميزانية الحكومية',
        maintenanceTypes: ['مباني', 'أجهزة', 'مرافق', 'شبكات', 'أنظمة أمان'],
        schedule: 'شهرية وسنوية'
      }
    },
    {
      name: 'ميزانية الشراكات الدولية',
      description: 'تمويل الشراكات والتعاون مع الجامعات والمؤسسات الدولية',
      allocatedAmount: 2000000,
      usedAmount: 400000,
      category: 'administrative',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. لينا عبدالرحمن',
      approvedBy: 'د. أحمد محمد علي',
      approvedAt: '2023-12-14T13:20:00Z',
      decisionIds: ['DEC_2024_007'],
      metadata: {
        priority: 'medium',
        department: 'العلاقات الدولية',
        fundingSource: 'الميزانية الحكومية',
        partnershipTypes: ['تبادل طلابي', 'برامج مشتركة', 'مؤتمرات دولية', 'زيارات أكاديمية'],
        countries: ['الولايات المتحدة', 'بريطانيا', 'ألمانيا', 'فرنسا', 'اليابان', 'أستراليا']
      }
    },
    {
      name: 'ميزانية تطوير المختبرات العلمية',
      description: 'تجهيز المختبرات بالأجهزة والمواد الحديثة للتخصصات العلمية',
      allocatedAmount: 4000000,
      usedAmount: 3600000,
      category: 'capital',
      status: 'active',
      startDate: '2024-02-01',
      endDate: '2024-10-31',
      createdBy: 'أ. خالد سعد الدوسري',
      approvedBy: 'د. سارة أحمد حسن',
      approvedAt: '2024-01-25T10:15:00Z',
      projectId: 'PROJ_2024_005',
      decisionIds: ['DEC_2024_008'],
      metadata: {
        priority: 'high',
        department: 'الكليات العلمية',
        fundingSource: 'الميزانية الحكومية',
        labTypes: ['كيمياء', 'فيزياء', 'أحياء', 'حاسوب', 'هندسة'],
        equipment: ['أجهزة تحليل', 'مجهرات', 'حواسيب عالية الأداء', 'أجهزة قياس']
      }
    },
    {
      name: 'ميزانية الرعاية الطلابية',
      description: 'دعم الطلاب المحتاجين والأنشطة الطلابية والخدمات الاجتماعية',
      allocatedAmount: 1200000,
      usedAmount: 900000,
      category: 'operational',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. نوف مشعل العنزي',
      approvedBy: 'د. أحمد محمد علي',
      approvedAt: '2023-12-16T15:45:00Z',
      decisionIds: ['DEC_2024_009'],
      metadata: {
        priority: 'medium',
        department: 'شؤون الطلاب',
        fundingSource: 'الميزانية الحكومية',
        supportTypes: ['مساعدات مالية', 'سكن جامعي', 'وجبات غذائية', 'أنشطة رياضية', 'دعم نفسي'],
        targetGroups: ['الطلاب المحتاجون', 'الطلاب المتفوقون', 'الطلاب ذوي الاحتياجات الخاصة']
      }
    },
    {
      name: 'ميزانية التسويق والتواصل',
      description: 'الترويج للبرامج التعليمية والتواصل مع المجتمع والجهات المعنية',
      allocatedAmount: 800000,
      usedAmount: 600000,
      category: 'administrative',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'أ. عبدالعزيز فيصل القحطاني',
      approvedBy: 'د. محمد عبدالله سالم',
      approvedAt: '2023-12-20T12:00:00Z',
      decisionIds: ['DEC_2024_010'],
      metadata: {
        priority: 'low',
        department: 'التسويق والإعلام',
        fundingSource: 'الميزانية الحكومية',
        activities: ['حملات إعلامية', 'موقع إلكتروني', 'وسائل تواصل اجتماعي', 'فعاليات عامة', 'نشرات إعلانية'],
        targetAudience: ['الطلاب المحتملون', 'أولياء الأمور', 'المجتمع المحلي', 'الجهات الحكومية']
      }
    },
    {
      name: 'ميزانية الطوارئ والأزمات',
      description: 'ميزانية احتياطية لمواجهة الأزمات والطوارئ في المؤسسات التعليمية',
      allocatedAmount: 2000000,
      usedAmount: 150000,
      category: 'emergency',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      createdBy: 'د. ريم أسامة الشهري',
      approvedBy: 'د. أحمد محمد علي',
      approvedAt: '2023-12-08T11:30:00Z',
      decisionIds: ['DEC_2024_011'],
      metadata: {
        priority: 'medium',
        department: 'إدارة الأزمات',
        fundingSource: 'الميزانية الحكومية',
        emergencyTypes: ['كوارث طبيعية', 'أزمات صحية', 'حوادث تقنية', 'أزمات أمنية'],
        responsePlan: ['إخلاء', 'إسعاف', 'تواصل', 'دعم نفسي']
      }
    }
  ];

  // تحويل البيانات وإضافة المعرفات
  const budgetsWithIds: BudgetItem[] = initialBudgets.map((budget, index) => ({
    ...budget,
    id: `budget_initial_${index + 1}`,
    createdAt: `2023-12-${String(index + 1).padStart(2, '0')}T10:00:00Z`,
    updatedAt: new Date().toISOString(),
    utilizationRate: (budget.usedAmount / budget.allocatedAmount) * 100,
    remainingAmount: budget.allocatedAmount - budget.usedAmount
  }));

  // محاكاة حفظ في قاعدة البيانات
  console.log('📊 إدخال البيانات الأولية للميزانيات:');
  budgetsWithIds.forEach(budget => {
    console.log(`- ${budget.name}: ${budget.allocatedAmount.toLocaleString()} ريال (${budget.utilizationRate.toFixed(1)}% مستخدم)`);
  });

  return budgetsWithIds;
};

/**
 * إدخال المعاملات المالية الأولية
 */
export const insertInitialTransactions = async (budgets: BudgetItem[]): Promise<BudgetTransaction[]> => {
  const transactions: BudgetTransaction[] = [];

  // إنشاء معاملات لكل ميزانية
  budgets.forEach((budget, budgetIndex) => {
    const transactionCount = Math.floor(Math.random() * 8) + 3; // 3-10 معاملات لكل ميزانية

    for (let i = 0; i < transactionCount; i++) {
      const transactionDate = new Date(budget.startDate);
      transactionDate.setDate(transactionDate.getDate() + Math.floor(Math.random() * 300)); // توزيع على مدار العام

      let type: BudgetTransaction['type'] = 'expense';
      let amount: number;

      // تحديد نوع المعاملة بناءً على نسبة الاستخدام
      if (budget.utilizationRate < 20) {
        type = Math.random() > 0.7 ? 'allocation' : 'expense';
      } else if (budget.utilizationRate > 80) {
        type = Math.random() > 0.6 ? 'adjustment' : 'expense';
      }

      // حساب المبلغ
      if (type === 'allocation') {
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.3 + 0.1)); // 10-40% إضافية
      } else if (type === 'expense') {
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.25 + 0.05)); // 5-30% من الميزانية
      } else {
        amount = Math.floor(budget.allocatedAmount * (Math.random() * 0.1)); // تعديل أصغر
      }

      const descriptions = [
        'شراء أجهزة ومعدات',
        'دفع فواتير الخدمات',
        'رواتب ومكافآت',
        'صيانة وإصلاحات',
        'تطوير وتحديث',
        'تدريب وورش عمل',
        'مواد ومستلزمات',
        'سفر وانتقالات',
        'استشارات خارجية',
        'تراخيص واشتراكات'
      ];

      const categories = [
        'معدات وأجهزة',
        'خدمات عامة',
        'موارد بشرية',
        'صيانة وتشغيل',
        'تطوير تقني',
        'تدريب وتطوير',
        'مواد ومستلزمات',
        'سفر ومؤتمرات',
        'استشارات',
        'اشتراكات'
      ];

      transactions.push({
        id: `trans_initial_${budgetIndex}_${i}`,
        budgetId: budget.id,
        type,
        amount,
        description: descriptions[i % descriptions.length],
        reference: `REF-2024-${String(budgetIndex + 1).padStart(3, '0')}-${String(i + 1).padStart(3, '0')}`,
        category: categories[i % categories.length],
        timestamp: transactionDate.toISOString(),
        createdBy: ['د. أحمد محمد علي', 'د. سارة أحمد حسن', 'د. محمد عبدالله سالم', 'أ. فاطمة خالد المطيري'][Math.floor(Math.random() * 4)],
        approvedBy: Math.random() > 0.3 ? 'د. أحمد محمد علي' : undefined,
        status: Math.random() > 0.05 ? 'completed' : 'approved',
        metadata: {
          paymentMethod: ['تحويل بنكي', 'شيك', 'نقداً', 'بطاقة ائتمان'][Math.floor(Math.random() * 4)],
          vendor: Math.random() > 0.5 ? [
            'شركة التقنية المتقدمة',
            'مؤسسة التطوير التعليمي',
            'شركة الحلول الذكية',
            'مجموعة الخدمات التقنية'
          ][Math.floor(Math.random() * 4)] : undefined,
          invoiceNumber: `INV-2024-${String(Math.floor(Math.random() * 9999) + 1000)}`
        }
      });
    }
  });

  // ترتيب المعاملات حسب التاريخ
  const sortedTransactions = transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  console.log('💳 إدخال المعاملات المالية:');
  console.log(`- إجمالي المعاملات: ${sortedTransactions.length}`);
  console.log(`- إجمالي المبالغ: ${sortedTransactions.reduce((sum, t) => sum + t.amount, 0).toLocaleString()} ريال`);

  return sortedTransactions;
};

/**
 * إدخال بيانات تجريبية شاملة
 */
export const initializeBudgetSystem = async (): Promise<{
  budgets: BudgetItem[];
  transactions: BudgetTransaction[];
  summary: {
    totalBudgets: number;
    totalAllocated: number;
    totalUsed: number;
    averageUtilization: number;
    activeBudgets: number;
    completedBudgets: number;
  };
}> => {
  console.log('🚀 بدء تهيئة نظام الميزانية...');

  // إدخال الميزانيات
  const budgets = await insertInitialBudgetData();

  // إدخال المعاملات
  const transactions = await insertInitialTransactions(budgets);

  // حساب الملخص
  const summary = {
    totalBudgets: budgets.length,
    totalAllocated: budgets.reduce((sum, b) => sum + b.allocatedAmount, 0),
    totalUsed: budgets.reduce((sum, b) => sum + b.usedAmount, 0),
    averageUtilization: budgets.reduce((sum, b) => sum + b.utilizationRate, 0) / budgets.length,
    activeBudgets: budgets.filter(b => b.status === 'active').length,
    completedBudgets: budgets.filter(b => b.status === 'completed').length
  };

  console.log('✅ تم تهيئة نظام الميزانية بنجاح!');
  console.log('📋 ملخص النظام:', summary);

  return {
    budgets,
    transactions,
    summary
  };
};

/**
 * تحديث البيانات الدوري
 */
export const updateBudgetData = async (budgets: BudgetItem[], transactions: BudgetTransaction[]) => {
  console.log('🔄 تحديث البيانات المالية...');

  // محاكاة تحديث الميزانيات
  const updatedBudgets = budgets.map(budget => ({
    ...budget,
    updatedAt: new Date().toISOString(),
    usedAmount: budget.usedAmount + Math.floor(Math.random() * 10000), // إضافة استخدام عشوائي
    utilizationRate: 0, // سيتم إعادة حسابه
    remainingAmount: 0 // سيتم إعادة حسابه
  })).map(budget => ({
    ...budget,
    utilizationRate: (budget.usedAmount / budget.allocatedAmount) * 100,
    remainingAmount: budget.allocatedAmount - budget.usedAmount
  }));

  console.log(`✅ تم تحديث ${updatedBudgets.length} ميزانية`);

  return updatedBudgets;
};

/**
 * إنشاء تقرير مالي شامل
 */
export const generateBudgetReport = (budgets: BudgetItem[], transactions: BudgetTransaction[]) => {
  const report = {
    generatedAt: new Date().toISOString(),
    period: '2024',
    summary: {
      totalBudgets: budgets.length,
      totalAllocated: budgets.reduce((sum, b) => sum + b.allocatedAmount, 0),
      totalUsed: budgets.reduce((sum, b) => sum + b.usedAmount, 0),
      totalRemaining: budgets.reduce((sum, b) => sum + b.remainingAmount, 0),
      averageUtilization: budgets.reduce((sum, b) => sum + b.utilizationRate, 0) / budgets.length
    },
    breakdownByCategory: budgets.reduce((acc, budget) => {
      if (!acc[budget.category]) {
        acc[budget.category] = {
          count: 0,
          allocated: 0,
          used: 0,
          utilization: 0
        };
      }
      acc[budget.category].count++;
      acc[budget.category].allocated += budget.allocatedAmount;
      acc[budget.category].used += budget.usedAmount;
      acc[budget.category].utilization = (acc[budget.category].used / acc[budget.category].allocated) * 100;
      return acc;
    }, {} as Record<string, any>),
    breakdownByStatus: budgets.reduce((acc, budget) => {
      acc[budget.status] = (acc[budget.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    topPerformers: budgets
      .filter(b => b.utilizationRate > 80)
      .sort((a, b) => b.utilizationRate - a.utilizationRate)
      .slice(0, 5),
    underPerformers: budgets
      .filter(b => b.utilizationRate < 20)
      .sort((a, b) => a.utilizationRate - b.utilizationRate)
      .slice(0, 5),
    monthlyTrends: generateMonthlyTrends(budgets),
    recentTransactions: transactions.slice(0, 10),
    alerts: generateAlerts(budgets)
  };

  console.log('📊 تم إنشاء التقرير المالي:');
  console.log(`- إجمالي الميزانيات: ${report.summary.totalBudgets}`);
  console.log(`- إجمالي المخصص: ${report.summary.totalAllocated.toLocaleString()} ريال`);
  console.log(`- متوسط الاستخدام: ${report.summary.averageUtilization.toFixed(1)}%`);

  return report;
};

/**
 * إنشاء الاتجاهات الشهرية
 */
function generateMonthlyTrends(budgets: BudgetItem[]) {
  const trends: Array<{ month: string; allocated: number; used: number; utilization: number }> = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = date.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' });

    const monthBudgets = budgets.filter(budget => {
      const startDate = new Date(budget.startDate);
      return startDate.getMonth() === date.getMonth() &&
             startDate.getFullYear() === date.getFullYear();
    });

    const allocated = monthBudgets.reduce((sum, budget) => sum + budget.allocatedAmount, 0);
    const used = monthBudgets.reduce((sum, budget) => sum + budget.usedAmount, 0);
    const utilization = allocated > 0 ? (used / allocated) * 100 : 0;

    trends.push({ month, allocated, used, utilization });
  }

  return trends;
}

/**
 * إنشاء التنبيهات
 */
function generateAlerts(budgets: BudgetItem[]) {
  const alerts: Array<{ type: 'warning' | 'error' | 'info'; message: string; budgetId: string }> = [];

  budgets.forEach(budget => {
    if (budget.utilizationRate > 95) {
      alerts.push({
        type: 'error',
        message: `تم تجاوز 95% من ميزانية ${budget.name}`,
        budgetId: budget.id
      });
    } else if (budget.utilizationRate > 85) {
      alerts.push({
        type: 'warning',
        message: `تم استخدام أكثر من 85% من ميزانية ${budget.name}`,
        budgetId: budget.id
      });
    }

    if (budget.utilizationRate < 10 && budget.status === 'active') {
      alerts.push({
        type: 'info',
        message: `ميزانية ${budget.name} غير مستخدمة بشكل كافي`,
        budgetId: budget.id
      });
    }
  });

  return alerts;
}

/**
 * دالة التحقق من صحة النظام
 */
export const validateBudgetSystem = (budgets: BudgetItem[], transactions: BudgetTransaction[]) => {
  const issues: string[] = [];

  // التحقق من صحة البيانات
  budgets.forEach(budget => {
    if (budget.allocatedAmount <= 0) {
      issues.push(`الميزانية ${budget.name} لها مبلغ غير صحيح`);
    }

    if (budget.usedAmount > budget.allocatedAmount) {
      issues.push(`الميزانية ${budget.name} تجاوزت المبلغ المخصص`);
    }

    if (budget.utilizationRate < 0 || budget.utilizationRate > 100) {
      issues.push(`الميزانية ${budget.name} لها نسبة استخدام غير صحيحة`);
    }
  });

  // التحقق من المعاملات
  transactions.forEach(transaction => {
    if (transaction.amount <= 0) {
      issues.push(`المعاملة ${transaction.id} لها مبلغ غير صحيح`);
    }

    if (!budgets.find(b => b.id === transaction.budgetId)) {
      issues.push(`المعاملة ${transaction.id} مرتبطة بميزانية غير موجودة`);
    }
  });

  const isValid = issues.length === 0;

  console.log(isValid ? '✅ النظام صحيح' : '❌ تم العثور على مشاكل:');
  if (issues.length > 0) {
    issues.forEach(issue => console.log(`- ${issue}`));
  }

  return {
    isValid,
    issues,
    budgetCount: budgets.length,
    transactionCount: transactions.length,
    totalValue: budgets.reduce((sum, b) => sum + b.allocatedAmount, 0)
  };
};
