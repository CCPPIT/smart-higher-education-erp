# 🚀 Smart Higher Education ERP

نظام إدارة التعليم العالي الذكي - منصة شاملة لإدارة العمليات التعليمية والإدارية مع تقنيات الذكاء الاصطناعي المتقدمة.

## ✨ الميزات الرئيسية

### 🏢 إدارة مكتب الوزير
- **📋 إدارة المراسلات**: نظام شامل للمراسلات الواردة والصادرة
- **⚖️ اتخاذ القرارات**: إدارة دورة حياة القرارات من الصياغة للتنفيذ
- **🤝 إدارة الاجتماعات**: جدولة وتنظيم وحفظ محاضر الاجتماعات
- **📊 لوحة التحكم الذكية**: إحصائيات وتحليلات في الوقت الفعلي

### 🤖 الميزات الثورية (25 ميزة)
- **📊 الإحصائيات السريعة** - نظرة سريعة على الأداء
- **🔥 فلتر الأولوية** - تصفية حسب الأولوية
- **📈 نظرة عامة على الحالات** - توزيع الحالات
- **🕐 الأنشطة الحديثة** - الأنشطة والتغييرات
- **💰 متتبع الميزانية** - مراقبة الإنفاق
- **🔔 مركز الإشعارات** - التنبيهات الذكية
- **🔍 البحث والفلترة** - بحث متقدم
- **📅 العرض الزمني** - جدولة القرارات
- **👥 مركز التعاون** - التواصل والتعاون
- **📄 إدارة الوثائق** - تنظيم الوثائق
- **📊 مقاييس الأداء** - تحليلات الأداء
- **🛡️ تقييم المخاطر** - إدارة المخاطر
- **🤖 رؤى الذكاء الاصطناعي** - توصيات ذكية
- **📤 خيارات التصدير** - تصدير البيانات
- **📆 التكامل مع التقويم** - مزامنة التقويم
- **👨‍💼 إدارة الفريق** - إدارة الأعضاء
- **📈 تتبع التقدم** - مراقبة التنفيذ
- **🏆 مراقبة الجودة** - ضمان الجودة
- **📋 سجل التدقيق** - تتبع العمليات
- **📚 قاعدة المعرفة** - المصادر والمقالات
- **⚡ إدارة سير العمل** - الأتمتة
- **✅ فحص الامتثال** - الامتثال للمعايير
- **📊 تخصيص الموارد** - توزيع الموارد
- **👥 إدارة أصحاب المصلحة** - العلاقات
- **📈 لوحة التقارير** - التقارير الشاملة

## 🛠️ التقنيات المستخدمة

### Frontend
- **Next.js 14+** - React Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Radix UI** - Components
- **React Query** - Data Fetching
- **React Hook Form** - Forms

### Backend
- **tRPC** - Type-safe API
- **Prisma** - Database ORM
- **PostgreSQL** - Database
- **Zod** - Schema Validation
- **NextAuth.js** - Authentication

### AI & Advanced Features
- **OpenAI GPT-4** - AI Assistant
- **Predictive Analytics** - تنبيهات استباقية
- **Smart Document Management** - إدارة وثائق ذكية
- **Risk Assessment** - تقييم المخاطر
- **Impact Analysis** - تحليل التأثير

## 🚀 البدء السريع

### متطلبات النظام
```bash
Node.js 18+
PostgreSQL 13+
Git
```

### التثبيت

1. **استنساخ المشروع**
```bash
git clone https://github.com/your-username/smart-higher-education-erp.git
cd smart-higher-education-erp
```

2. **تثبيت التبعيات**
```bash
npm install
# أو
bun install
```

3. **إعداد قاعدة البيانات**
```bash
# إنشاء ملف .env.local
cp .env.example .env.local

# تحديث متغيرات البيئة
DATABASE_URL="postgresql://username:password@localhost:5432/smart_higher_education_erp"
```

4. **إعداد Prisma**
```bash
# توليد Prisma Client
npm run db:generate

# دفع schema إلى قاعدة البيانات
npm run db:push

# إدخال البيانات التجريبية
npm run db:seed
```

5. **تشغيل التطبيق**
```bash
npm run dev
```

6. **فتح المتصفح**
```
http://localhost:3000
```

## 📊 إعداد قاعدة البيانات

### إنشاء قاعدة البيانات
```sql
-- إنشاء قاعدة البيانات
CREATE DATABASE smart_higher_education_erp;

-- إنشاء المستخدم
CREATE USER erp_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE smart_higher_education_erp TO erp_user;
```

