import { NextResponse } from 'next/server';

// بيانات تجريبية للتنبيهات (نستخدم نفس البيانات من الملف الرئيسي)
let notifications = [
  {
    id: 'notification-1',
    title: 'تحديث نظام التعليم الرقمي',
    message: 'تم تحديث نظام التعليم الرقمي بنجاح مع إضافة ميزات جديدة لتحسين تجربة التعلم',
    type: 'success',
    priority: 'medium',
    status: 'active',
    category: 'technical',
    targetAudience: 'all',
    isRead: false,
    isPersistent: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'النظام',
    metadata: {
      tags: ['تحديث', 'تعليم رقمي', 'ميزات جديدة'],
    },
  },
  {
    id: 'notification-2',
    title: 'اجتماع مجلس الوزراء',
    message: 'سيتم عقد اجتماع مجلس الوزراء يوم الخميس المقبل لبحث تطوير التعليم العالي',
    type: 'info',
    priority: 'high',
    status: 'active',
    category: 'administrative',
    targetAudience: 'admins',
    isRead: true,
    isPersistent: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'مدير المكتب',
    metadata: {
      tags: ['اجتماع', 'مجلس الوزراء', 'تعليم عالي'],
    },
  },
  {
    id: 'notification-3',
    title: 'تقرير أداء شهري',
    message: 'تم إنجاز تقرير الأداء الشهري وهو متاح للمراجعة',
    type: 'info',
    priority: 'low',
    status: 'read',
    category: 'academic',
    targetAudience: 'teachers',
    isRead: true,
    isPersistent: false,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'مدير الأكاديمي',
    metadata: {
      tags: ['تقرير', 'أداء', 'شهري'],
    },
  }
];

// PUT /api/notifications/mark-all-read - تعليم جميع التنبيهات كمقروءة
export async function PUT() {
  try {
    // تعليم جميع التنبيهات كمقروءة
    notifications = notifications.map(n => ({
      ...n,
      isRead: true,
      updatedAt: new Date().toISOString()
    }));

    return NextResponse.json(notifications);
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في الخادم' }, { status: 500 });
  }
}
