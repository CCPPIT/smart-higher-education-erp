import { NextRequest, NextResponse } from 'next/server';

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

// مساعد في العثور على تنبيه بالمعرف
function findNotification(id: string) {
  return notifications.find(n => n.id === id);
}

// تحديث تنبيه
function updateNotification(id: string, updates: any) {
  const index = notifications.findIndex(n => n.id === id);
  if (index !== -1) {
    notifications[index] = { ...notifications[index], ...updates, updatedAt: new Date().toISOString() };
    return notifications[index];
  }
  return null;
}

// PUT /api/notifications/[id]/read - تعليم تنبيه كمقروء
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (request.url.includes('/read')) {
      // تعليم كمقروء
      const updated = updateNotification(id, { isRead: true });
      if (updated) {
        return NextResponse.json(updated);
      }
    } else if (request.url.includes('/status')) {
      // تحديث الحالة
      const body = await request.json();
      const updated = updateNotification(id, { status: body.status });
      if (updated) {
        return NextResponse.json(updated);
      }
    } else if (request.url.includes('/mark-all-read')) {
      // تعليم الكل كمقروء
      notifications = notifications.map(n => ({ ...n, isRead: true, updatedAt: new Date().toISOString() }));
      return NextResponse.json(notifications);
    }

    return NextResponse.json({ error: 'التنبيه غير موجود' }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في الخادم' }, { status: 500 });
  }
}

// DELETE /api/notifications/[id] - حذف تنبيه
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const index = notifications.findIndex(n => n.id === id);

    if (index !== -1) {
      notifications.splice(index, 1);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'التنبيه غير موجود' }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في الخادم' }, { status: 500 });
  }
}
