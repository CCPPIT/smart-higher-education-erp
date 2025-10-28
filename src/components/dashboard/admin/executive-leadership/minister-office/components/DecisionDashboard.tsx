/**
 * مكون لوحة تحكم القرارات الوزارية - النسخة المحدثة والمنظمة
 * نظام شامل لإدارة القرارات والسياسات الوزارية
 * يتكون من مكونات فرعية منظمة وقابلة للتطوير
 *
 * المميزات الرئيسية:
 * - تنظيم محكم للمكونات الفرعية
 * - إدارة متقدمة للحالة باستخدام custom hooks
 * - واجهة مستخدم تفاعلية ومتجاوبة
 * - دعم كامل للغة العربية مع التعليقات التفصيلية
 * - إمكانيات تصدير متقدمة (CSV, Excel, PDF)
 * - نظام فلترة والبحث الذكي
 * - تتبع شامل للأنشطة والأداء
 */

// استيراد المكتبات الأساسية للتطبيق
import React, { useState } from 'react'; // مكتبة React و hooks لإدارة الحالة
import { motion } from 'framer-motion'; // مكتبة الرسوم المتحركة للحركات السلسة

// استيراد مكونات واجهة المستخدم الأساسية
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'; // مكون التبويبات للتنقل

// استيراد المكونات الفرعية الخاصة بالقرارات
import DigitalSignature from './DigitalSignature'; // مكون التوقيع الرقمي للمصادقة
import TaskManager from './DecisionTaskManager'; // مكون إدارة المهام المرتبطة

// استيراد المكونات الجديدة المنظمة
import {
  DecisionCard,
  DecisionForm,
  DecisionFilters,
  DecisionStats,
  DecisionList,
  DecisionViewDialog,
  DecisionDeleteDialog,
  ExportDropdown
} from './DecisionDashboard/components'; // جميع المكونات الفرعية المنظمة
import RevolutionaryFeatures from './RevolutionaryFeatures'; // مكون الميزات الثورية
import { DecisionHeaderFeatures } from './DecisionDashboard/components/DecisionHeaderFeatures'; // مكون ميزات رأس القرارات

// استيراد الخطافات المخصصة
import { useDecisions } from './DecisionDashboard/hooks'; // خطاف إدارة البيانات والعمليات

// استيراد الأنواع والثوابت
import { Decision, DecisionFormState } from './DecisionDashboard/types'; // أنواع البيانات المحددة
import { CheckSquare, Activity, Shield, Zap, Plus } from 'lucide-react'; // الأيقونات المستخدمة

/**
 * مكون لوحة تحكم القرارات الوزارية - المكون الرئيسي المحدث
 * يجمع بين جميع المكونات الفرعية لتوفير تجربة متكاملة
 * @param className - أصناف CSS إضافية للتخصيص
 * @returns عنصر JSX للوحة التحكم الكاملة
 */
