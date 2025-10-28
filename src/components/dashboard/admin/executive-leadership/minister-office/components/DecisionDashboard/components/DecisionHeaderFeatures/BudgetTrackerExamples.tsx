/**
 * دليل الاستخدام السريع لمتتبع الميزانية
 *
 * هذا الملف يوضح كيفية استخدام النظام الجديد
 * مع أمثلة عملية وواضحة
 */

import React from 'react';
import {
  BudgetTracker_enhanced,
  BudgetTrackerIntegration,
  BudgetTrackerTest,
  BudgetTracker
} from '../DecisionHeaderFeatures';
import { useBudgetTracker } from '../../hooks/useBudgetTracker';

/**
 * مثال 1: استخدام المكون الأساسي
 */
const BasicUsage: React.FC = () => {
  return (
    <BudgetTracker_enhanced />
  );
};

/**
 * مثال 2: استخدام المكون المدمج مع نظام القرارات
 */
const IntegratedUsage: React.FC = () => {
  return (
    <BudgetTrackerIntegration />
  );
};

/**
 * مثال 3: اختبار النظام
 */
const TestUsage: React.FC = () => {
  return (
    <BudgetTrackerTest />
  );
};

/**
 * مثال 4: استخدام الخطاف مباشرة
 */
const HookUsage: React.FC = () => {
  const {
    budgets,
    analytics,
    createBudget,
    updateBudget,
    deleteBudget,
    addTransaction,
    isLoading,
    error,
    totalBudget,
    usedBudget,
    remainingBudget,
    utilizationRate
  } = useBudgetTracker();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">إدارة الميزانيات</h3>

      {/* عرض قائمة الميزانيات */}
      <div className="grid gap-4">
        {budgets.map(budget => (
          <div key={budget.id} className="p-4 border rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium">{budget.name}</h4>
                <p className="text-sm text-gray-600">{budget.description}</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {budget.category}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {budget.status}
                  </span>
                </div>
              </div>
              <div className="text-left">
                <p className="font-medium">
                  {budget.allocatedAmount.toLocaleString()} ريال
                </p>
                <p className="text-xs text-gray-500">
                  مستخدم: {budget.utilizationRate.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="text-lg font-bold text-blue-700">
            {totalBudget.toLocaleString()}
          </div>
          <div className="text-xs text-blue-600">إجمالي الميزانية</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg">
          <div className="text-lg font-bold text-green-700">
            {usedBudget.toLocaleString()}
          </div>
          <div className="text-xs text-green-600">المبلغ المستخدم</div>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg">
          <div className="text-lg font-bold text-purple-700">
            {remainingBudget.toLocaleString()}
          </div>
          <div className="text-xs text-purple-600">المبلغ المتبقي</div>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg">
          <div className="text-lg font-bold text-orange-700">
            {utilizationRate.toFixed(1)}%
          </div>
          <div className="text-xs text-orange-600">نسبة الاستخدام</div>
        </div>
      </div>
    </div>
  );
};

export {
  BasicUsage,
  IntegratedUsage,
  TestUsage,
  HookUsage
};
