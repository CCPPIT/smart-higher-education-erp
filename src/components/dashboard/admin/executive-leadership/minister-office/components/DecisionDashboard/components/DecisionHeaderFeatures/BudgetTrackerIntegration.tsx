/**
 * مكون دمج متتبع الميزانية مع النظام
 * يوفر واجهة موحدة لاستخدام النظام الجديد
 */

import React from 'react';
import { useBudgetTracker } from '../../hooks/useBudgetTracker';
import TransactionDialog from './TransactionDialog';
import BudgetTracker from './BudgetTracker';

/**
 * مكون متتبع الميزانية المدمج
 * يجمع بين نظام القرارات والميزانيات
 */
const BudgetTrackerIntegration: React.FC = () => {
  const {
    totalBudget,
    usedBudget,
    remainingBudget,
    utilizationRate,
    isLoading,
    error
  } = useBudgetTracker();

  const [selectedBudgetId, setSelectedBudgetId] = React.useState<string>('');
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = React.useState(false);

  const handleCreateBudget = () => {
    // فتح حوار إنشاء ميزانية من النظام الموحد
    console.log('فتح حوار إنشاء ميزانية');
  };

  const handleAddTransaction = (budgetId: string) => {
    setSelectedBudgetId(budgetId);
    setIsTransactionDialogOpen(true);
  };

  const handleTransactionSubmit = (transaction: any) => {
    // إضافة المعاملة للميزانية المحددة
    console.log('إضافة معاملة:', transaction, 'للميزانية:', selectedBudgetId);
    setIsTransactionDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* تمرير البيانات للمكون الأصلي */}
      <BudgetTracker
        totalBudget={totalBudget}
        usedBudget={usedBudget}
        remainingBudget={remainingBudget}
        utilizationRate={utilizationRate}
        isLoading={isLoading}
        error={error}
      />

      {/* حوار المعاملات */}
      {selectedBudgetId && (
        <TransactionDialog
          isOpen={isTransactionDialogOpen}
          onClose={() => setIsTransactionDialogOpen(false)}
          budgetId={selectedBudgetId}
          budgetName="ميزانية محددة"
          onSubmit={handleTransactionSubmit}
        />
      )}
    </div>
  );
};

export default BudgetTrackerIntegration;
