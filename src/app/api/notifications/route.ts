import { NextRequest, NextResponse } from 'next/server';

// بيانات تجريبية للتنبيهات
const notifications = [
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

// GET /api/notifications - جلب جميع التنبيهات
export async function GET() {
  return NextResponse.json(notifications);
}

// POST /api/notifications - إضافة تنبيه جديد
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newNotification = {
      id: `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notifications.unshift(newNotification);
    return NextResponse.json(newNotification);
  } catch (error) {
    return NextResponse.json({ error: 'فشل في إضافة التنبيه' }, { status: 400 });
  }
}
