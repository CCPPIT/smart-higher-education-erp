/**
 * المكون الرئيسي لمتتبع الميزانية
 * يجمع كل المميزات والوظائف في واجهة موحدة
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Plus,
  Settings,
  BarChart3,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Calculator,
  Edit2,
  Trash2,
  Filter,
  Download,
  Target,
  AlertTriangle
} from 'lucide-react';
import { useBudgetTracker } from '../../hooks/useBudgetTracker';
import TransactionDialog from './TransactionDialog';
import { formatCurrency } from '../../utils';

/**
 * المكون الرئيسي لمتتبع الميزانية
 * يوفر واجهة شاملة لإدارة الميزانيات
 */
const BudgetTrackerMain: React.FC = () => {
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
    updateBudget,
    deleteBudget,
    addTransaction,
    budgetForm,
    transactionForm,
    isCreateDialogOpen,
    isEditDialogOpen,
    isTransactionDialogOpen,
    filters,
    openCreateDialog,
    closeCreateDialog,
    openEditDialog,
    closeEditDialog,
    openTransactionDialog,
    closeTransactionDialog,
    updateBudgetForm,
    updateTransactionForm,
    updateFilters,
    resetFilters
  } = useBudgetTracker();

  const [activeTab, setActiveTab] = useState<'overview' | 'budgets' | 'analytics' | 'transactions'>('overview');
  const [selectedBudgetId, setSelectedBudgetId] = useState<string>('');

  // تنسيق العملة
  const formatCurrencyValue = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // الحصول على لون الحالة
  const getStatusColor = (rate: number) => {
    if (rate >= 90) return { color: 'text-red-600', bg: 'bg-red-100', icon: AlertCircle, status: 'critical' };
    if (rate >= 75) return { color: 'text-yellow-600', bg: 'bg-yellow-100', icon: AlertCircle, status: 'warning' };
    if (rate >= 50) return { color: 'text-blue-600', bg: 'bg-blue-100', icon: Activity, status: 'normal' };
    return { color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle, status: 'good' };
  };

  const statusInfo = getStatusColor(utilizationRate);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="space-y-6">
      {/* رأس النظام */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <DollarSign className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">متتبع الميزانية</h1>
            <p className="text-gray-600">نظام شامل لإدارة وتتبع الميزانيات المالية</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openCreateDialog}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            إضافة ميزانية
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* عرض الخطأ */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </motion.div>
      )}

      {/* شريط التنقل */}
      <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
        {[
          { id: 'overview', label: 'نظرة عامة', icon: Activity },
          { id: 'budgets', label: 'الميزانيات', icon: Calculator },
          { id: 'analytics', label: 'التحليلات', icon: BarChart3 },
          { id: 'transactions', label: 'المعاملات', icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          );
        })}
      </div>

      {/* المحتوى الرئيسي */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* العمود الرئيسي */}
        <div className="xl:col-span-2 space-y-6">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* بطاقات الإحصائيات الرئيسية */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">إجمالي الميزانية</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrencyValue(totalBudget)}</p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Calculator className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">المبلغ المستخدم</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrencyValue(usedBudget)}</p>
                      <p className="text-xs text-gray-500">{utilizationRate.toFixed(1)}% من الإجمالي</p>
                    </div>
                    <div className="p-3 bg-orange-100 rounded-lg">
                      <TrendingDown className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">المبلغ المتبقي</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrencyValue(remainingBudget)}</p>
                      <p className="text-xs text-gray-500">
                        {remainingBudget > 0 ? 'متاح للاستخدام' : 'تم استنفاد الميزانية'}
                      </p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-lg">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">حالة الميزانية</p>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${statusInfo.bg} ${statusInfo.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        {utilizationRate >= 90 ? 'حرجة' :
                         utilizationRate >= 75 ? 'تحذير' :
                         utilizationRate >= 50 ? 'طبيعية' : 'ممتازة'}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <Target className="w-6 h-6 text-gray-600" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* شريط التقدم العام */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-lg border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">نسبة الاستخدام العامة</h3>
                  <span className={`text-sm font-medium ${statusInfo.color}`}>
                    {utilizationRate.toFixed(1)}%
                  </span>
                </div>

                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(utilizationRate, 100)}%` }}
                    transition={{ duration: 1.5, delay: 0.7, ease: 'easeOut' }}
                    className={`h-full rounded-full transition-colors ${
                      statusInfo.status === 'critical' ? 'bg-red-500' :
                      statusInfo.status === 'warning' ? 'bg-yellow-500' :
                      statusInfo.status === 'normal' ? 'bg-blue-500' : 'bg-green-500'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>0 ريال</span>
                  <span>{formatCurrencyValue(totalBudget)}</span>
                </div>
              </motion.div>

              {/* قائمة الميزانيات المختارة */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-lg border border-gray-200"
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">الميزانيات النشطة</h3>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Filter className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {budgets.slice(0, 5).map((budget, index) => (
                    <motion.div
                      key={budget.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            <span className="text-lg">
                              {budget.category === 'capital' ? '🏗️' :
                               budget.category === 'operational' ? '⚙️' :
                               budget.category === 'research' ? '🔬' :
                               budget.category === 'infrastructure' ? '🏛️' :
                               budget.category === 'administrative' ? '📋' : '🚨'}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{budget.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(budget.utilizationRate).bg} ${getStatusColor(budget.utilizationRate).color}`}>
                                {budget.status}
                              </span>
                              <span className="text-xs text-gray-500">
                                {budget.category}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-left">
                          <p className="font-medium text-gray-900">
                            {formatCurrencyValue(budget.allocatedAmount)}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-colors ${
                                  budget.utilizationRate >= 90 ? 'bg-red-500' :
                                  budget.utilizationRate >= 75 ? 'bg-yellow-500' :
                                  budget.utilizationRate >= 50 ? 'bg-blue-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(budget.utilizationRate, 100)}%` }}
                              />
                            </div>
                            <span className={`text-xs ${getStatusColor(budget.utilizationRate).color}`}>
                              {budget.utilizationRate.toFixed(0)}%
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => openTransactionDialog(budget.id)}
                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => openEditDialog(budget)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              if (confirm('هل أنت متأكد من حذف هذه الميزانية؟')) {
                                deleteBudget(budget.id);
                              }
                            }}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {budgets.length === 0 && (
                    <div className="text-center py-6 text-gray-500">
                      <Calculator className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="text-sm mb-3">لا توجد ميزانيات متاحة</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={openCreateDialog}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        إنشاء ميزانية جديدة
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* التنبيهات والتوصيات */}
              {analytics?.alerts && analytics.alerts.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <h3 className="text-lg font-medium text-gray-900 mb-4">التنبيهات والتوصيات</h3>
                  <div className="space-y-3">
                    {analytics.alerts.map((alert, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        className={`flex items-start gap-3 p-3 rounded-lg ${
                          alert.type === 'error' ? 'bg-red-50 border border-red-200' :
                          alert.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                          'bg-blue-50 border border-blue-200'
                        }`}
                      >
                        {alert.type === 'error' && <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />}
                        {alert.type === 'warning' && <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />}
                        {alert.type === 'info' && <Activity className="w-5 h-5 text-blue-600 mt-0.5" />}
                        <div>
                          <p className={`text-sm font-medium ${
                            alert.type === 'error' ? 'text-red-700' :
                            alert.type === 'warning' ? 'text-yellow-700' :
                            'text-blue-700'
                          }`}>
                            {alert.message}
                          </p>
                          {alert.threshold && (
                            <p className="text-xs text-gray-500 mt-1">
                              القيمة الحالية: {typeof alert.threshold === 'number' ? alert.threshold.toFixed(1) + '%' : alert.threshold}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'budgets' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-gray-900">جميع الميزانيات</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">
                    {budgets.length} ميزانية
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={openCreateDialog}
                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    إضافة جديدة
                  </motion.button>
                </div>
              </div>

              <div className="space-y-3">
                {budgets.map((budget, index) => (
                  <motion.div
                    key={budget.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <span className="text-lg">
                            {budget.category === 'capital' ? '🏗️' :
                             budget.category === 'operational' ? '⚙️' :
                             budget.category === 'research' ? '🔬' :
                             budget.category === 'infrastructure' ? '🏛️' :
                             budget.category === 'administrative' ? '📋' : '🚨'}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{budget.name}</h4>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {budget.description}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${statusInfo.bg} ${statusInfo.color}`}>
                              {budget.status}
                            </span>
                            <span className="text-xs text-gray-500">
                              {budget.category}
                            </span>
                            <span className="text-xs text-gray-500">
                              {budget.createdBy}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-left">
                        <p className="text-lg font-bold text-gray-900">
                          {formatCurrencyValue(budget.allocatedAmount)}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-colors ${
                                budget.utilizationRate >= 90 ? 'bg-red-500' :
                                budget.utilizationRate >= 75 ? 'bg-yellow-500' :
                                budget.utilizationRate >= 50 ? 'bg-blue-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(budget.utilizationRate, 100)}%` }}
                            />
                          </div>
                          <span className={`text-xs ${statusInfo.color}`}>
                            {budget.utilizationRate.toFixed(0)}%
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          متبقي: {formatCurrencyValue(budget.remainingAmount)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>من: {budget.startDate}</span>
                        <span>إلى: {budget.endDate}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openTransactionDialog(budget.id)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openEditDialog(budget)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {budgets.length === 0 && !isLoading && (
                  <div className="text-center py-8 text-gray-500">
                    <Calculator className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm mb-3">لا توجد ميزانيات متاحة</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={openCreateDialog}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      إنشاء أول ميزانية
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <h3 className="text-lg font-medium text-gray-900 mb-6">التحليلات المالية</h3>

              {/* إحصائيات عامة */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-700">
                    {formatCurrencyValue(totalBudget)}
                  </div>
                  <div className="text-xs text-blue-600">إجمالي الميزانية</div>
                </div>

                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-700">
                    {formatCurrencyValue(usedBudget)}
                  </div>
                  <div className="text-xs text-green-600">المبلغ المستخدم</div>
                </div>

                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-xl font-bold text-purple-700">
                    {formatCurrencyValue(remainingBudget)}
                  </div>
                  <div className="text-xs text-purple-600">المبلغ المتبقي</div>
                </div>

                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-xl font-bold text-orange-700">
                    {utilizationRate.toFixed(1)}%
                  </div>
                  <div className="text-xs text-orange-600">نسبة الاستخدام</div>
                </div>
              </div>

              {/* التنبيهات */}
              {analytics?.alerts && analytics.alerts.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">التنبيهات والتوصيات</h4>
                  <div className="space-y-2">
                    {analytics.alerts.map((alert, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-3 p-3 rounded-lg ${
                          alert.type === 'error' ? 'bg-red-50 border border-red-200' :
                          alert.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                          'bg-blue-50 border border-blue-200'
                        }`}
                      >
                        {alert.type === 'error' && <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />}
                        {alert.type === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />}
                        {alert.type === 'info' && <Activity className="w-4 h-4 text-blue-600 mt-0.5" />}
                        <div>
                          <p className={`text-sm font-medium ${
                            alert.type === 'error' ? 'text-red-700' :
                            alert.type === 'warning' ? 'text-yellow-700' :
                            'text-blue-700'
                          }`}>
                            {alert.message}
                          </p>
                          {alert.threshold && (
                            <p className="text-xs text-gray-500 mt-1">
                              القيمة الحالية: {typeof alert.threshold === 'number' ? alert.threshold.toFixed(1) + '%' : alert.threshold}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* أكبر المنفقين */}
              {analytics?.topSpenders && analytics.topSpenders.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">أكبر الفئات إنفاقاً</h4>
                  <div className="space-y-2">
                    {analytics.topSpenders.slice(0, 5).map((spender, index) => (
                      <div key={spender.category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-900">
                            #{index + 1}
                          </span>
                          <span className="text-sm text-gray-700">
                            {spender.category}
                          </span>
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-gray-900">
                            {formatCurrencyValue(spender.amount)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {spender.percentage.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* العمود الجانبي */}
        <div className="space-y-6">
          {/* إحصائيات سريعة */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">إحصائيات سريعة</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">إجمالي الميزانيات</span>
                <span className="font-medium text-gray-900">{budgets.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">الميزانيات النشطة</span>
                <span className="font-medium text-green-600">
                  {budgets.filter(b => b.status === 'active').length}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">الميزانيات المكتملة</span>
                <span className="font-medium text-blue-600">
                  {budgets.filter(b => b.status === 'completed').length}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">الميزانيات المجمدة</span>
                <span className="font-medium text-yellow-600">
                  {budgets.filter(b => b.status === 'frozen').length}
                </span>
              </div>
            </div>
          </div>

          {/* حالة الميزانية العامة */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">حالة الميزانية العامة</h3>

            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${statusInfo.bg} ${statusInfo.color}`}>
                <StatusIcon className="w-5 h-5" />
                <span className="font-medium">
                  {utilizationRate >= 90 ? 'حرجة' :
                   utilizationRate >= 75 ? 'تحذير' :
                   utilizationRate >= 50 ? 'طبيعية' : 'ممتازة'}
                </span>
              </div>

              <div className="mt-4">
                <div className="text-2xl font-bold text-gray-900">
                  {utilizationRate.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">نسبة الاستخدام</div>
              </div>

              <div className="mt-4 w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    utilizationRate >= 90 ? 'bg-red-500' :
                    utilizationRate >= 75 ? 'bg-yellow-500' :
                    utilizationRate >= 50 ? 'bg-blue-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(utilizationRate, 100)}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* فلاتر سريعة */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">فلاتر سريعة</h3>

            <div className="space-y-3">
              <select
                value={filters.categoryFilter}
                onChange={(e) => updateFilters({ categoryFilter: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">جميع الفئات</option>
                <option value="operational">تشغيلية</option>
                <option value="capital">رأسمالية</option>
                <option value="research">بحثية</option>
                <option value="infrastructure">بنية تحتية</option>
                <option value="administrative">إدارية</option>
                <option value="emergency">طوارئ</option>
              </select>

              <select
                value={filters.statusFilter}
                onChange={(e) => updateFilters({ statusFilter: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">جميع الحالات</option>
                <option value="active">نشطة</option>
                <option value="frozen">مجمدة</option>
                <option value="completed">مكتملة</option>
                <option value="cancelled">ملغية</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={resetFilters}
                  className="flex-1 px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  إعادة تعيين
                </button>
                <button
                  onClick={() => {
                    // تطبيق الفلاتر
                    console.log('تطبيق الفلاتر:', filters);
                  }}
                  className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  تطبيق
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetTrackerMain;
