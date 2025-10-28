# 📋 دليل إعداد البيئة - Environment Setup Guide

## متطلبات النظام - System Requirements

### البرمجيات المطلوبة:
- **Node.js**: 18.0 أو أحدث
- **PostgreSQL**: 13.0 أو أحدث
- **Git**: للتحكم في النسخ
- **npm** أو **bun** أو **yarn**: لإدارة التبعيات

### الأجهزة الموصى بها:
- **RAM**: 8GB على الأقل (16GB موصى به)
- **CPU**: 4 cores على الأقل
- **Storage**: 10GB مساحة فارغة على الأقل

## 🚀 خطوات التثبيت - Installation Steps

### 1. استنساخ المشروع
```bash
git clone https://github.com/your-username/smart-higher-education-erp.git
cd smart-higher-education-erp
```

### 2. تثبيت التبعيات
```bash
# باستخدام npm
npm install

# أو باستخدام bun (أسرع)
bun install

# أو باستخدام yarn
yarn install
```

### 3. إعداد متغيرات البيئة

أنشئ ملف `.env.local` في المجلد الرئيسي للمشروع:

```env
# قاعدة البيانات
DATABASE_URL="postgresql://username:password@localhost:5432/smart_higher_education_erp"

# المصادقة
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here"

# tRPC
TRPC_URL="http://localhost:3000/api/trpc"

# خدمات الذكاء الاصطناعي (اختيارية)
OPENAI_API_KEY="your-openai-api-key"
ANTHROPIC_API_KEY="your-anthropic-api-key"

# الأمان
JWT_SECRET="your-jwt-secret-key-here"
ENCRYPTION_KEY="your-32-character-encryption-key"

# التطوير
NODE_ENV="development"
DEBUG="true"
```

### 4. إعداد قاعدة البيانات

#### إنشاء قاعدة البيانات:
```sql
-- إنشاء قاعدة البيانات
CREATE DATABASE smart_higher_education_erp;

-- إنشاء المستخدم
CREATE USER erp_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE smart_higher_education_erp TO erp_user;
```

#### إعداد Prisma:
```bash
# توليد Prisma Client
npm run db:generate

# دفع schema إلى قاعدة البيانات
npm run db:push

# إدخال البيانات التجريبية
npm run db:seed

# فتح Prisma Studio (اختياري)
npm run db:studio
```

### 5. تشغيل التطبيق
```bash
# التطوير
npm run dev

# أو باستخدام bun
bun run dev
```

### 6. فتح التطبيق
افتح المتصفح واذهب إلى:
```
http://localhost:3000
```

## 🔧 أوامر مفيدة - Useful Commands

### إدارة قاعدة البيانات:
```bash
# توليد Prisma Client
npm run db:generate

# دفع schema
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

### التطوير:
```bash
# تشغيل الخادم التطويري
npm run dev

# بناء التطبيق
npm run build

# تشغيل في الإنتاج
npm run start

# فحص الأخطاء
npm run lint
```

### الميزات الثورية:
```bash
# تشغيل نظام الميزات الثورية
npm run revolutionary:start

# إدخال بيانات الميزات الثورية
npm run revolutionary:seed

# التشغيل التلقائي للميزات
npm run revolutionary:auto
```

## 🗄️ هيكل قاعدة البيانات - Database Schema

### الجداول الرئيسية:
- **minister_correspondence**: المراسلات الوزارية
- **minister_decisions**: القرارات الوزارية
- **minister_meetings**: الاجتماعات الوزارية
- **minister_reports**: التقارير الوزارية
- **activities**: الأنشطة والمهام
- **predictive_alerts**: التنبيهات الاستباقية
- **ai_decision_analyses**: تحليلات الذكاء الاصطناعي
- **digital_signatures**: التوقيعات الرقمية
- **archives**: نظام الأرشفة

## 🎯 الميزات الثورية الـ 25

### الميزات الأساسية (نشطة افتراضياً):
1. 📊 الإحصائيات السريعة
2. 🔥 فلتر الأولوية
3. 📈 نظرة عامة على الحالات
4. 🕐 الأنشطة الحديثة
5. 💰 متتبع الميزانية
6. 🔔 مركز الإشعارات
7. 🔍 البحث والفلترة

### الميزات المتقدمة:
8. 📅 العرض الزمني
9. 👥 مركز التعاون
10. 📄 إدارة الوثائق
11. 📊 مقاييس الأداء
12. 🛡️ تقييم المخاطر
13. 🤖 رؤى الذكاء الاصطناعي
14. 📤 خيارات التصدير
15. 📆 التكامل مع التقويم
16. 👨‍💼 إدارة الفريق
17. 📈 تتبع التقدم
18. 🏆 مراقبة الجودة
19. 📋 سجل التدقيق
20. 📚 قاعدة المعرفة
21. ⚡ إدارة سير العمل
22. ✅ فحص الامتثال
23. 📊 تخصيص الموارد
24. 👥 إدارة أصحاب المصلحة
25. 📈 لوحة التقارير

## 🔐 المصادقة والأمان

### المستخدمون الافتراضيين:
- **الوزير**: minister@education.gov
- **نائب الوزير**: deputy@education.gov
- **مدير عام**: director@education.gov

### الأذونات:
- **canCreateDecisions**: إنشاء القرارات
- **canApproveDecisions**: اعتماد القرارات
- **canSignDocuments**: التوقيع الرقمي
- **canViewAllReports**: عرض جميع التقارير
- **canAccessAIAssistant**: الوصول للمساعد الذكي
- **canManageMeetings**: إدارة الاجتماعات

## 🚨 استكشاف الأخطاء - Troubleshooting

### مشاكل شائعة:

#### 1. خطأ في الاتصال بقاعدة البيانات:
```bash
# تحقق من متغير DATABASE_URL
echo $DATABASE_URL

