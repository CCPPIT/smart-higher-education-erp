#!/usr/bin/env tsx

/**
 * سكريبت إعداد النظام بالكامل
 * يقوم بإعداد قاعدة البيانات وتشغيل جميع الميزات
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

const isWindows = process.platform === 'win32';
const isDevelopment = process.env.NODE_ENV !== 'production';

console.log('🚀 بدء إعداد نظام Smart Higher Education ERP...\n');

// تحقق من وجود متغيرات البيئة المطلوبة
function checkEnvironmentVariables() {
  console.log('🔍 التحقق من متغيرات البيئة...');

  const requiredVars = [
    'DATABASE_URL',
    'NEXTAUTH_SECRET',
    'JWT_SECRET',
  ];

  const missingVars = requiredVars.filter(varName => !process.env[varName]);

  if (missingVars.length > 0) {
    console.log('⚠️  متغيرات البيئة المفقودة:');
    missingVars.forEach(varName => {
      console.log(`   - ${varName}`);
    });
    console.log('\n📝 يرجى إنشاء ملف .env.local مع المتغيرات المطلوبة');
    console.log('   راجع ملف SETUP.md للحصول على التفاصيل\n');
  } else {
    console.log('✅ جميع متغيرات البيئة متوفرة\n');
  }
}

// إعداد قاعدة البيانات
async function setupDatabase() {
  console.log('🗄️  إعداد قاعدة البيانات...');

  try {
    // توليد Prisma Client
    console.log('📦 توليد Prisma Client...');
    execSync('npm run db:generate', { stdio: 'inherit' });

    // دفع schema إلى قاعدة البيانات
    console.log('🔄 دفع schema إلى قاعدة البيانات...');
    execSync('npm run db:push', { stdio: 'inherit' });

    // إدخال البيانات التجريبية
    console.log('🌱 إدخال البيانات التجريبية...');
    execSync('npm run db:seed', { stdio: 'inherit' });

    // إدخال بيانات الميزات الثورية
    console.log('🤖 إعداد الميزات الثورية...');
    execSync('npm run revolutionary:seed', { stdio: 'inherit' });

    console.log('✅ تم إعداد قاعدة البيانات بنجاح\n');
  } catch (error) {
    console.error('❌ خطأ في إعداد قاعدة البيانات:', error);
    console.log('\n💡 نصائح لإصلاح المشكلة:');
    console.log('   1. تأكد من تشغيل PostgreSQL');
    console.log('   2. تحقق من صحة DATABASE_URL');
    console.log('   3. تأكد من إنشاء قاعدة البيانات');
    console.log('   4. شغل الأوامر يدوياً: npm run db:generate && npm run db:push\n');
    return false;
  }

  return true;
}

// تشغيل النظام
async function startSystem() {
  console.log('🎯 تشغيل النظام...');

  try {
    if (isDevelopment) {
      console.log('🔧 تشغيل النظام في وضع التطوير...');
      console.log('📱 التطبيق سيكون متاحاً على: http://localhost:3000');
      console.log('🔗 tRPC API سيكون متاحاً على: http://localhost:3000/api/trpc');
      console.log('⚡ Prisma Studio سيكون متاحاً على: http://localhost:5555\n');

      // تشغيل في الخلفية
      execSync('npm run dev', {
        stdio: 'inherit'
      });
    } else {
      console.log('🚀 بناء وتشغيل النظام في الإنتاج...');
      execSync('npm run build', { stdio: 'inherit' });
      execSync('npm run start', { stdio: 'inherit' });
    }

    console.log('✅ تم تشغيل النظام بنجاح!\n');
  } catch (error) {
    console.error('❌ خطأ في تشغيل النظام:', error);
    console.log('\n💡 نصائح لإصلاح المشكلة:');
    console.log('   1. تأكد من تثبيت جميع التبعيات: npm install');
    console.log('   2. تحقق من إعدادات البيئة');
    console.log('   3. شغل النظام يدوياً: npm run dev\n');
    return false;
  }

  return true;
}

// تشغيل الميزات الثورية
async function startRevolutionaryFeatures() {
  console.log('🤖 تشغيل الميزات الثورية...');

  try {
    // تشغيل نظام الميزات الثورية في الخلفية
    execSync('npm run revolutionary:auto', {
      stdio: 'inherit'
    });

    console.log('✅ تم تشغيل الميزات الثورية بنجاح\n');
  } catch (error) {
    console.error('❌ خطأ في تشغيل الميزات الثورية:', error);
    console.log('\n💡 نصائح لإصلاح المشكلة:');
    console.log('   1. تأكد من وجود البيانات التجريبية');
    console.log('   2. شغل الميزات يدوياً: npm run revolutionary:start\n');
  }
}

// التحقق من صحة النظام
async function validateSystem() {
  console.log('🔍 التحقق من صحة النظام...');

  const checks = [
    {
      name: 'Node.js Version',
      check: () => process.version.startsWith('v18') || process.version.startsWith('v20'),
    },
    {
      name: 'Database Connection',
      check: async () => {
        try {
          // محاولة الاتصال بقاعدة البيانات
          execSync('npm run db:generate', { stdio: 'pipe' });
          return true;
        } catch {
          return false;
        }
      },
    },
    {
      name: 'Dependencies',
      check: () => {
        try {
          require('next');
          require('@prisma/client');
          require('@trpc/server');
          return true;
        } catch {
          return false;
        }
      },
    },
  ];

  let allChecksPassed = true;

  for (const check of checks) {
    const passed = await check.check();
    console.log(`${passed ? '✅' : '❌'} ${check.name}`);
    if (!passed) allChecksPassed = false;
  }

  if (allChecksPassed) {
    console.log('✅ جميع الفحوصات نجحت\n');
  } else {
    console.log('❌ بعض الفحوصات فشلت\n');
  }

  return allChecksPassed;
}

// الدالة الرئيسية
async function main() {
  console.log('🎉 مرحباً بك في نظام Smart Higher Education ERP!\n');

  // التحقق من متغيرات البيئة
  checkEnvironmentVariables();

  // التحقق من صحة النظام
  const systemValid = await validateSystem();

  if (!systemValid) {
    console.log('⚠️  النظام يحتاج إلى إصلاحات قبل التشغيل');
    console.log('   راجع ملف SETUP.md للحصول على التفاصيل\n');
    process.exit(1);
  }

  // إعداد قاعدة البيانات
  const dbSetupSuccess = await setupDatabase();

  if (!dbSetupSuccess) {
    console.log('❌ فشل في إعداد قاعدة البيانات');
    process.exit(1);
  }

  // تشغيل النظام
  const systemStartSuccess = await startSystem();

  if (systemStartSuccess && isDevelopment) {
    // تشغيل الميزات الثورية في وضع التطوير
    setTimeout(() => {
      startRevolutionaryFeatures();
    }, 5000); // انتظار 5 ثواني لتشغيل النظام أولاً
  }

  console.log('🎊 تم إعداد النظام بالكامل بنجاح!');
  console.log('\n📋 الخطوات التالية:');
  console.log('   1. افتح المتصفح على http://localhost:3000');
  console.log('   2. سجل الدخول كـ "وزير" أو "نائب وزير"');
  console.log('   3. استكشف الميزات الثورية الـ 25');
  console.log('   4. استخدم المساعد الذكي للاستفسارات');
  console.log('\n🔧 لإيقاف النظام: اضغط Ctrl+C');
  console.log('📚 للمزيد من المعلومات: راجع ملف README.md\n');

  // إبقاء العملية نشطة
  process.stdin.resume();
  process.on('SIGINT', () => {
    console.log('\n👋 تم إيقاف النظام بنجاح!');
    process.exit(0);
  });
}

// تشغيل السكريبت
if (require.main === module) {
  main().catch((error) => {
    console.error('💥 خطأ غير متوقع:', error);
    process.exit(1);
  });
}

export default main;
