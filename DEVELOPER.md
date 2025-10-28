# 🚀 Smart Higher Education ERP - Developer Guide

## 📋 نظرة عامة
نظام إدارة التعليم العالي الذكي المبني على أحدث التقنيات مع 25 ميزة ثورية مدعومة بالذكاء الاصطناعي.

## 🛠️ البنية التقنية

### Frontend Stack
- **Next.js 14+** - React Framework مع App Router
- **TypeScript** - Type Safety كامل
- **Tailwind CSS** - Styling مع Design System
- **Framer Motion** - Animations متقدمة
- **Radix UI** - Accessible Components
- **React Query (TanStack)** - Data Fetching و State Management

### Backend Stack
- **tRPC** - Type-safe API Layer
- **Prisma** - Database ORM مع Type Safety
- **PostgreSQL** - قاعدة بيانات قوية
- **Zod** - Schema Validation
- **NextAuth.js** - Authentication

### AI & Advanced Features
- **OpenAI GPT-4** - AI Assistant
- **Predictive Analytics** - تنبيهات استباقية
- **Smart Document Management** - إدارة وثائق ذكية
- **Risk Assessment** - تقييم المخاطر الآلي

## 📁 هيكل المشروع

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── dashboard/         # Dashboard Pages
│   └── ...
├── components/            # React Components
│   ├── ui/               # Reusable UI Components
│   ├── dashboard/        # Dashboard Components
│   └── ...
├── lib/                  # Utilities & Database
│   ├── db.ts            # Prisma Client
│   └── ...
├── trpc/                # tRPC Configuration
│   ├── init.ts          # tRPC Setup
│   ├── routers/         # API Routers
│   └── schemas/         # Zod Schemas
├── hooks/               # Custom React Hooks
├── types/               # TypeScript Types
└── ...

prisma/
├── schema.prisma        # Database Schema
└── seed.ts             # Sample Data

scripts/                # Automation Scripts
└── setup-system.ts     # Complete Setup Script
```

## 🚀 التشغيل السريع

### 1. متطلبات النظام
```bash
Node.js 18+
PostgreSQL 13+
Git
```

### 2. التثبيت
```bash
# استنساخ المشروع
git clone <repository-url>
cd smart-higher-education-erp

# تثبيت التبعيات
npm install

# إعداد قاعدة البيانات
npm run setup

# أو يدوياً:
# npm run db:generate
# npm run db:push
# npm run db:seed
# npm run revolutionary:seed

# تشغيل التطبيق
npm run dev
```

### 3. الوصول للتطبيق
- **Main App**: http://localhost:3000
- **tRPC API**: http://localhost:3000/api/trpc
- **Prisma Studio**: http://localhost:5555

## 🔧 التطوير

### إضافة ميزة جديدة

#### 1. إنشاء Component
```typescript
// src/components/features/NewFeature.tsx
import React from 'react';
import { NewFeatureProps } from './types';