# تحقق من تشغيل PostgreSQL
sudo systemctl status postgresql

# إعادة إنشاء قاعدة البيانات
npm run db:reset
```

#### 2. خطأ في Prisma Client:
```bash
# إعادة توليد Prisma Client
npm run db:generate

# دفع schema مرة أخرى
npm run db:push
```

#### 3. خطأ في tRPC:
```bash
# تحقق من إعدادات tRPC
# تأكد من أن appRouter يتضمن جميع الراوترز
```

#### 4. مشاكل في الميزات الثورية:
```bash
# تشغيل نظام الميزات الثورية يدوياً
npm run revolutionary:start

# إدخال البيانات مرة أخرى
npm run revolutionary:seed
```

## 🌐 API Endpoints

### tRPC Endpoints:
- `/api/trpc/ministerOffice.*` - عمليات مكتب الوزير
- `/api/trpc/decisionHeaderFeatures.*` - ميزات رأس القرارات
- `/api/trpc/revolutionary.*` - الميزات الثورية

### REST Endpoints:
- `/api/predictive-alerts` - التنبيهات الاستباقية
- `/api/ai-assistant` - المساعد الذكي

## 📱 الاستخدام

### للمطورين:
```typescript
// استخدام tRPC hooks
import { trpc } from '@/trpc/client';

function DecisionComponent() {
  const { data: decisions, isLoading } = trpc.ministerOffice.decisions.getAll.useQuery({
    limit: 10,
    status: 'approved'
  });

  const { data: stats } = trpc.decisionHeaderFeatures.getQuickStats.useQuery();

  return (
    <div>
      {/* عرض البيانات */}
    </div>
  );
}
```

### للمستخدمين:
1. **تسجيل الدخول** كـ "وزير" أو "نائب وزير"
2. **لوحة التحكم** - عرض الإحصائيات والمؤشرات
3. **القرارات** - إدارة واعتماد القرارات
4. **المراسلات** - إدارة المراسلات الواردة والصادرة
5. **الاجتماعات** - جدولة وإدارة الاجتماعات
6. **المساعد الذكي** - طرح الأسئلة والحصول على الإجابات
7. **الميزات الثورية** - استخدام الـ 25 ميزة المتقدمة

## 🔍 مراقبة الأداء

### Performance Monitoring:
- **Database Queries**: مراقبة سرعة الاستعلامات
- **API Response Times**: مراقبة أوقات الاستجابة
- **Error Rates**: مراقبة معدلات الأخطاء
- **User Activity**: مراقبة نشاط المستخدمين

### Logging:
```bash
# سجلات التطبيق
npm run logs

# سجلات قاعدة البيانات
npm run db:logs
```

## 🚀 النشر - Deployment

### Vercel (Recommended):
```bash
# تثبيت Vercel CLI
npm i -g vercel

# نشر التطبيق
vercel

# إعداد متغيرات البيئة في لوحة Vercel
```

### Docker:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## 📞 الدعم والمساعدة

### قنوات الدعم:
- **البريد الإلكتروني**: support@smart-erp.edu
- **الوثائق**: [راجع الوثائق](./README.md)
- **GitHub Issues**: [أنشئ مشكلة جديدة](https://github.com/your-username/smart-higher-education-erp/issues)

### موارد إضافية:
- [توثيق Next.js](https://nextjs.org/docs)
- [توثيق Prisma](https://www.prisma.io/docs)
- [توثيق tRPC](https://trpc.io/docs)
- [توثيق React Query](https://tanstack.com/query/latest)

---

**🎉 تم تطوير هذا النظام بأحدث التقنيات لخدمة التعليم العالي في المملكة العربية السعودية**
