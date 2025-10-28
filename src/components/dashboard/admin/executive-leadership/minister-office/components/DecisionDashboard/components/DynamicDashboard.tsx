/**
 * مكون واجهة ديناميكية قابلة للتخصيص
 * يوضح كيفية استخدام المكونات الجديدة لبناء واجهات ديناميكية
 * مثال عملي على قابلية التوسع والتخصيص
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Activity
} from 'lucide-react';

// استيراد المكونات الأساسية
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// استيراد الأنواع
import { DecisionStats } from '../types';
import { formatCurrency } from '../utils';

/**
 * واجهة إعدادات الواجهة الديناميكية
 */
interface DashboardWidget {
  /** معرف الواجهة الفريد */
  id: string;
  /** عنوان الواجهة */
  title: string;
  /** أيقونة الواجهة */
  icon: React.ReactNode;
  /** نوع الواجهة */
  type: 'metric' | 'chart' | 'list' | 'progress';
  /** البيانات المعروضة */
  data: any;
  /** لون الواجهة */
  color: string;
  /** حجم الواجهة */
  size: 'small' | 'medium' | 'large';
  /** موضع الواجهة */
  position: { x: number; y: number };
  /** قابلية التفاعل */
  interactive: boolean;
}

/**
 * مكون واجهة ديناميكية واحدة
 * يعرض واجهة قابلة للتخصيص بالكامل
 */
interface DynamicWidgetProps {
  /** إعدادات الواجهة */
  widget: DashboardWidget;
  /** دالة التحديث */
  onUpdate?: (id: string, updates: Partial<DashboardWidget>) => void;
  /** دالة الحذف */
  onDelete?: (id: string) => void;
  /** وضع التحرير */
  isEditMode?: boolean;
}

/**
 * مكون الواجهة الديناميكية
 * يعرض محتوى الواجهة حسب النوع والإعدادات
 */