### Prisma Commands
```bash
# توليد Prisma Client
npm run db:generate

# دفع schema إلى قاعدة البيانات
npm run db:push

# إنشاء migration
npm run db:migrate

# إدخال البيانات التجريبية
npm run db:seed

# فتح Prisma Studio
npm run db:studio

# إعادة تعيين قاعدة البيانات
npm run db:reset
```

## 🔧 التكوين

### متغيرات البيئة
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/smart_higher_education_erp"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret"

# tRPC
TRPC_URL="http://localhost:3000/api/trpc"

# AI Services (Optional)
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-anthropic-key"

# Security
JWT_SECRET="your-jwt-secret"
ENCRYPTION_KEY="your-32-character-key"
```

## 🎯 الميزات الثورية

### 1. الذكاء الاصطناعي المتقدم
- مساعد افتراضي ذكي للوزير
- تحليلات تنبؤية للقرارات
- تقييم التأثير البيئي والاجتماعي
- إدارة المخاطر الذكية

### 2. التكامل الشامل
- تكامل مع منصات التعليم الإلكتروني
- API للجهات الحكومية الأخرى
- مزامنة مع التقاويم الشخصية
- إدارة الوثائق الذكية

### 3. الأمان والحماية
- تشفير البيانات الحساسة
- توقيع رقمي آمن
- أرشفة ذكية
- سجلات شاملة للأنشطة

## 📱 الاستخدام

### للمطورين
```typescript
// استخدام tRPC في المكونات
import { trpc } from '@/trpc/client';

function MyComponent() {
  const { data, isLoading } = trpc.ministerOffice.decisions.getAll.useQuery({
    limit: 10,
    status: 'approved'
  });

  return <div>{/* JSX */}</div>;
}
```

### للمستخدمين
1. تسجيل الدخول كـ "وزير" أو "نائب وزير"
2. الوصول إلى لوحة التحكم الرئيسية
3. تصفح الميزات المتاحة
4. استخدام المساعد الذكي للاستفسارات
5. مراقبة الإشعارات والتنبيهات

## 🧪 الاختبار

```bash
# تشغيل الاختبارات
npm run test

# اختبارات الوحدة
npm run test:unit

# اختبارات التكامل
npm run test:integration

# اختبارات E2E
npm run test:e2e
```

## 🚀 النشر

### إنتاج
```bash
# بناء التطبيق
npm run build

# تشغيل في الإنتاج
npm run start
```

### Docker
```bash
# بناء صورة Docker
docker build -t smart-erp .

