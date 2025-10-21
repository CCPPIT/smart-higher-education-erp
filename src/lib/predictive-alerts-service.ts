// خدمة قاعدة البيانات للتنبيهات الاستباقية
// توفر عمليات CRUD كاملة مع Prisma

import  prisma  from '@/lib/db';
import { PredictiveAlert } from '@/types/predictive-alerts';

// تعريف أنواع البيانات للتنبيهات الاستباقية
export interface CreatePredictiveAlertInput {
  title: string;
  description: string;
  type: 'deadline' | 'performance' | 'risk' | 'opportunity' | 'maintenance';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'acknowledged' | 'resolved' | 'dismissed';
  predictedDate: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  affectedArea: string;
  recommendedAction: string;
  aiGenerated: boolean;
  category: string;
  scheduledFor?: string;
}

export interface UpdatePredictiveAlertInput extends Partial<CreatePredictiveAlertInput> {
  id: string;
  status?: 'active' | 'acknowledged' | 'resolved' | 'dismissed';
}

class PredictiveAlertsService {
  // الحصول على جميع التنبيهات مع الفلترة
  async getAllAlerts(filters?: {
    priority?: string;
    type?: string;
    status?: string;
    search?: string;
  }): Promise<PredictiveAlert[]> {
    try {
      const where: any = {};

      if (filters?.priority && filters.priority !== 'all') {
        where.priority = filters.priority;
      }

      if (filters?.type && filters.type !== 'all') {
        where.type = filters.type;
      }

      if (filters?.status && filters.status !== 'all') {
        where.status = filters.status;
      }

      if (filters?.search) {
        where.OR = [
          { title: { contains: filters.search, mode: 'insensitive' } },
          { description: { contains: filters.search, mode: 'insensitive' } },
          { affectedArea: { contains: filters.search, mode: 'insensitive' } }
        ];
      }

      const alerts = await prisma.predictiveAlert.findMany({
        where,
        orderBy: [
          { priority: 'desc' },
          { predictedDate: 'asc' }
        ]
      });

      return alerts.map(alert => ({
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      }));
    } catch (error) {
      console.error('Error fetching predictive alerts:', error);
      throw new Error('فشل في جلب التنبيهات');
    }
  }

  // الحصول على تنبيه واحد بالمعرف
  async getAlertById(id: string): Promise<PredictiveAlert | null> {
    try {
      const alert = await prisma.predictiveAlert.findUnique({
        where: { id }
      });

      if (!alert) return null;

      return {
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      };
    } catch (error) {
      console.error('Error fetching alert by ID:', error);
      throw new Error('فشل في جلب التنبيه');
    }
  }

  // إنشاء تنبيه جديد
  async createAlert(data: CreatePredictiveAlertInput): Promise<PredictiveAlert> {
    try {
      const alert = await prisma.predictiveAlert.create({
        data: {
          title: data.title,
          description: data.description,
          type: data.type,
          priority: data.priority,
          status: data.status,
          predictedDate: new Date(data.predictedDate),
          confidence: data.confidence,
          impact: data.impact,
          affectedArea: data.affectedArea,
          recommendedAction: data.recommendedAction,
          aiGenerated: data.aiGenerated,
          category: data.category,
          scheduledFor: data.scheduledFor ? new Date(data.scheduledFor) : null,
          notificationSent: false
        }
      });

      return {
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      };
    } catch (error) {
      console.error('Error creating alert:', error);
      throw new Error('فشل في إنشاء التنبيه');
    }
  }

