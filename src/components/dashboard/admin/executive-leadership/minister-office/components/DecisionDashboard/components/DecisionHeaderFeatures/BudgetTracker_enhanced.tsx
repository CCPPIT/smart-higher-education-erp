/**
 * مكون متتبع الميزانية التفاعلي الشامل
 * يدير الميزانيات والعمليات المالية مع إمكانيات متقدمة
 * للتحليل والتنبؤ والتكامل مع النظام المالي
 */

import React, { useState } from 'react'; // مكتبة React
import { motion, AnimatePresence } from 'framer-motion'; // مكتبة الحركات المتقدمة
import {
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Calculator,
  Calendar,
  Users,
  Target,
  BarChart3,
  FileText,
  Settings,
  Eye,
  Filter,
  Download,
  RefreshCw,
  Activity,
  Shield,
  AlertTriangle
} from 'lucide-react'; // أيقونات من Lucide
import { useBudgetTracker } from '../../hooks/useBudgetTracker'; // خطاف إدارة الميزانية

/**
 * مكون متتبع الميزانية التفاعلي
 * @returns عنصر JSX لمتتبع الميزانية الشامل
 */
const BudgetTracker: React.FC = () => {
  // استخدام خطاف إدارة الميزانية
  const {
    budgets,
    analytics,
    isLoading,
    error,
    budgetForm,
    transactionForm,
    isCreateDialogOpen,
    isEditDialogOpen,
    isTransactionDialogOpen,
    filters,
    totalBudget,
    usedBudget,
    remainingBudget,
    utilizationRate,
    createBudget,
    updateBudget,
    deleteBudget,
    addTransaction,
    updateBudgetForm,
    updateTransactionForm,
    openCreateDialog,
    closeCreateDialog,
    openEditDialog,
    closeEditDialog,
    openTransactionDialog,
    closeTransactionDialog,
    updateFilters,
    resetFilters,
    isCreating,
    isUpdating,
    isDeleting
  } = useBudgetTracker();

  // حالة العرض والفلاتر
  const [viewMode, setViewMode] = useState<'overview' | 'detailed' | 'analytics' | 'transactions'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // تنسيق العملة بالعربية السعودية
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // دالة الحصول على لون الحالة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'frozen': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // دالة الحصول على أيقونة الفئة
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'capital': return '🏗️';
      case 'operational': return '⚙️';
      case 'research': return '🔬';
      case 'infrastructure': return '🏛️';
      case 'administrative': return '📋';
      case 'emergency': return '🚨';
      default: return '💰';
    }
  };

  // دالة الحصول على لون الاستخدام
  const getUtilizationColor = (rate: number) => {
    if (rate >= 90) return 'text-red-600 bg-red-100';
    if (rate >= 75) return 'text-yellow-600 bg-yellow-100';
    if (rate >= 50) return 'text-blue-600 bg-blue-100';
    return 'text-green-600 bg-green-100';
  };

  // حساب حالة الميزانية العامة
  const getBudgetStatus = () => {
    if (utilizationRate >= 90) return { status: 'critical', color: 'text-red-600', bgColor: 'bg-red-100', icon: AlertTriangle };
    if (utilizationRate >= 75) return { status: 'warning', color: 'text-yellow-600', bgColor: 'bg-yellow-100', icon: AlertCircle };
    if (utilizationRate >= 50) return { status: 'normal', color: 'text-blue-600', bgColor: 'bg-blue-100', icon: Activity };
    return { status: 'good', color: 'text-green-600', bgColor: 'bg-green-100', icon: CheckCircle };
  };

  const budgetStatus = getBudgetStatus();
  const StatusIcon = budgetStatus.icon;

  return (
    <div className="space-y-6">
      {/* رأس المكون */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">متتبع الميزانية</h2>
            <p className="text-sm text-gray-600">إدارة وتتبع الميزانيات المالية</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* أزرار التحكم */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openCreateDialog}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            إضافة ميزانية
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* شريط التنقل بين العروض */}
      <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
        {[
          { id: 'overview', label: 'نظرة عامة', icon: Eye },
          { id: 'detailed', label: 'التفاصيل', icon: FileText },
          { id: 'analytics', label: 'التحليلات', icon: BarChart3 },
          { id: 'transactions', label: 'المعاملات', icon: Activity }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setViewMode(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                viewMode === tab.id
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

      {/* حالة الخطأ */}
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

      {/* حالة التحميل */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">جاري تحميل بيانات الميزانية...</span>
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي */}
      <AnimatePresence mode="wait">
        {viewMode === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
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
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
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
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(usedBudget)}</p>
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
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(remainingBudget)}</p>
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
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${budgetStatus.bgColor} ${budgetStatus.color}`}>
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
                <span className={`text-sm font-medium ${budgetStatus.color}`}>
                  {utilizationRate.toFixed(1)}%
                </span>
              </div>

              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(utilizationRate, 100)}%` }}
                  transition={{ duration: 1.5, delay: 0.7, ease: 'easeOut' }}
                  className={`h-full rounded-full transition-colors ${
                    budgetStatus.status === 'critical' ? 'bg-red-500' :
                    budgetStatus.status === 'warning' ? 'bg-yellow-500' :
                    budgetStatus.status === 'normal' ? 'bg-blue-500' : 'bg-green-500'
                  }`}
                />
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>0 ريال</span>
                <span>{formatCurrency(totalBudget)}</span>
              </div>
            </motion.div>

            {/* قائمة الميزانيات المختصرة */}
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
                          <span className="text-lg">{getCategoryIcon(budget.category)}</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{budget.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              budget.utilizationRate >= 90 ? 'text-red-600 bg-red-100' :
                              budget.utilizationRate >= 75 ? 'text-yellow-600 bg-yellow-100' :
                              budget.utilizationRate >= 50 ? 'text-blue-600 bg-blue-100' : 'text-green-600 bg-green-100'
                            }`}>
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
                          {formatCurrency(budget.allocatedAmount)}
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
                          <span className={`text-xs ${
                            budget.utilizationRate >= 90 ? 'text-red-600 bg-red-100' :
                            budget.utilizationRate >= 75 ? 'text-yellow-600 bg-yellow-100' :
                            budget.utilizationRate >= 50 ? 'text-blue-600 bg-blue-100' : 'text-green-600 bg-green-100'
                          }`}>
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
                  <div className="p-8 text-center text-gray-500">
                    <Calculator className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm">لا توجد ميزانيات متاحة</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={openCreateDialog}
                      className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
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
      </AnimatePresence>

      {/* حوار إنشاء ميزانية جديدة */}
      <AnimatePresence>
        {isCreateDialogOpen && (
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
                <h3 className="text-lg font-medium text-gray-900">إنشاء ميزانية جديدة</h3>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اسم الميزانية *
                  </label>
                  <input
                    type="text"
                    value={budgetForm.name}
                    onChange={(e) => updateBudgetForm('name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أدخل اسم الميزانية"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الوصف
                  </label>
                  <textarea
                    value={budgetForm.description}
                    onChange={(e) => updateBudgetForm('description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="وصف الميزانية وأهدافها"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    مبلغ الميزانية (ريال سعودي) *
                  </label>
                  <input
                    type="number"
                    value={budgetForm.allocatedAmount}
                    onChange={(e) => updateBudgetForm('allocatedAmount', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الفئة *
                  </label>
                  <select
                    value={budgetForm.category}
                    onChange={(e) => updateBudgetForm('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="operational">تشغيلية</option>
                    <option value="capital">رأسمالية</option>
                    <option value="research">بحثية</option>
                    <option value="infrastructure">بنية تحتية</option>
                    <option value="administrative">إدارية</option>
                    <option value="emergency">طوارئ</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تاريخ البداية *
                    </label>
                    <input
                      type="date"
                      value={budgetForm.startDate}
                      onChange={(e) => updateBudgetForm('startDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تاريخ النهاية *
                    </label>
                    <input
                      type="date"
                      value={budgetForm.endDate}
                      onChange={(e) => updateBudgetForm('endDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    معرف المشروع (اختياري)
                  </label>
                  <input
                    type="text"
                    value={budgetForm.projectId}
                    onChange={(e) => updateBudgetForm('projectId', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="PROJ_2024_001"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={closeCreateDialog}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  إلغاء
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={createBudget}
                  disabled={isCreating}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreating ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      جاري الإنشاء...
                    </div>
                  ) : (
                    'إنشاء الميزانية'
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BudgetTracker;