# تشغيل الحاوية
docker run -p 3000:3000 smart-erp
```

## 📚 التوثيق

### API Documentation
- [tRPC API Docs](http://localhost:3000/api/trpc)
- [Prisma Schema](prisma/schema.prisma)
- [Component Documentation](./src/components/README.md)

### User Guides
- [دليل المستخدم](./docs/user-guide.md)
- [دليل المطور](./docs/developer-guide.md)
- [دليل النشر](./docs/deployment-guide.md)

## 🗄️ بنية قاعدة البيانات

### المخطط المنظم والمعياري

تم تنظيم مخطط قاعدة البيانات بطريقة معيارية لتسهيل الصيانة والتطوير:

```
prisma/
├── schema.prisma          # المخطط الرئيسي الموحد
├── base.prisma           # الإعدادات الأساسية (المولد + قاعدة البيانات)
├── enums.prisma          # التعدادات (Enums) - 12 تعداد
├── core.prisma           # النماذج الأساسية - 6 نماذج
├── ai.prisma             # نماذج الذكاء الاصطناعي - 10 نماذج
├── advanced.prisma       # النماذج المتقدمة - 18 نموذج
├── README.md             # دليل المخططات الشامل
└── .gitignore           # ملف التجاهل
```

### النماذج الأساسية

#### 📋 إدارة المراسلات (`MinisterCorrespondence`)
- إدارة جميع أنواع المراسلات الواردة والصادرة
- تتبع دورة العمل الكاملة مع التصنيف التلقائي
- ربط بالقرارات والاجتماعات والأنشطة

#### ⚖️ إدارة القرارات (`MinisterDecision`)
- تتبع دورة حياة القرار من الصياغة وحتى التنفيذ
- تحليل التأثير والمخاطر بالذكاء الاصطناعي
- ربط بالمراسلات والاجتماعات والتقارير

#### 🤝 إدارة الاجتماعات (`MinisterMeeting`)
- جدولة الاجتماعات الرسمية والطارئة
- حفظ المحاضر والقرارات المتخذة
- تتبع الإجراءات المطلوبة والمتابعة

#### 📊 إدارة الأنشطة (`Activity`)
- تتبع جميع المهام والأنشطة اليومية
- ربط بالمراسلات والقرارات والاجتماعات
- إدارة الأولويات والحالات والمسؤوليات

### نماذج الذكاء الاصطناعي

#### 🔮 التنبيهات الاستباقية (`PredictiveAlert`)
- تنبؤ بالأحداث الهامة والمخاطر المحتملة
- إرسال تنبيهات استباقية ذكية
- تحليل الفرص والتهديدات

#### 🧠 تحليل القرارات (`AiDecisionAnalysis`)
- تحليل البيانات بالذكاء الاصطناعي المتقدم
- استخراج الرؤى والتوصيات الذكية
- تقييم التأثيرات المتوقعة ودرجة الثقة

#### 💬 المساعد الافتراضي (`AiAssistant`)
- معالجة الاستعلامات باللغة الطبيعية
- تقديم المساعدة والإجابات الذكية
- تحليل الاستعلامات المعقدة واستخراج المعلومات

### النماذج المتقدمة

#### 📄 إدارة الوثائق الذكية (`SmartDocumentManager`)
- إدارة الوثائق بطريقة ذكية مع البحث المتقدم
- التصنيف التلقائي واستخراج الكلمات المفتاحية
- التعرف على اللغة وتلخيص المحتوى

#### 🤝 نظام التعاون (`CollaborationSystem`)
- إدارة جلسات التعاون والمشاركة
- قنوات التواصل والمهام المشتركة
- تتبع النشاطات والتفاعلات

#### 📈 إدارة الميزانية الذكية (`SmartBudgetManager`)
- إدارة الميزانيات مع التنبؤ والتحليل
- تحليل التباين وتحسين الإنفاق
- التنبيهات المالية والتوصيات

### التعدادات (Enums)

تم تعريف 12 تعداد شامل لضمان اتساق البيانات:
- `AlertType` - أنواع التنبيهات
- `AlertPriority` - أولويات التنبيهات
- `AlertStatus` - حالات التنبيهات
- `AlertImpact` - مستويات التأثير
- `CorrespondenceType` - أنواع المراسلات
- `DecisionType` - أنواع القرارات
- `MeetingType` - أنواع الاجتماعات
- وغيرها...

### التعليقات العربية الشاملة

تم إضافة تعليقات عربية مفصلة على كل:
- نموذج مع وصف وظيفته
- حقل مع شرح الغرض منه
- علاقة مع توضيح الربط
- تعداد مع قيم ممكنة

### أوامر Prisma المفيدة

```bash
# التحقق من صحة المخطط
npx prisma validate

# توليد العميل الجديد
npx prisma generate

# دفع التغييرات لقاعدة البيانات
npx prisma db push

# عرض المخطط في المتصفح
npx prisma studio

# إعادة تعيين قاعدة البيانات (بحذر!)
npx prisma db reset
```

## 🤝 المساهمة

نرحب بالمساهمات! يرجى اتباع الخطوات التالية:

1. **Fork المشروع**
2. **إنشاء branch جديد**: `git checkout -b feature/amazing-feature`
3. **Commit التغييرات**: `git commit -m 'Add amazing feature'`
4. **Push إلى Branch**: `git push origin feature/amazing-feature`
5. **إنشاء Pull Request**

## 📝 الترخيص

هذا المشروع محمي بحقوق الطبع والنشر ومرخص تحت رخصة MIT.

## 📞 الدعم

للحصول على الدعم أو الإبلاغ عن مشاكل:
- **البريد الإلكتروني**: support@smart-erp.edu
- **الهاتف**: +966 XX XXX XXXX
- **GitHub Issues**: [إنشاء Issue جديد](https://github.com/your-username/smart-higher-education-erp/issues)

## 🎉 الشكر والتقدير

نشكر جميع المساهمين والمطورين الذين ساهموا في تطوير هذا النظام المتقدم.

---

**تم تطوير هذا النظام باستخدام أحدث التقنيات لخدمة التعليم العالي في المملكة العربية السعودية** 🇸🇦