export const NewFeature: React.FC<NewFeatureProps> = ({
  data,
  onAction,
  isLoading,
  error
}) => {
  return (
    <div className="new-feature">
      {/* Component implementation */}
    </div>
  );
};
```

#### 2. إضافة Types
```typescript
// src/components/features/types.ts
export interface NewFeatureProps {
  data: NewFeatureData;
  onAction: (id: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

export interface NewFeatureData {
  id: string;
  name: string;
  status: 'active' | 'inactive';
}
```

#### 3. إضافة tRPC Procedure
```typescript
// src/trpc/routers/features.ts
export const featuresRouter = createTRPCRouter({
  getNewFeature: baseProcedure
    .input(z.object({
      id: z.string()
    }))
    .query(async ({ input }) => {
      return await prisma.newFeature.findUnique({
        where: { id: input.id }
      });
    }),

  createNewFeature: baseProcedure
    .input(newFeatureSchema)
    .mutation(async ({ input }) => {
      return await prisma.newFeature.create({
        data: input
      });
    })
});
```

#### 4. إضافة Hook
```typescript
// src/hooks/useNewFeature.ts
export const useNewFeature = (id: string) => {
  return useQuery({
    queryKey: ['newFeature', id],
    queryFn: () => trpc.features.getNewFeature.query({ id }),
    enabled: !!id
  });
};
```

#### 5. إضافة Schema
```typescript
// src/trpc/schemas/features.ts
export const newFeatureSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  status: z.enum(['active', 'inactive']),
});
```

#### 6. تحديث Feature Configuration
```typescript
// src/components/DecisionHeaderFeatures/DecisionHeaderFeatures.tsx
const FEATURE_CONFIG = {
  // ... existing features
  newFeature: {
    id: 'newFeature',
    title: 'الميزة الجديدة',
    icon: '🆕',
    description: 'وصف الميزة الجديدة',
    component: NewFeature,
    defaultEnabled: false,
    gridCols: 2
  }
} as const;
```

### إضافة tRPC Router جديد

#### 1. إنشاء Router
```typescript
// src/trpc/routers/new-module.ts
import { z } from 'zod';
import { baseProcedure, createTRPCRouter } from '../init';
import prisma from '@/lib/db';

export const newModuleRouter = createTRPCRouter({
  // Query example
  getAll: baseProcedure
    .input(z.object({
      limit: z.number().default(50),
      offset: z.number().default(0)
    }))
    .query(async ({ input }) => {
      return await prisma.newModule.findMany({
        take: input.limit,
        skip: input.offset,
        orderBy: { createdAt: 'desc' }
      });
    }),

  // Mutation example
  create: baseProcedure
    .input(newModuleSchema)
    .mutation(async ({ input }) => {
      return await prisma.newModule.create({
        data: input
      });
    })
});
```

#### 2. إضافة إلى App Router
```typescript
// src/trpc/routers/_app.ts
import { newModuleRouter } from './new-module';

export const appRouter = createTRPCRouter({
  // ... existing routers
  newModule: newModuleRouter,
});
```

#### 3. إضافة Schema
```typescript
// src/trpc/schemas/new-module.ts
export const newModuleSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active')
});
```

## 🎨 Styling Guidelines

### Color Scheme
```css
/* Primary Colors */
--primary: #2563eb;     /* Blue 600 */
--primary-dark: #1d4ed8; /* Blue 700 */
--primary-light: #3b82f6; /* Blue 500 */

/* Status Colors */
--success: #10b981;     /* Emerald 500 */
--warning: #f59e0b;     /* Amber 500 */
--error: #ef4444;       /* Red 500 */
--info: #06b6d4;        /* Cyan 500 */
```

### Component Structure
```typescript
interface ComponentProps {
  // Required props first
  data: DataType;
  onAction: (id: string) => void;

