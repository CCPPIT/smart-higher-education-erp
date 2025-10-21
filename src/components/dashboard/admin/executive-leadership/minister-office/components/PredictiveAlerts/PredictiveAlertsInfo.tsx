// مكون معلومات النظام
// يعرض شرح كيفية عمل نظام التنبيهات الاستباقية

'use client';

import React from 'react'; // استيراد React
import { Brain } from 'lucide-react'; // استيراد الأيقونة
import { Card, CardContent } from '@/components/ui/card'; // استيراد مكونات البطاقة

// مكون معلومات النظام - متجاوب بالكامل مع جميع الأجهزة
const PredictiveAlertsInfo: React.FC = () => {
  return (
    // بطاقة معلومات النظام مع تصميم متجاوب
    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 w-full">
      <CardContent className="p-4 sm:p-5 md:p-6 lg:p-8">
        {/* تخطيط المحتوى - متجاوب بالكامل */}
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center gap-4 sm:gap-5 md:gap-6">

          {/* أيقونة النظام - متجاوبة ومركزة */}
          <div className="flex justify-center sm:justify-start flex-shrink-0">
            <div className="p-3 sm:p-4 md:p-5 bg-blue-100 rounded-xl shadow-sm">
              <Brain className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 text-blue-600" />
            </div>
          </div>

          {/* نص الشرح - متجاوب بالكامل */}
          <div className="flex-1 min-w-0 text-center sm:text-right">
            {/* عنوان الشرح - متجاوب */}
            <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg md:text-xl lg:text-2xl leading-tight">
              كيف يعمل نظام التنبيهات الاستباقية؟
            </h3>

            {/* قائمة المزايا - متجاوبة ومنظمة حسب الشاشة */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4 text-sm sm:text-base text-gray-600">

              {/* ميزة 1 */}
              <div className="flex items-start gap-3 p-2 sm:p-3 rounded-lg bg-white/50">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                <span className="leading-relaxed">
                  تحليل البيانات التاريخية والأنماط السلوكية من قاعدة البيانات
                </span>
              </div>

              {/* ميزة 2 */}
              <div className="flex items-start gap-3 p-2 sm:p-3 rounded-lg bg-white/50">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-500 rounded-full flex-shrink-0 mt-2"></div>
                <span className="leading-relaxed">
                  استخدام نماذج التعلم الآلي للتنبؤ بالمخاطر بدقة عالية
                </span>
              </div>

              {/* ميزة 3 */}
              <div className="flex items-start gap-3 p-2 sm:p-3 rounded-lg bg-white/50">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full flex-shrink-0 mt-2"></div>
                <span className="leading-relaxed">
                  كشف الفرص والتحديات قبل حدوثها مع اقتراح حلول فعالة
                </span>
              </div>

              {/* ميزة 4 */}
              <div className="flex items-start gap-3 p-2 sm:p-3 rounded-lg bg-white/50">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-orange-500 rounded-full flex-shrink-0 mt-2"></div>
                <span className="leading-relaxed">
                  تخزين وحفظ جميع البيانات بشكل آمن في قاعدة البيانات
                </span>
              </div>
            </div>

            {/* ملاحظة إضافية للشاشات الكبيرة */}
            <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 p-3 sm:p-4 bg-blue-100/50 rounded-lg border border-blue-200">
              <p className="text-xs sm:text-sm md:text-base text-blue-800 font-medium text-center sm:text-right">
                💡 يعتمد النظام على تقنيات الذكاء الاصطناعي المتقدمة لضمان دقة التنبؤات وفعالية الحلول المقترحة
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// تصدير المكون كافتراضي
export default PredictiveAlertsInfo;