const DecisionDashboard: React.FC<{ className?: string }> = ({ className }) => {
  // ============================================
  // إدارة حالة التبويبات والتنقل
  // ============================================
  const [activeTab, setActiveTab] = useState('decisions'); // التبويب النشط حالياً

  // ============================================
  // استخدام الخطاف المخصص لإدارة البيانات
  // ============================================
  const {
    // البيانات الأساسية
    decisions,
    filteredDecisions,
    stats,
    advancedStats,
    isLoading,
    error,

    // حالة النماذج والحوارات
    formState,
    isCreateDialogOpen,
    isEditDialogOpen,
    isViewDialogOpen,
    isDeleteDialogOpen,
    selectedDecision,
    editingDecision,
    deletingDecision,
    filters,

    // الوظائف الأساسية
    resetForm,
    updateFormField,
    updateFilters,
    resetFilters,
    createDecision,
    updateDecision,
    updateDecisionStatus,
    deleteDecision,
    exportDecisions,
    viewDecision,
    editDecision,
    confirmDelete,
    closeDeleteDialog,
    closeViewDialog,
    openCreateDialog,
    closeCreateDialog,
    closeEditDialog,

    // حالة التحميل
    isCreating,
    isUpdating,
    isDeleting,
    refetch
  } = useDecisions();

  // ============================================
  // دالة إغلاق النافذة المناسبة
  // ============================================
  const handleCloseForm = () => {
    if (isEditDialogOpen) {
      closeEditDialog();
    } else {
      closeCreateDialog();
    }
  };

  // ============================================
  // الواجهة الرئيسية للمكون
  // ============================================

  return (
    // الحاوي الرئيسي مع الرسوم المتحركة
    <motion.div
      initial={{ opacity: 0, y: 20 }} // بداية الرسم المتحرك
      animate={{ opacity: 1, y: 0 }} // نهاية الرسم المتحرك
      className={`space-y-6 ${className}`} // أصناف CSS مع المساحات
    >
      {/* نظام التبويبات للتنقل بين الأقسام */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        {/* قائمة التبويبات */}
        <TabsList className="grid w-full grid-cols-5 bg-gray-100">
          {/* تبويب القرارات الرئيسي */}
          <TabsTrigger
            value="decisions"
            className="flex items-center gap-2 hover:bg-white transition-all data-[state=active]:bg-white"
          >
            <CheckSquare className="w-4 h-4" />
            <span className="hidden sm:inline">القرارات</span>
          </TabsTrigger>

          {/* تبويب إدارة المهام */}
          <TabsTrigger
            value="tasks"
            className="flex items-center gap-2 hover:bg-white transition-all data-[state=active]:bg-white"
          >
            <CheckSquare className="w-4 h-4" />
            <span className="hidden sm:inline">المهام</span>
          </TabsTrigger>

          {/* تبويب نظام التصديق */}
          <TabsTrigger
            value="signatures"
            className="flex items-center gap-2 hover:bg-white transition-all data-[state=active]:bg-white"
          >
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">التصديق</span>
          </TabsTrigger>

          {/* تبويب التتبع والمراقبة */}
          <TabsTrigger
            value="tracking"
            className="flex items-center gap-2 hover:bg-white transition-all data-[state=active]:bg-white"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">التتبع</span>
          </TabsTrigger>

          {/* تبويب الميزات الثورية الجديد */}
          <TabsTrigger
            value="revolutionary"
            className="flex items-center gap-2 hover:bg-white transition-all data-[state=active]:bg-white"
          >
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">الميزات الثورية</span>
          </TabsTrigger>
        </TabsList>

        {/* محتوى تبويب القرارات */}
        <TabsContent value="decisions" className="space-y-6 mt-6">
          {/* رأس تبويب القرارات مع زر الإنشاء */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg border">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">إدارة القرارات</h2>
              <p className="text-sm text-gray-600">إنشاء وإدارة القرارات الوزارية والمتابعة</p>
            </div>
            <button
              onClick={openCreateDialog}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              إنشاء قرار جديد
            </button>
          </div>

          {/* ميزات رأس القرارات المتقدمة - 20 ميزة تفاعلية */}
          <DecisionHeaderFeatures
            enabledFeatures={[
              'quickStats',
              'priorityFilter',
              'statusOverview',
              'recentActivity',
              'budgetTracker',
              'notificationCenter',
              'searchFilter'
            ]}
            sharedData={{
              decisions: filteredDecisions,
              stats,
              advancedStats,
              filters
            }}
            onDataUpdate={(data) => {
              console.log('تم تحديث بيانات الميزات:', data);
              // يمكن إضافة منطق تحديث البيانات هنا
            }}
            className="mb-6"
          />

          {/* الإحصائيات السريعة والتنبيهات */}
          <DecisionStats
            stats={stats}
            onGenerateReport={exportDecisions}
            isLoading={isLoading}
          />

          {/* فلاتر البحث المتقدمة */}
          <DecisionFilters
            filters={filters}
            onFiltersChange={updateFilters}
            onReset={resetFilters}
            resultsCount={filteredDecisions.length}
          />

          {/* قائمة القرارات مع البطاقات التفاعلية */}
          <DecisionList
            decisions={filteredDecisions}
            onView={viewDecision}
            onEdit={editDecision}
            onApprove={(decisionId) => updateDecisionStatus(decisionId, 'approved')}
            onDelete={(decisionId) => {
              const decision = filteredDecisions.find(d => d.id === decisionId);
              if (decision) confirmDelete(decision);
            }}
            onStatusUpdate={updateDecisionStatus}
            isLoading={isLoading}
            emptyMessage="لا توجد قرارات تطابق معايير البحث"
          />
        </TabsContent>

        {/* تبويب إدارة المهام */}
        <TabsContent value="tasks" className="mt-6">
          <TaskManager
            decisionId="current-decision"
            tasks={[]} // Provide empty array as default
            onTaskUpdate={(task) => {
              // Handle task updates if needed
              console.log('Task updated:', task);
            }}
          />
        </TabsContent>

        {/* تبويب نظام التصديق الرقمي */}
        <TabsContent value="signatures" className="mt-6">
          <DigitalSignature decisionId="current-decision" />
        </TabsContent>

        {/* تبويب التتبع والمراقبة */}
        <TabsContent value="tracking" className="mt-6">
          {/* سيتم إضافة مكونات التتبع لاحقاً */}
          <div className="text-center py-8 text-gray-500">
            <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>مكونات التتبع قيد التطوير</p>
          </div>
        </TabsContent>

        {/* تبويب الميزات الثورية الجديد */}
        <TabsContent value="revolutionary" className="mt-6">
          <RevolutionaryFeatures />
        </TabsContent>
      </Tabs>

      {/* نموذج إنشاء/تعديل القرار */}
      {(isCreateDialogOpen || isEditDialogOpen) && (
        <DecisionForm
          formState={formState}
          onChange={updateFormField}
          onSubmit={isEditDialogOpen ? () => {
            if (editingDecision) {
              updateDecision(editingDecision.id, formState);
            }
          } : createDecision}
          onClose={handleCloseForm}
          isLoading={isCreating || isUpdating}
          isEdit={isEditDialogOpen}
          isOpen={isCreateDialogOpen || isEditDialogOpen}
        />
      )}

      {/* نافذة عرض تفاصيل القرار */}
      <DecisionViewDialog
        decision={selectedDecision}
        isOpen={isViewDialogOpen}
        onClose={closeViewDialog}
        onApprove={(decisionId) => updateDecisionStatus(decisionId, 'approved')}
        onEdit={editDecision}
      />

      {/* نافذة تأكيد حذف القرار */}
      <DecisionDeleteDialog
        decision={deletingDecision}
        isOpen={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteDecision}
        isLoading={isDeleting}
      />

      {/* رسالة خطأ (إذا حدث) */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p>حدث خطأ في تحميل البيانات: {error.message}</p>
          <button
            onClick={() => refetch()}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            إعادة المحاولة
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default DecisionDashboard;
