/**
 * حوار إضافة معاملة مالية
 * يسمح بإضافة معاملات مالية للميزانيات المختلفة
 */

import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Plus, X } from 'lucide-react';

interface TransactionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string;
  budgetName: string;
  onSubmit: (transaction: {
    type: 'allocation' | 'expense' | 'transfer' | 'adjustment' | 'refund';
    amount: number;
    description: string;
    category: string;
    reference: string;
  }) => void;
  isLoading?: boolean;
}

const TransactionDialog: React.FC<TransactionDialogProps> = ({
  isOpen,
  onClose,
  budgetId,
  budgetName,
  onSubmit,
  isLoading = false
}) => {
  const [form, setForm] = React.useState({
    type: 'expense' as const,
    amount: 0,
    description: '',
    category: '',
    reference: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.amount > 0 && form.description.trim()) {
      onSubmit(form);
      setForm({
        type: 'expense',
        amount: 0,
        description: '',
        category: '',
        reference: ''
      });
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">إضافة معاملة مالية</h3>
                <p className="text-sm text-gray-600">{budgetName}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع المعاملة *
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="expense">مصروفات</option>
              <option value="allocation">تخصيص</option>
              <option value="transfer">تحويل</option>
              <option value="adjustment">تعديل</option>
              <option value="refund">استرداد</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              المبلغ (ريال سعودي) *
            </label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => setForm(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الوصف *
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="وصف المعاملة المالية"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الفئة
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">اختر الفئة</option>
              <option value="معدات وأجهزة">معدات وأجهزة</option>
              <option value="تدريب وتطوير">تدريب وتطوير</option>
              <option value="صيانة وتشغيل">صيانة وتشغيل</option>
              <option value="مواد ومستلزمات">مواد ومستلزمات</option>
              <option value="تطوير تقني">تطوير تقني</option>
              <option value="اشتراكات وخدمات">اشتراكات وخدمات</option>
              <option value="سفر ومؤتمرات">سفر ومؤتمرات</option>
              <option value="أثاث وتجهيزات">أثاث وتجهيزات</option>
              <option value="مرافق عامة">مرافق عامة</option>
              <option value="استشارات خارجية">استشارات خارجية</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رقم المرجع (اختياري)
            </label>
            <input
              type="text"
              value={form.reference}
              onChange={(e) => setForm(prev => ({ ...prev, reference: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="REF-2024-001"
            />
          </div>
        </form>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            إلغاء
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            onClick={handleSubmit}
            disabled={isLoading || form.amount <= 0 || !form.description.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                جاري الإضافة...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                إضافة المعاملة
              </div>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TransactionDialog;