const DynamicWidget: React.FC<DynamicWidgetProps> = ({
  widget,
  onUpdate,
  onDelete,
  isEditMode = false
}) => {
  /**
   * دالة عرض محتوى الواجهة حسب النوع
   * تقوم بعرض المحتوى المناسب لكل نوع من أنواع الواجهات
   */
  const renderContent = () => {
    switch (widget.type) {
      case 'metric':
        return (
          <div className="text-center">
            <div className={`text-3xl font-bold mb-2 ${widget.color}`}>
              {typeof widget.data.value === 'number'
                ? widget.data.value.toLocaleString()
                : widget.data.value}
            </div>
            <p className="text-sm text-gray-600">{widget.data.label}</p>
            {widget.data.trend && (
              <div className="flex items-center justify-center gap-1 mt-2">
                <TrendingUp className={`w-4 h-4 ${widget.data.trend > 0 ? 'text-green-600' : 'text-red-600'}`} />
                <span className={`text-xs ${widget.data.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {widget.data.trend > 0 ? '+' : ''}{widget.data.trend}%
                </span>
              </div>
            )}
          </div>
        );

      case 'progress':
        return (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{widget.data.label}</span>
              <span className="font-semibold">{widget.data.percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${widget.data.percentage}%` }}
                className={`h-3 rounded-full ${widget.color}`}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        );

      case 'list':
        return (
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 mb-3">{widget.data.title}</h4>
            {widget.data.items.slice(0, 3).map((item: any, index: number) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${widget.color.replace('bg-', 'bg-')}`} />
                <span className="text-gray-700">{item.label}</span>
                <span className="text-gray-500 mr-auto">{item.value}</span>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="text-center text-gray-500">
            <BarChart3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">نوع واجهة غير مدعوم</p>
          </div>
        );
    }
  };

  return (
    // الواجهة الخارجية
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={widget.interactive ? { scale: 1.02 } : {}}
      className={`relative ${widget.interactive ? 'cursor-pointer' : ''}`}
    >
      {/* بطاقة الواجهة */}
      <Card className={`h-full ${widget.size === 'large' ? 'col-span-2' : ''} hover:shadow-lg transition-all duration-300`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              {widget.icon}
              {widget.title}
            </CardTitle>
            {isEditMode && (
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onUpdate?.(widget.id, { ...widget })}
                  className="h-8 w-8 p-0"
                >
                  ⚙️
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onDelete?.(widget.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                >
                  🗑️
                </Button>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>

      {/* مؤشر الحركة للواجهات التفاعلية */}
      {widget.interactive && (
        <div className="absolute inset-0 border-2 border-transparent hover:border-blue-300 rounded-lg pointer-events-none transition-all duration-300" />
      )}
    </motion.div>
  );
};

/**
 * مكون لوحة التحكم الديناميكية
 * يعرض مجموعة من الواجهات القابلة للتخصيص
 */
interface DynamicDashboardProps {
  /** قائمة الواجهات */
  widgets: DashboardWidget[];
  /** دالة تحديث الواجهات */
  onWidgetsUpdate: (widgets: DashboardWidget[]) => void;
  /** وضع التحرير */
  isEditMode?: boolean;
  /** إحصائيات القرارات */
  stats?: DecisionStats;
}

/**
 * مكون لوحة التحكم الديناميكية - العرض الشامل
 * يوضح كيفية استخدام المكونات الجديدة لبناء واجهات مخصصة
 */
const DynamicDashboard: React.FC<DynamicDashboardProps> = ({
  widgets,
  onWidgetsUpdate,
  isEditMode = false,
  stats
}) => {
  /**
   * دالة إنشاء واجهات افتراضية من الإحصائيات
   * تحول إحصائيات القرارات إلى واجهات ديناميكية
   */
  const createDefaultWidgets = (): DashboardWidget[] => {
    if (!stats) return [];

    return [
      {
        id: 'total-decisions',
        title: 'إجمالي القرارات',
        icon: <BarChart3 className="w-5 h-5 text-blue-600" />,
        type: 'metric',
        data: {
          value: stats.total,
          label: 'قرار',
          trend: 12
        },
        color: 'text-blue-600',
        size: 'medium',
        position: { x: 0, y: 0 },
        interactive: true
      },
      {
        id: 'total-budget',
        title: 'إجمالي الميزانية',
        icon: <DollarSign className="w-5 h-5 text-green-600" />,
        type: 'metric',
        data: {
          value: formatCurrency(stats.budget),
          label: 'ريال سعودي',
          trend: 8
        },
        color: 'text-green-600',
        size: 'medium',
        position: { x: 1, y: 0 },
        interactive: true
      },
      {
        id: 'implementation-progress',
        title: 'نسبة التنفيذ',
        icon: <Activity className="w-5 h-5 text-purple-600" />,
        type: 'progress',
        data: {
          label: 'القرارات المنفذة',
          percentage: Math.round((stats.implemented / stats.total) * 100)
        },
        color: 'bg-purple-600',
        size: 'medium',
        position: { x: 2, y: 0 },
        interactive: true
      },
      {
        id: 'decisions-by-status',
        title: 'توزيع الحالات',
        icon: <Users className="w-5 h-5 text-orange-600" />,
        type: 'list',
        data: {
          title: 'حسب الحالة',
          items: [
            { label: 'مسودة', value: stats.draft },
            { label: 'قيد المراجعة', value: stats.review },
            { label: 'معتمد', value: stats.approved },
            { label: 'منفذ', value: stats.implemented }
          ]
        },
        color: 'text-orange-600',
        size: 'large',
        position: { x: 0, y: 1 },
        interactive: true
      }
    ];
  };

  /**
   * دالة تحديث واجهة محددة
   * تحدث واجهة واحدة في قائمة الواجهات
   */
  const updateWidget = (id: string, updates: Partial<DashboardWidget>) => {
    const updatedWidgets = widgets.map(w =>
      w.id === id ? { ...w, ...updates } : w
    );
    onWidgetsUpdate(updatedWidgets);
  };

  /**
   * دالة حذف واجهة
   * تحذف واجهة محددة من قائمة الواجهات
   */
  const deleteWidget = (id: string) => {
    const updatedWidgets = widgets.filter(w => w.id !== id);
    onWidgetsUpdate(updatedWidgets);
  };

  /**
   * دالة إضافة واجهة جديدة
   * تضيف واجهة جديدة للوحة التحكم
   */
  const addWidget = (type: DashboardWidget['type']) => {
    const newWidget: DashboardWidget = {
      id: `widget-${Date.now()}`,
      title: 'واجهة جديدة',
      icon: <BarChart3 className="w-5 h-5 text-gray-600" />,
      type,
      data: {},
      color: 'text-gray-600',
      size: 'medium',
      position: { x: 0, y: widgets.length },
      interactive: true
    };

    onWidgetsUpdate([...widgets, newWidget]);
  };

  // إنشاء الواجهات الافتراضية إذا لم تكن موجودة
  const displayWidgets = widgets.length > 0 ? widgets : createDefaultWidgets();

  return (
    // لوحة التحكم الديناميكية
    <div className="space-y-6">
      {/* رأس لوحة التحكم */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">لوحة تحكم ديناميكية</h2>
          <p className="text-gray-600">واجهات قابلة للتخصيص بالكامل</p>
        </div>

        {isEditMode && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => addWidget('metric')}
              className="hover:bg-blue-50"
            >
              + مؤشر
            </Button>
            <Button
              variant="outline"
              onClick={() => addWidget('progress')}
              className="hover:bg-green-50"
            >
              + تقدم
            </Button>
            <Button
              variant="outline"
              onClick={() => addWidget('list')}
              className="hover:bg-purple-50"
            >
              + قائمة
            </Button>
          </div>
        )}
      </div>

      {/* شبكة الواجهات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayWidgets.map((widget) => (
          <DynamicWidget
            key={widget.id}
            widget={widget}
            onUpdate={updateWidget}
            onDelete={deleteWidget}
            isEditMode={isEditMode}
          />
        ))}
      </div>

      {/* رسالة عدم وجود واجهات */}
      {displayWidgets.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium mb-2">لا توجد واجهات</h3>
          <p className="mb-4">أضف واجهات لعرض البيانات بشكل تفاعلي</p>
          {isEditMode && (
            <div className="flex justify-center gap-2">
              <Button onClick={() => addWidget('metric')}>إضافة مؤشر</Button>
              <Button onClick={() => addWidget('progress')} variant="outline">إضافة تقدم</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DynamicDashboard;
export type { DashboardWidget, DynamicWidgetProps, DynamicDashboardProps };