  // تحديث تنبيه موجود
  async updateAlert(data: UpdatePredictiveAlertInput): Promise<PredictiveAlert> {
    try {
      const updateData: any = {};

      if (data.title) updateData.title = data.title;
      if (data.description) updateData.description = data.description;
      if (data.type) updateData.type = data.type;
      if (data.priority) updateData.priority = data.priority;
      if (data.status) updateData.status = data.status;
      if (data.predictedDate) updateData.predictedDate = new Date(data.predictedDate);
      if (data.confidence !== undefined) updateData.confidence = data.confidence;
      if (data.impact) updateData.impact = data.impact;
      if (data.affectedArea) updateData.affectedArea = data.affectedArea;
      if (data.recommendedAction) updateData.recommendedAction = data.recommendedAction;
      if (data.category) updateData.category = data.category;
      if (data.scheduledFor) updateData.scheduledFor = new Date(data.scheduledFor);

      // دائماً تحديث تاريخ التحديث
      updateData.updatedAt = new Date();

      const alert = await prisma.predictiveAlert.update({
        where: { id: data.id },
        data: updateData
      });

      return {
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      };
    } catch (error) {
      console.error('Error updating alert:', error);
      throw new Error('فشل في تحديث التنبيه');
    }
  }

  // حذف تنبيه
  async deleteAlert(id: string): Promise<void> {
    try {
      await prisma.predictiveAlert.delete({
        where: { id }
      });
    } catch (error) {
      console.error('Error deleting alert:', error);
      throw new Error('فشل في حذف التنبيه');
    }
  }

  // الحصول على إحصائيات التنبيهات
  async getAlertsStats(): Promise<{
    total: number;
    active: number;
    acknowledged: number;
    resolved: number;
    critical: number;
  }> {
    try {
      const [total, active, acknowledged, resolved, critical] = await Promise.all([
        prisma.predictiveAlert.count(),
        prisma.predictiveAlert.count({ where: { status: 'active' } }),
        prisma.predictiveAlert.count({ where: { status: 'acknowledged' } }),
        prisma.predictiveAlert.count({ where: { status: 'resolved' } }),
        prisma.predictiveAlert.count({ where: { priority: 'critical' } })
      ]);

      return {
        total,
        active,
        acknowledged,
        resolved,
        critical
      };
    } catch (error) {
      console.error('Error getting alerts stats:', error);
      throw new Error('فشل في جلب إحصائيات التنبيهات');
    }
  }

  // تعيين حالة التنبيه (تأكيد/حل)
  async updateAlertStatus(id: string, status: 'active' | 'acknowledged' | 'resolved' | 'dismissed'): Promise<PredictiveAlert> {
    try {
      const alert = await prisma.predictiveAlert.update({
        where: { id },
        data: {
          status,
          updatedAt: new Date()
        }
      });

      return {
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      };
    } catch (error) {
      console.error('Error updating alert status:', error);
      throw new Error('فشل في تحديث حالة التنبيه');
    }
  }

  // البحث في التنبيهات
  async searchAlerts(query: string): Promise<PredictiveAlert[]> {
    try {
      const alerts = await prisma.predictiveAlert.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
            { affectedArea: { contains: query, mode: 'insensitive' } },
            { category: { contains: query, mode: 'insensitive' } }
          ]
        },
        orderBy: [
          { priority: 'desc' },
          { predictedDate: 'asc' }
        ]
      });

      return alerts.map(alert => ({
        id: alert.id,
        title: alert.title,
        description: alert.description,
        type: alert.type as any,
        priority: alert.priority as any,
        status: alert.status as any,
        predictedDate: alert.predictedDate.toISOString(),
        confidence: alert.confidence,
        impact: alert.impact as any,
        affectedArea: alert.affectedArea,
        recommendedAction: alert.recommendedAction,
        aiGenerated: alert.aiGenerated,
        createdAt: alert.createdAt.toISOString(),
        updatedAt: alert.updatedAt.toISOString(),
        scheduledFor: alert.scheduledFor?.toISOString(),
        notificationSent: alert.notificationSent,
        category: alert.category
      }));
    } catch (error) {
      console.error('Error searching alerts:', error);
      throw new Error('فشل في البحث في التنبيهات');
    }
  }
}

// إنشاء مثيل واحد من الخدمة
export const predictiveAlertsService = new PredictiveAlertsService();

// تصدير الخدمة كافتراضي
export default predictiveAlertsService;
