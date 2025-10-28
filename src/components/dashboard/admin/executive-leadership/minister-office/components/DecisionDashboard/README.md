# مكون DecisionDashboard - النسخة المحدثة والمنظمة

## نظرة عامة

تم إعادة هيكلة مكون `DecisionDashboard` بالكامل ليكون أكثر تنظيماً وقابلية للصيانة والتطوير. المكون الآن مقسم إلى مكونات فرعية متخصصة مع خطافات مخصصة لإدارة الحالة.

## 📁 هيكل المجلدات

```
DecisionDashboard/
├── components/           # المكونات المرئية
│   ├── DecisionCard.tsx      # بطاقة عرض القرار
│   ├── DecisionForm.tsx      # نموذج إنشاء/تعديل القرار
│   ├── DecisionFilters.tsx   # فلاتر البحث والتصفية
│   ├── DecisionStats.tsx     # الإحصائيات والمؤشرات
│   ├── DecisionList.tsx      # قائمة القرارات
│   ├── DecisionViewDialog.tsx # نافذة عرض التفاصيل
│   ├── ExportDropdown.tsx    # قائمة التصدير
│   └── index.ts              # فهرس المكونات
├── hooks/                # الخطافات المخصصة
│   ├── useDecisions.ts       # خطاف إدارة البيانات
│   ├── useDecisionFilters.ts # خطاف إدارة الفلاتر
│   └── index.ts              # فهرس الخطافات
├── types/                # أنواع البيانات
│   └── index.ts              # تعريفات الأنواع الشاملة
├── constants/            # الثوابت والإعدادات
│   └── index.ts              # الثوابت والتكوينات
├── utils/                # الوظائف المساعدة
│   └── index.ts              # دوال التنسيق والتحقق
└── README.md             # دليل الاستخدام
```

## 🎯 المميزات الرئيسية

### ✅ تنظيم محكم
- **مكونات فرعية متخصصة**: كل مكون له مسؤولية واحدة واضحة
- **فصل المسؤوليات**: UI منفصل عن Logic منفصل عن Data
- **تسمية واضحة**: أسماء الملفات والمجلدات باللغة العربية والإنجليزية

### ✅ إدارة حالة متقدمة
- **Custom Hooks**: خطافات مخصصة لإدارة البيانات والفلاتر
- **مركزية الحالة**: إدارة موحدة لجميع حالات التطبيق
- **تحديث تلقائي**: إعادة رسم المكونات عند تغير البيانات

### ✅ تجربة مستخدم محسنة
- **رسوم متحركة**: تأثيرات بصرية سلسة
- **تفاعل متقدم**: hover effects و transitions
- **تجاوب كامل**: يعمل على جميع أحجام الشاشات

### ✅ سهولة الصيانة
- **تعليقات شاملة**: كل سطر مفسر باللغة العربية
- **أنواع صارمة**: TypeScript types شاملة
- **اختبار جاهز**: هيكل قابل للاختبار

## 🚀 الاستخدام

### الاستيراد الأساسي

```typescript
// استيراد المكون الرئيسي
import DecisionDashboard from './components/DecisionDashboard';

// استخدام المكون
<DecisionDashboard className="my-custom-class" />
```

### استخدام المكونات الفرعية

```typescript
// استيراد مكونات محددة
import {
  DecisionCard,
  DecisionForm,
  DecisionFilters
} from './DecisionDashboard/components';

// استخدام المكونات
<DecisionCard decision={decision} onView={handleView} />
```

### استخدام الخطافات المخصصة

```typescript
// استيراد الخطافات
import { useDecisions } from './DecisionDashboard/hooks';

// استخدام الخطاف
const {
  decisions,
  filteredDecisions,
  stats,
  createDecision,
  updateDecision
} = useDecisions();
```

## 📋 المكونات الفرعية

### DecisionCard
عرض قرار واحد في بطاقة تفاعلية
- **المدخلات**: `decision`, `onView`, `onEdit`, `onApprove`, `onDelete`
- **المميزات**: hover effects، progress bar، badges

### DecisionForm
نموذج إنشاء وتعديل القرارات
- **المدخلات**: `formState`, `onChange`, `onSubmit`, `isEdit`
- **المميزات**: validation، error handling، loading states

### DecisionFilters
فلاتر البحث والتصفية المتقدمة
- **المدخلات**: `filters`, `onFiltersChange`, `resultsCount`
- **المميزات**: فلاتر متعددة، إحصائيات، إعادة تعيين

### DecisionStats
عرض الإحصائيات والمؤشرات
- **المدخلات**: `stats`, `onGenerateReport`, `isLoading`
- **المميزات**: مؤشرات بصرية، تصدير، إشعارات

### DecisionViewDialog
نافذة عرض تفاصيل القرار
- **المدخلات**: `decision`, `isOpen`, `onClose`, `onApprove`
- **المميزات**: modal, details view, quick actions

### ExportDropdown
قائمة التصدير للتنسيقات المتعددة
- **المدخلات**: `onExport`, `isLoading`, `supportedFormats`
- **المميزات**: CSV, Excel, PDF export, dropdown menu

### DynamicDashboard
لوحة تحكم ديناميكية قابلة للتخصيص
- **المدخلات**: `widgets`, `onWidgetsUpdate`, `isEditMode`
- **المميزات**: واجهات مخصصة، drag & drop، real-time updates

## 🔧 الخطافات المخصصة

