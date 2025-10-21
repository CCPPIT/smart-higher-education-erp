import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Notification } from '@/types/notification';

interface NotificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  newNotification: Partial<Notification>;
  setNewNotification: (notification: Partial<Notification>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const NotificationDialog: React.FC<NotificationDialogProps> = ({
  isOpen,
  onClose,
  newNotification,
  setNewNotification,
  onSubmit,
  isLoading,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>إضافة تنبيه جديد</DialogTitle>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">العنوان</Label>
              <Input
                id="title"
                value={newNotification.title || ''}
                onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                placeholder="أدخل عنوان التنبيه"
              />
            </div>

            <div>
              <Label htmlFor="type">نوع التنبيه</Label>
              <Select
                value={newNotification.type}
                onValueChange={(value) => setNewNotification({ ...newNotification, type: value as Notification['type'] })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر النوع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">معلومات</SelectItem>
                  <SelectItem value="success">نجاح</SelectItem>
                  <SelectItem value="warning">تحذير</SelectItem>
                  <SelectItem value="error">خطأ</SelectItem>
                  <SelectItem value="update">تحديث</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="message">الرسالة</Label>
            <Textarea
              id="message"
              value={newNotification.message || ''}
              onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
              placeholder="أدخل رسالة التنبيه"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="priority">الأولوية</Label>
              <Select
                value={newNotification.priority}
                onValueChange={(value) => setNewNotification({ ...newNotification, priority: value as Notification['priority'] })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الأولوية" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">منخفضة</SelectItem>
                  <SelectItem value="medium">متوسطة</SelectItem>
                  <SelectItem value="high">عالية</SelectItem>
                  <SelectItem value="critical">حرجة</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category">الفئة</Label>
              <Select
                value={newNotification.category}
                onValueChange={(value) => setNewNotification({ ...newNotification, category: value as Notification['category'] })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الفئة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system">نظام</SelectItem>
                  <SelectItem value="academic">أكاديمي</SelectItem>
                  <SelectItem value="administrative">إداري</SelectItem>
                  <SelectItem value="financial">مالي</SelectItem>
                  <SelectItem value="technical">تقني</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="targetAudience">الجمهور المستهدف</Label>
              <Select
                value={newNotification.targetAudience}
                onValueChange={(value) => setNewNotification({ ...newNotification, targetAudience: value as Notification['targetAudience'] })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الجمهور" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">الجميع</SelectItem>
                  <SelectItem value="students">الطلاب</SelectItem>
                  <SelectItem value="teachers">المعلمون</SelectItem>
                  <SelectItem value="admins">المدراء</SelectItem>
                  <SelectItem value="parents">أولياء الأمور</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="createdBy">المنشئ</Label>
              <Input
                id="createdBy"
                value={newNotification.createdBy || ''}
                onChange={(e) => setNewNotification({ ...newNotification, createdBy: e.target.value })}
                placeholder="اسم المنشئ"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              إلغاء
            </Button>
            <Button onClick={onSubmit} disabled={isLoading}>
              {isLoading ? 'جارٍ الحفظ...' : 'حفظ التنبيه'}
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
