/**
 * بيانات محاكاة لسجل التدقيق
 * تحتوي على بيانات واقعية لاختبار وتطوير النظام
 */

// أنواع البيانات
export interface AuditLog {
  id: string;
  action: string;
  user: string;
  userRole: string;
  timestamp: string;
  details: string;
  entityType: string;
  entityId: string;
  ipAddress: string;
  userAgent: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'user_action' | 'system' | 'security' | 'data_change' | 'access';
  metadata?: Record<string, any>;
}

// أسماء المستخدمين الواقعية
const USERS = [
  'د. أحمد محمد علي',
  'د. سارة أحمد حسن',
  'د. محمد عبدالله سالم',
  'أ. فاطمة خالد المطيري',
  'أ. عمر يوسف الخالدي',
  'د. لينا عبدالرحمن',
  'أ. خالد سعد الدوسري',
  'د. نوف مشعل العنزي',
  'أ. عبدالعزيز فيصل القحطاني',
  'د. ريم أسامة الشهري'
];

// المناصب الواقعية
const ROLES = [
  'وزير التعليم العالي',
  'وكيل الوزارة',
  'مدير عام الشؤون التعليمية',
  'مدير إدارة القرارات',
  'موظف شؤون إدارية',
  'أخصائي تقني',
  'محلل بيانات',
  'مدير مشاريع',
  'مستشار قانوني',
  'مراجع داخلي'
];

// أنواع العمليات الواقعية
const ACTIONS = [
  'إنشاء قرار جديد',
  'تحديث قرار',
  'حذف قرار',
  'اعتماد قرار',
  'رفض قرار',
  'إلغاء قرار',
  'تحويل قرار للمراجعة',
  'إضافة مرفق للقرار',
  'حذف مرفق من القرار',
  'تعديل ميزانية القرار',
  'تحديث تاريخ التنفيذ',
  'تسجيل دخول للنظام',
  'تسجيل خروج من النظام',
  'عرض تفاصيل قرار',
  'تصدير قائمة القرارات',
  'طباعة تقرير قرارات',
  'البحث في القرارات',
  'تطبيق فلتر على القرارات',
  'إعادة تعيين الفلاتر',
  'تغيير كلمة المرور'
];

// تفاصيل العمليات
const DETAILS = [
  'قرار إداري رقم 2024/001 بشأن تطوير المناهج',
  'تحديث حالة القرار من مسودة إلى مراجعة',
  'إضافة مرفق PDF يحتوي على الدراسة المالية',
  'تعديل الميزانية من 500,000 إلى 750,000 ريال',
  'اعتماد القرار من قبل الوزير',
  'رفض القرار لعدم اكتمال الدراسة المالية',
  'إلغاء القرار بناءً على طلب الجهة المختصة',
  'تحويل القرار للمراجعة النهائية',
  'تسجيل دخول ناجح للمستخدم',
  'تسجيل خروج آمن من النظام',
  'عرض تفاصيل القرار رقم 2024/001',
  'تصدير 15 قراراً بتنسيق PDF',
  'البحث عن القرارات المتعلقة بالمناهج',
  'تطبيق فلتر على القرارات المعتمدة',
  'إعادة تعيين جميع الفلاتر',
  'تغيير كلمة المرور بنجاح'
];

// أنواع الكيانات
const ENTITY_TYPES = [
  'قرار',
  'مرفق',
  'مستخدم',
  'تقرير',
  'جلسة',
  'نظام'
];

/**
 * إنشاء بيانات تدقيق محاكاة واقعية
 */
export const generateMockAuditData = (count: number = 50): AuditLog[] => {
  const logs: AuditLog[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    // توزيع العمليات على مدار الأيام الماضية
    const daysAgo = Math.floor(Math.random() * 30); // آخر 30 يوماً
    const timestamp = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000));
    timestamp.setHours(
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60),
      Math.floor(Math.random() * 60)
    );

    // اختيار عشوائي للبيانات
    const user = USERS[Math.floor(Math.random() * USERS.length)];
    const role = ROLES[Math.floor(Math.random() * ROLES.length)];
    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    const details = DETAILS[Math.floor(Math.random() * DETAILS.length)];
    const entityType = ENTITY_TYPES[Math.floor(Math.random() * ENTITY_TYPES.length)];
    const entityId = `ENT_${timestamp.getTime()}_${Math.random().toString(36).substr(2, 5)}`;

    // تحديد مستوى الخطورة
    let severity: AuditLog['severity'] = 'low';
    if (action.includes('حذف') || action.includes('رفض') || action.includes('إلغاء')) {
      severity = 'high';
    } else if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('اعتماد')) {
      severity = 'medium';
    }

    // تحديد الفئة
    let category: AuditLog['category'] = 'user_action';
    if (action.includes('تسجيل') || action.includes('login') || action.includes('logout')) {
      category = 'security';
    } else if (action.includes('عرض') || action.includes('تصدير') || action.includes('طباعة')) {
      category = 'access';
    } else if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('حذف')) {
      category = 'data_change';
    }

    // إنشاء metadata إضافية
    const metadata: Record<string, any> = {};
    if (Math.random() > 0.7) {
      metadata.sessionId = `session_${Math.random().toString(36).substr(2, 8)}`;
      metadata.requestId = `req_${timestamp.getTime()}`;
      metadata.duration = Math.floor(Math.random() * 5000) + 100; // 100-5100ms
    }

    logs.push({
      id: `audit_${timestamp.getTime()}_${Math.random().toString(36).substr(2, 9)}`,
      action,
      user,
      userRole: role,
      timestamp: timestamp.toISOString(),
      details,
      entityType,
      entityId,
      ipAddress: `192.168.1.${Math.floor(Math.random() * 255) + 1}`,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      severity,
      category,
      metadata
    });
  }

  // ترتيب حسب التاريخ (الأحدث أولاً)
  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

