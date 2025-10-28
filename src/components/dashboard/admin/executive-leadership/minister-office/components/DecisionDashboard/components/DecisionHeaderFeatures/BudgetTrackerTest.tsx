/**
 * مكون اختبار متتبع الميزانية
 * للتأكد من أن النظام يعمل بشكل صحيح
 */

import React from 'react';
import { useBudgetTracker } from '../../hooks/useBudgetTracker';
import TransactionDialog from './TransactionDialog';
import  BudgetTracker  from './BudgetTracker';
import { BudgetTracker_enhanced } from '.';

/**
 * مكون اختبار النظام
 */
const BudgetTrackerTest: React.FC = () => {
  const {
    budgets,
    analytics,
    totalBudget,
    usedBudget,
    remainingBudget,
    utilizationRate,
    isLoading,
    error,
    createBudget,
    addTransaction,
    budgetForm,
    updateBudgetForm
  } = useBudgetTracker();

  const [testMode, setTestMode] = React.useState(false);

  // اختبار إنشاء ميزانية
  const testCreateBudget = async () => {
    await createBudget();
  };

  // اختبار إضافة معاملة
  const testAddTransaction = async () => {
    if (budgets.length > 0) {
      await addTransaction();
    }
  };

  return (
    <div className="space-y-6">
      {/* لوحة التحكم في الاختبار */}
      <div className="bg-gray-50 p-4 rounded-lg border">
        <h3 className="font-medium text-gray-900 mb-3">لوحة اختبار النظام</h3>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setTestMode(!testMode)}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {testMode ? 'إخفاء' : 'إظهار'} وضع الاختبار
          </button>

          <button
            onClick={() => {
              updateBudgetForm('name', `ميزانية اختبار ${Date.now()}`);
              updateBudgetForm('allocatedAmount', 100000);
              testCreateBudget();
            }}
            className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            اختبار إنشاء ميزانية
          </button>

          {budgets.length > 0 && (
            <button
              onClick={testAddTransaction}
              className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              اختبار إضافة معاملة
            </button>
          )}
        </div>

        {testMode && (
          <div className="mt-4 p-3 bg-white rounded border">
            <h4 className="font-medium mb-2">حالة النظام:</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>عدد الميزانيات: {budgets.length}</div>
              <div>إجمالي الميزانية: {totalBudget.toLocaleString()} ريال</div>
              <div>المبلغ المستخدم: {usedBudget.toLocaleString()} ريال</div>
              <div>نسبة الاستخدام: {utilizationRate.toFixed(1)}%</div>
              <div>حالة التحميل: {isLoading ? 'نعم' : 'لا'}</div>
              <div>خطأ: {error || 'لا يوجد'}</div>
            </div>
          </div>
        )}
      </div>

      {/* المكون الرئيسي */}
      <BudgetTracker_enhanced />
    </div>
  );
};

export default BudgetTrackerTest;