### useDecisions
خطاف شامل لإدارة جميع عمليات القرارات
- **الإرجاع**: `decisions`, `stats`, `createDecision`, `updateDecision`, إلخ
- **المميزات**: API integration، state management، error handling

### useDecisionFilters
خطاف متخصص في إدارة الفلاتر
- **الإرجاع**: `filters`, `filteredDecisions`, `updateFilter`
- **المميزات**: real-time filtering، advanced filters، statistics

## 📊 الأنواع والثوابت

### الأنواع (Types)
- **Decision**: واجهة القرار الكاملة
- **DecisionStats**: إحصائيات القرارات
- **DecisionFormState**: حالة النموذج
- **DecisionFilters**: فلاتر البحث

### الثوابت (Constants)
- **STATUS_CONFIG**: إعدادات حالات القرارات
- **PRIORITY_CONFIG**: إعدادات الأولويات
- **DECISION_TYPE_CONFIG**: إعدادات أنواع القرارات
- **VALIDATION_CONFIG**: قواعد التحقق

## 🛠️ الوظائف المساعدة

### التنسيق (Formatting)
- **formatCurrency**: تنسيق العملة السعودية
- **formatDate**: تنسيق التواريخ بالعربية
- **getStatusBadge**: إنشاء شارات الحالة
- **getPriorityBadge**: إنشاء شارات الأولوية

### التحقق (Validation)
- **validateDecisionData**: التحقق من صحة البيانات
- **isValidDecisionNumber**: التحقق من رقم القرار
- **filterDecisions**: تصفية القرارات
- **calculateStats**: حساب الإحصائيات

## 🎨 التخصيص

### ألوان وأنماط
جميع الألوان والأنماط معرفة في `constants/index.ts`
```typescript
// تخصيص الألوان
export const THEME_CONFIG = {
  colors: {
    primary: { 50: '#f0f9ff', 600: '#0284c7' },
    success: { 50: '#f0fdf4', 600: '#16a34a' }
  }
}
```

### رسوم متحركة
```typescript
// تخصيص الرسوم المتحركة
export const ANIMATION_CONFIG = {
  duration: { fast: 0.2, normal: 0.5 },
  delay: { stagger: 0.1, card: 0.2 }
}
```

## 📱 التجاوب

المكون متجاوب بالكامل ويعمل على:
- **الهواتف المحمولة** (320px+)
- **الأجهزة اللوحية** (768px+)
- **الحواسيب المكتبية** (1024px+)
- **الشاشات الكبيرة** (1440px+)

## 🔍 الاختبار

الهيكل الجديد مصمم ليكون سهل الاختبار:
```typescript
// اختبار المكونات
describe('DecisionCard', () => {
  it('should render decision correctly', () => {
    // اختبار البطاقة
  });
});

// اختبار الخطافات
describe('useDecisions', () => {
  it('should manage decisions state', () => {
    // اختبار إدارة الحالة
  });
});
```

## 🚀 الأداء

### تحسينات الأداء
- **Lazy Loading**: تحميل المكونات عند الحاجة
- **Memoization**: تذكر القيم المحسوبة
- **Code Splitting**: تقسيم الكود للتحميل السريع
- **Optimized Re-renders**: إعادة رسم محسنة

### مراقبة الأداء
```typescript
// مراقبة الأداء في React DevTools
// يمكن تتبع كل مكون فرعي بشكل منفصل
```

## 📚 أمثلة الاستخدام

### إنشاء قرار جديد
```typescript
const { createDecision, formState, updateFormField } = useDecisions();

// تحديث النموذج
updateFormField('title', 'قرار جديد');
updateFormField('budget', 100000);

// إنشاء القرار
await createDecision();
```

### لوحة تحكم ديناميكية
```typescript
import { DynamicDashboard } from './DecisionDashboard/components';

const widgets = [
  {
    id: 'stats',
    title: 'الإحصائيات',
    type: 'metric',
    data: { value: 150, label: 'قرار' },
    interactive: true
  }
];

<DynamicDashboard
  widgets={widgets}
  onWidgetsUpdate={setWidgets}
  isEditMode={true}
  stats={decisionStats}
/>
```

## 🔄 الترقية من النسخة القديمة

### الخطوات المطلوبة
1. **تحديث الاستيرادات**: تغيير مسارات الاستيراد
2. **تحديث الخاصية**: إضافة `className` للتخصيص
3. **اختبار الوظائف**: التأكد من عمل جميع المميزات

### مثال على الترقية
```typescript
// القديم
import DecisionDashboard from './DecisionDashboard';

// الجديد
import DecisionDashboard from './DecisionDashboard/components';
<DecisionDashboard className="my-styles" />
```

## 🐛 الإبلاغ عن المشاكل

### هيكل الإبلاغ
```
📁 المجلد: [اسم المجلد]
🔧 المكون: [اسم المكون]
📝 الوصف: [وصف المشكلة]
🔍 الخطوات: [خطوات التكرار]
💡 الحل المقترح: [الحل إن وجد]
```

## 📞 الدعم

لأي استفسارات أو مشاكل:
1. **راجع التوثيق** أولاً
2. **تحقق من الأمثلة** في الملفات
3. **اطلب المساعدة** من الفريق الفني

## 🔄 تاريخ التحديثات

- **v2.0.0**: إعادة الهيكلة الكاملة مع المكونات الفرعية
- **v1.1.0**: إضافة نظام الفلترة المتقدم
- **v1.0.0**: النسخة الأولى من المكون

---

**تم تطوير هذا المكون بواسطة فريق التطوير**
**تاريخ آخر تحديث: أكتوبر 2025**
