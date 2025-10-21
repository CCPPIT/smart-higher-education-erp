import { Metadata } from 'next';
import { Zap, Lightbulb, Award, TrendingUp, DollarSign, Users, Target, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'البحث العلمي والابتكار - وزارة التعليم العالي',
  description: 'إدارة البحوث العلمية والابتكار والتطوير التقني',
};

export default function ResearchInnovationPage() {
  const stats = [
    { title: 'المشاريع البحثية', value: '1,247', icon: BookOpen, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'الباحثون المسجلون', value: '15.8K', icon: Users, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'المنشورات العلمية', value: '8,934', icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'البراءات المسجلة', value: '456', icon: Zap, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { title: 'الميزانية البحثية', value: '4.2B', icon: DollarSign, color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    { title: 'معدل الاستشهاد', value: '2.8', icon: TrendingUp, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
  ];

  const initiatives = [
    {
      name: 'برنامج الابتكار الوطني',
      description: 'دعم المشاريع الابتكارية ذات التأثير الوطني',
      budget: '1.8 مليار ريال',
      projects: '156 مشروع',
      impact: 'تحويلي',
      timeline: '2023-2028'
    },
    {
      name: 'مركز التميز في الذكاء الاصطناعي',
      description: 'تطوير حلول ذكية للتحديات الوطنية',
      budget: '950 مليون ريال',
      projects: '89 مشروع',
      impact: 'استراتيجي',
      timeline: '2022-2027'
    },
    {
      name: 'برنامج البحوث التطبيقية',
      description: 'ربط البحوث الأكاديمية بالاحتياجات الصناعية',
      budget: '1.2 مليار ريال',
      projects: '234 مشروع',
      impact: 'اقتصادي',
      timeline: '2024-2029'
    },
  ];

  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-purple-100 rounded-xl">
            <Zap className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">البحث العلمي والابتكار</h1>
            <p className="text-gray-600 text-lg mt-1">إدارة البحوث والابتكار والتطوير التقني في التعليم العالي</p>
          </div>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className={`w-12 h-12 mx-auto mb-3 p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* المبادرات البحثية */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-purple-600" />
            أبرز المبادرات البحثية والابتكارية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {initiatives.map((initiative, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{initiative.name}</h3>
                      <p className="text-sm text-gray-600">{initiative.description}</p>
                    </div>
                    <Badge variant="outline">{initiative.timeline}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">الميزانية:</span>
                      <span className="font-medium text-gray-900 ml-2">{initiative.budget}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">المشاريع:</span>
                      <span className="font-medium text-gray-900 ml-2">{initiative.projects}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">التأثير:</span>
                      <span className="font-medium text-gray-900 ml-2">{initiative.impact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* الإنجازات البحثية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              أبرز الإنجازات البحثية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Award className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-gray-900">جائزة التميز في البحث العلمي</h4>
                  <p className="text-sm text-gray-600">حصول 23 باحث سعودي على جوائز دولية</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <Target className="w-5 h-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-gray-900">براءات الاختراع المسجلة</h4>
                  <p className="text-sm text-gray-600">456 براءة اختراع في مجالات التقنية والطب</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <div>
                  <h4 className="font-medium text-gray-900">المنشورات العلمية</h4>
                  <p className="text-sm text-gray-600">8,934 بحث منشور في مجلات عالمية مرموقة</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              مؤشرات الأداء البحثي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">2.8</div>
                <div className="text-sm text-gray-600">معدل الاستشهاد (H-index)</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-600">89%</div>
                  <div className="text-xs text-gray-600">زيادة في التمويل</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">156</div>
                  <div className="text-xs text-gray-600">مشروع بحثي</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-xl font-bold text-purple-600">234</div>
                  <div className="text-xs text-gray-600">شراكة بحثية</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-xl font-bold text-orange-600">67</div>
                  <div className="text-xs text-gray-600">مؤتمر علمي</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