/**
 * إنشاء بيانات تدقيق لليوم الحالي
 */
export const generateTodayAuditData = (count: number = 10): AuditLog[] => {
  const logs: AuditLog[] = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const timestamp = new Date(today);
    timestamp.setHours(
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60),
      Math.floor(Math.random() * 60)
    );

    const user = USERS[Math.floor(Math.random() * USERS.length)];
    const role = ROLES[Math.floor(Math.random() * ROLES.length)];
    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    const details = DETAILS[Math.floor(Math.random() * DETAILS.length)];
    const entityType = ENTITY_TYPES[Math.floor(Math.random() * ENTITY_TYPES.length)];
    const entityId = `ENT_${timestamp.getTime()}_${Math.random().toString(36).substr(2, 5)}`;

    let severity: AuditLog['severity'] = 'low';
    if (action.includes('حذف') || action.includes('رفض')) {
      severity = 'high';
    } else if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('اعتماد')) {
      severity = 'medium';
    }

    let category: AuditLog['category'] = 'user_action';
    if (action.includes('تسجيل')) {
      category = 'security';
    } else if (action.includes('عرض') || action.includes('تصدير')) {
      category = 'access';
    } else if (action.includes('إنشاء') || action.includes('تحديث') || action.includes('حذف')) {
      category = 'data_change';
    }

    logs.push({
      id: `audit_${timestamp.getTime()}_${Math.random().toString(36).substr(2, 9)}`,
      action,
      user,
      userRole: role,
      timestamp: timestamp.toISOString(),
      details,
      entityType,
      entityId,
      ipAddress: `192.168.1.${Math.floor(Math.random() * 255) + 1}`,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      severity,
      category,
      metadata: {
        sessionId: `session_${Math.random().toString(36).substr(2, 8)}`,
        requestId: `req_${timestamp.getTime()}`,
        duration: Math.floor(Math.random() * 2000) + 50
      }
    });
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

/**
 * إنشاء سيناريوهات تدقيق محددة للاختبار
 */
export const generateSpecificScenarios = () => {
  const scenarios: AuditLog[] = [];
  const now = new Date();

  // سيناريو 1: إنشاء قرار جديد
  scenarios.push({
    id: 'audit_scenario_1',
    action: 'إنشاء قرار جديد',
    user: 'د. أحمد محمد علي',
    userRole: 'وزير التعليم العالي',
    timestamp: new Date(now.getTime() - (2 * 60 * 60 * 1000)).toISOString(), // منذ ساعتين
    details: 'إنشاء قرار إداري جديد رقم 2024/045 بشأن تطوير البنية التحتية الرقمية',
    entityType: 'قرار',
    entityId: 'DEC_2024_045',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    severity: 'medium',
    category: 'data_change',
    metadata: {
      decisionNumber: '2024/045',
      priority: 'high',
      budget: 2500000
    }
  });

  // سيناريو 2: اعتماد القرار
  scenarios.push({
    id: 'audit_scenario_2',
    action: 'اعتماد قرار',
    user: 'د. سارة أحمد حسن',
    userRole: 'وكيل الوزارة',
    timestamp: new Date(now.getTime() - (30 * 60 * 1000)).toISOString(), // منذ 30 دقيقة
    details: 'اعتماد القرار رقم 2024/045 من قبل وكيل الوزارة',
    entityType: 'قرار',
    entityId: 'DEC_2024_045',
    ipAddress: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    severity: 'medium',
    category: 'data_change',
    metadata: {
      previousStatus: 'review',
      newStatus: 'approved',
      approvalTime: '15 دقيقة'
    }
  });

  // سيناريو 3: محاولة اختراق
  scenarios.push({
    id: 'audit_scenario_3',
    action: 'محاولة تسجيل دخول فاشلة',
    user: 'unknown',
    userRole: 'غير معروف',
    timestamp: new Date(now.getTime() - (10 * 60 * 1000)).toISOString(), // منذ 10 دقائق
    details: 'محاولة تسجيل دخول باستخدام اسم مستخدم غير صحيح',
    entityType: 'نظام',
    entityId: 'SYS_AUTH',
    ipAddress: '10.0.0.5',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
    severity: 'high',
    category: 'security',
    metadata: {
      username: 'admin',
      failureReason: 'invalid_credentials',
      attemptCount: 3
    }
  });

  // سيناريو 4: تصدير بيانات
  scenarios.push({
    id: 'audit_scenario_4',
    action: 'تصدير قائمة القرارات',
    user: 'أ. فاطمة خالد المطيري',
    userRole: 'مدير إدارة القرارات',
    timestamp: new Date(now.getTime() - (5 * 60 * 1000)).toISOString(), // منذ 5 دقائق
    details: 'تصدير 25 قراراً بتنسيق Excel للفترة من 2024-01-01 إلى 2024-01-31',
    entityType: 'تقرير',
    entityId: 'RPT_2024_01',
    ipAddress: '192.168.1.102',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    severity: 'low',
    category: 'access',
    metadata: {
      format: 'excel',
      recordCount: 25,
      dateRange: '2024-01-01 to 2024-01-31'
    }
  });

  return scenarios.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
