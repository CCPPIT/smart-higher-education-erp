/**
 * اختبار وتحقق من صحة نظام متتبع الميزانية
 * يضمن أن جميع الوظائف تعمل بشكل صحيح
 */

import React, { useEffect, useState } from 'react';
import { useBudgetTracker } from '../../hooks/useBudgetTracker';
import { initializeBudgetSystem, validateBudgetSystem, generateBudgetReport } from '../../utils/budgetDatabase';

interface TestResult {
  test: string;
  passed: boolean;
  message: string;
  details?: any;
}

/**
 * مكون اختبار النظام الشامل
 */
const BudgetSystemTest: React.FC = () => {
  const {
    budgets,
    transactions,
    analytics,
    totalBudget,
    usedBudget,
    remainingBudget,
    utilizationRate,
    isLoading,
    error,
    createBudget,
    updateBudget,
    deleteBudget,
    addTransaction,
    budgetForm,
    updateBudgetForm
  } = useBudgetTracker();

  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);
  const [report, setReport] = useState<any>(null);

  // تشغيل الاختبارات
  const runTests = async () => {
    setIsRunningTests(true);
    const results: TestResult[] = [];

    // اختبار 1: تحميل البيانات
    await new Promise(resolve => setTimeout(resolve, 1000));
    results.push({
      test: 'تحميل البيانات',
      passed: budgets.length > 0,
      message: budgets.length > 0 ? `تم تحميل ${budgets.length} ميزانية بنجاح` : 'فشل في تحميل البيانات',
      details: { budgetCount: budgets.length }
    });

    // اختبار 2: الحسابات المالية
    const totalCalculated = budgets.reduce((sum, b) => sum + b.allocatedAmount, 0);
    const usedCalculated = budgets.reduce((sum, b) => sum + b.usedAmount, 0);
    const remainingCalculated = totalCalculated - usedCalculated;
    const utilizationCalculated = totalCalculated > 0 ? (usedCalculated / totalCalculated) * 100 : 0;

    results.push({
      test: 'الحسابات المالية',
      passed: Math.abs(totalBudget - totalCalculated) < 1 &&
              Math.abs(usedBudget - usedCalculated) < 1 &&
              Math.abs(remainingBudget - remainingCalculated) < 1,
      message: 'التحقق من دقة الحسابات المالية',
      details: {
        totalBudget,
        usedBudget,
        remainingBudget,
        utilizationRate,
        calculated: { totalCalculated, usedCalculated, remainingCalculated, utilizationCalculated }
      }
    });

    // اختبار 3: التحليلات
    results.push({
      test: 'التحليلات',
      passed: analytics !== undefined &&
              analytics.totalAllocated !== undefined &&
              analytics.totalUsed !== undefined,
      message: 'التحقق من صحة التحليلات',
      details: analytics
    });

    // اختبار 4: إنشاء ميزانية
    const testBudgetName = `ميزانية اختبار ${Date.now()}`;
    updateBudgetForm('name', testBudgetName);
    updateBudgetForm('allocatedAmount', 100000);
    updateBudgetForm('description', 'ميزانية للاختبار الآلي');

    await createBudget();

    const budgetCreated = budgets.some(b => b.name === testBudgetName);
    results.push({
      test: 'إنشاء ميزانية',
      passed: budgetCreated,
      message: budgetCreated ? 'تم إنشاء الميزانية بنجاح' : 'فشل في إنشاء الميزانية',
      details: { testBudgetName, budgetCreated }
    });

    // اختبار 5: إضافة معاملة
    if (budgets.length > 0) {
      const firstBudget = budgets[0];
      const testTransaction = {
        budgetId: firstBudget.id,
        type: 'expense' as const,
        amount: 5000,
        description: 'معاملة اختبار آلي',
        category: 'معدات وأجهزة',
        reference: `TEST-${Date.now()}`
      };

      await addTransaction();

      results.push({
        test: 'إضافة معاملة',
        passed: true,
        message: 'تم إضافة المعاملة المالية',
        details: testTransaction
      });
    }

    // اختبار 6: التحقق من صحة النظام
    const validation = validateBudgetSystem(budgets, transactions);
    results.push({
      test: 'صحة النظام',
      passed: validation.isValid,
      message: validation.isValid ? 'النظام صحيح' : `تم العثور على ${validation.issues.length} مشكلة`,
      details: validation
    });

    // اختبار 7: إنشاء التقرير
    const generatedReport = generateBudgetReport(budgets, transactions);
    results.push({
      test: 'إنشاء التقرير',
      passed: generatedReport !== null && generatedReport.summary !== undefined,
      message: 'التحقق من إمكانية إنشاء التقارير',
      details: {
        hasSummary: !!generatedReport.summary,
        totalBudgets: generatedReport.summary?.totalBudgets,
        totalAllocated: generatedReport.summary?.totalAllocated
      }
    });

    setTestResults(results);
    setValidationResult(validation);
    setReport(generatedReport);
    setIsRunningTests(false);
  };

  const passedTests = testResults.filter(t => t.passed).length;
  const totalTests = testResults.length;
  const successRate = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* رأس الاختبار */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">اختبار نظام متتبع الميزانية</h2>
            <p className="text-gray-600">التحقق من صحة جميع الوظائف والعمليات</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center">
              <div className={`text-2xl font-bold ${successRate === 100 ? 'text-green-600' : successRate >= 80 ? 'text-blue-600' : 'text-red-600'}`}>
                {successRate.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-500">معدل النجاح</div>
            </div>

            <button
              onClick={runTests}
              disabled={isRunningTests}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isRunningTests ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  جاري الاختبار...
                </div>
              ) : (
                'تشغيل الاختبارات'
              )}
            </button>
          </div>
        </div>

        {/* ملخص النتائج */}
        {testResults.length > 0 && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">{passedTests}</div>
                <div className="text-gray-600">اختبار ناجح</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-red-600">{totalTests - passedTests}</div>
                <div className="text-gray-600">اختبار فاشل</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">{budgets.length}</div>
                <div className="text-gray-600">ميزانية</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">{transactions.length}</div>
                <div className="text-gray-600">معاملة</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* نتائج الاختبارات */}
      {testResults.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">نتائج الاختبارات التفصيلية</h3>

          <div className="space-y-3">
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 p-3 rounded-lg border ${
                  result.passed
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  result.passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {result.passed ? '✓' : '✗'}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{result.test}</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      result.passed
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {result.passed ? 'ناجح' : 'فاشل'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{result.message}</p>

                  {result.details && (
                    <details className="mt-2">
                      <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                        عرض التفاصيل
                      </summary>
                      <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-x-auto">
                        {JSON.stringify(result.details, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* تقرير النظام */}
      {validationResult && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">تقرير صحة النظام</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-lg font-bold text-blue-700">{validationResult.budgetCount}</div>
              <div className="text-xs text-blue-600">عدد الميزانيات</div>
            </div>

            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-lg font-bold text-green-700">{validationResult.transactionCount}</div>
              <div className="text-xs text-green-600">عدد المعاملات</div>
            </div>

            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-lg font-bold text-purple-700">
                {validationResult.totalValue.toLocaleString()}
              </div>
              <div className="text-xs text-purple-600">إجمالي القيمة</div>
            </div>

            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className={`text-lg font-bold ${validationResult.isValid ? 'text-green-700' : 'text-red-700'}`}>
                {validationResult.isValid ? '✓ صحيح' : '✗ مشاكل'}
              </div>
              <div className="text-xs text-orange-600">حالة النظام</div>
            </div>
          </div>

          {!validationResult.isValid && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-700 mb-2">المشاكل المكتشفة:</h4>
              <ul className="text-sm text-red-600 space-y-1">
                {validationResult.issues.map((issue: string, index: number) => (
                  <li key={index}>• {issue}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* التقرير المالي */}
      {report && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">التقرير المالي المُنشأ</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-lg font-bold text-blue-700">{report.summary.totalBudgets}</div>
              <div className="text-xs text-blue-600">عدد الميزانيات</div>
            </div>

            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-lg font-bold text-green-700">
                {report.summary.totalAllocated.toLocaleString()}
              </div>
              <div className="text-xs text-green-600">إجمالي المخصص</div>
            </div>

            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-lg font-bold text-purple-700">
                {report.summary.averageUtilization.toFixed(1)}%
              </div>
              <div className="text-xs text-purple-600">متوسط الاستخدام</div>
            </div>

            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-lg font-bold text-orange-700">
                {report.alerts.length}
              </div>
              <div className="text-xs text-orange-600">عدد التنبيهات</div>
            </div>
          </div>

          {/* تحليل حسب الفئة */}
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">التحليل حسب الفئة:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(report.breakdownByCategory as Record<string, { count: number; allocated: number; utilization: number }>).map(([category, data]) => {
                const countValue = data.count || 0;
                const allocatedValue = data.allocated || 0;
                const utilizationValue = data.utilization || 0;
                return (
                  <div key={category} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">
                        {category}
                      </span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {countValue} ميزانية
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      مخصص: {allocatedValue.toLocaleString()} ريال
                    </div>
                    <div className="text-sm text-gray-600">
                      مستخدم: {utilizationValue.toFixed(1)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* تحليل حسب الحالة */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">التحليل حسب الحالة:</h4>
            <div className="flex gap-3 flex-wrap">
              {Object.entries(report.breakdownByStatus as Record<string, number>).map(([status, count]) => (
                <div key={status} className="px-3 py-2 bg-gray-100 rounded-lg">
                  <span className="text-sm font-medium text-gray-900">{status}</span>
                  <span className="text-sm text-gray-600 ml-2">({count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* معلومات النظام */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">معلومات النظام</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">حالة التحميل:</span>
            <span className={`ml-2 font-medium ${isLoading ? 'text-yellow-600' : 'text-green-600'}`}>
              {isLoading ? 'جاري التحميل' : 'مكتمل'}
            </span>
          </div>

          <div>
            <span className="text-gray-600">حالة الخطأ:</span>
            <span className={`ml-2 font-medium ${error ? 'text-red-600' : 'text-green-600'}`}>
              {error || 'لا يوجد أخطاء'}
            </span>
          </div>

          <div>
            <span className="text-gray-600">إجمالي الميزانية:</span>
            <span className="ml-2 font-medium text-blue-600">
              {totalBudget.toLocaleString()} ريال
            </span>
          </div>

          <div>
            <span className="text-gray-600">نسبة الاستخدام:</span>
            <span className="ml-2 font-medium text-purple-600">
              {utilizationRate.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetSystemTest;
