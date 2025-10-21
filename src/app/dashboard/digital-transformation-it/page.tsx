import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'التحول الرقمي والتقنيات - وزارة التعليم العالي',
  description: 'إدارة التحول الرقمي وتكنولوجيا المعلومات في التعليم العالي',
};

export default function CategoryPage() {
  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-blue-100 rounded-xl">
            <div className="w-8 h-8 bg-blue-600 rounded"></div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">فئة جديدة</h1>
            <p className="text-gray-600 text-lg mt-1">إدارة شاملة للفئة في التعليم العالي</p>
          </div>
        </div>
      </div>

      {/* محتوى الصفحة */}
      <Card>
        <CardHeader>
          <CardTitle>مرحباً بك في الفئة الجديدة</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            هذه صفحة جديدة للفئة المحددة. يمكن تخصيص هذه الصفحة حسب احتياجات الإدارة.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