  // Optional props
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

export const Component: React.FC<ComponentProps> = ({
  data,
  onAction,
  isLoading = false,
  error = null,
  className = ''
}) => {
  return (
    <div className={cn('component-base', className)}>
      {/* Component content */}
    </div>
  );
};
```

## 📊 Database Schema

### أهم الجداول:

#### MinisterDecision
```sql
- id: String (Primary Key)
- title: String
- description: String
- decisionType: String (enum)
- priority: String (enum)
- status: String (enum)
- decisionNumber: String (unique)
- budget: Float (optional)
- implementationDate: DateTime (optional)
- createdAt: DateTime
- updatedAt: DateTime
```

#### Activity
```sql
- id: String (Primary Key)
- type: String
- title: String
- description: String (optional)
- priority: String (enum)
- status: String (enum)
- assignee: String (optional)
- createdAt: DateTime
- updatedAt: DateTime
```

#### PredictiveAlert
```sql
- id: String (Primary Key)
- title: String
- description: String
- type: String
- priority: String (enum)
- predictedDate: DateTime
- confidence: Float
- status: String (enum)
- createdAt: DateTime
```

## 🔐 المصادقة والأمان

### NextAuth Configuration
```typescript
// auth.ts
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // Authentication logic
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/auth/signin'
  }
};
```

### Permissions System
```typescript
interface UserPermissions {
  canCreateDecisions: boolean;
  canApproveDecisions: boolean;
  canSignDocuments: boolean;
  canViewAllReports: boolean;
  canAccessAIAssistant: boolean;
  canManageMeetings: boolean;
}
```

## 🤖 الميزات الثورية

### AI Integration
```typescript
// AI Assistant
const aiResponse = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [
    {
      role: 'user',
      content: 'Analyze this decision and provide recommendations'
    }
  ]
});
```

### Predictive Analytics
```typescript
// Predictive Alert Generation
const alert = await prisma.predictiveAlert.create({
  data: {
    title: 'Decision Implementation Delay Predicted',
    description: 'Based on historical data, this decision may be delayed',
    type: 'warning',
    priority: 'high',
    predictedDate: new Date('2024-03-15'),
    confidence: 0.85,
    recommendedAction: 'Allocate additional resources'
  }
});
```

## 🧪 الاختبار

### Unit Tests
```typescript
// src/__tests__/components/NewFeature.test.tsx
import { render, screen } from '@testing-library/react';
import { NewFeature } from '@/components/features/NewFeature';

describe('NewFeature', () => {
  it('renders correctly', () => {
    render(<NewFeature data={mockData} onAction={mockAction} />);
    expect(screen.getByText('New Feature')).toBeInTheDocument();
  });
});
```

### Integration Tests
```typescript
// src/__tests__/api/decision.test.ts
import { createMocks } from 'node-mocks-http';
import { POST } from '@/app/api/decisions/route';

describe('/api/decisions', () => {
  it('creates decision successfully', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: validDecisionData
    });

    await POST(req, res);
    expect(res._getStatusCode()).toBe(201);
  });
});
```

## 🚀 النشر

### Development
```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Production server
```

### Production
```bash
# Environment variables
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
JWT_SECRET="..."

# Build and deploy
npm run build
npm run start
```

## 📚 المراجع والموارد

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [tRPC Docs](https://trpc.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Best Practices
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Database Design](https://www.prisma.io/dataguide)

## 🤝 المساهمة

### Development Workflow
1. **Create Feature Branch**: `git checkout -b feature/amazing-feature`
2. **Make Changes**: Implement your feature
3. **Run Tests**: `npm run test`
4. **Lint Code**: `npm run lint`
5. **Commit**: `git commit -m 'Add amazing feature'`
6. **Push**: `git push origin feature/amazing-feature`
7. **Create PR**: Submit pull request

### Code Style
- **ESLint**: Configured with Next.js rules
- **Prettier**: Code formatting
- **TypeScript**: Strict mode enabled
- **Import Order**: Alphabetical with groups

## 📞 الدعم

### Getting Help
- **Documentation**: Check README.md and SETUP.md
- **Issues**: Create GitHub issue
- **Discussions**: Use GitHub discussions
- **Email**: development@smart-erp.edu

### Common Issues
- **Database Connection**: Check DATABASE_URL
- **tRPC Errors**: Verify router configuration
- **Build Errors**: Run `npm run build` to identify issues
- **Type Errors**: Check TypeScript configuration

## 📈 Performance

### Optimization Techniques
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **Bundle Analysis**: Use `@next/bundle-analyzer`
- **Caching**: React Query with smart caching
- **Database**: Prisma with query optimization

### Monitoring
- **Lighthouse**: Performance auditing
- **Web Vitals**: Core web vitals tracking
- **Error Tracking**: Sentry integration
- **Analytics**: Custom analytics implementation

## 🔄 CI/CD

### GitHub Actions
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run test
      - run: npm run build
```

## 📜 الترخيص

MIT License - see LICENSE file for details.

---

**🎯 تم تطوير هذا النظام بأحدث المعايير والتقنيات لخدمة التعليم العالي**
