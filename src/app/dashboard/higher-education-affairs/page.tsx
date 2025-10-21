import { Metadata } from 'next';
import { BookOpen, GraduationCap, University, Award, Users, TrendingUp, Shield, Globe, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'التعليم الجامعي - وزارة التعليم العالي',
  description: 'إدارة شاملة للتعليم الجامعي في المملكة العربية السعودية',
};

export default function HigherEducationAffairsPage() {
  const stats = [
    { title: 'الجامعات الحكومية', value: '32', icon: University, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'الجامعات الأهلية', value: '18', icon: GraduationCap, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'الكليات التقنية', value: '45', icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'الطلاب الجامعيين', value: '1.2M', icon: Users, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { title: 'معدل التوظيف', value: '87%', icon: TrendingUp, color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    { title: 'الاعتمادات الدولية', value: '156', icon: Shield, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
  ];

  const programs = [
    {
      name: 'برنامج التحول الرقمي في التعليم العالي',
      description: 'تطوير البنية التحتية الرقمية وتحسين جودة التعليم الإلكتروني',
      status: 'نشط',
      budget: '2.5 مليار ريال',
      timeline: '2024-2028'
    },
    {
      name: 'برنامج تطوير الكوادر الأكاديمية',
      description: 'تأهيل وتطوير الكوادر التعليمية والبحثية في الجامعات',
      status: 'قيد التنفيذ',
      budget: '1.8 مليار ريال',
      timeline: '2023-2027'
    },
    {
      name: 'برنامج الشراكات الدولية',
      description: 'تعزيز التعاون الأكاديمي مع الجامعات العالمية المرموقة',
      status: 'مستمر',
      budget: '950 مليون ريال',
      timeline: '2022-2026'
    },
  ];

  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-blue-100 rounded-xl">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">التعليم الجامعي</h1>
            <p className="text-gray-600 text-lg mt-1">إدارة شاملة للتعليم العالي في المملكة العربية السعودية</p>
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

      {/* البرامج والمبادرات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              البرامج والمبادرات الرئيسية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {programs.map((program, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{program.name}</h3>
                  <Badge variant={program.status === 'نشط' ? 'default' : 'secondary'}>
                    {program.status}
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">الميزانية:</span>
                    <span className="font-medium text-gray-900 ml-2">{program.budget}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">المدة:</span>
                    <span className="font-medium text-gray-900 ml-2">{program.timeline}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-green-600" />
              الشراكات الدولية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">156</div>
                <div className="text-sm text-gray-600">شراكة أكاديمية</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">89</div>
                <div className="text-sm text-gray-600">برنامج تبادل</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">234</div>
                <div className="text-sm text-gray-600">بحث مشترك</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">67</div>
                <div className="text-sm text-gray-600">مؤتمر دولي</div>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-gray-600 mb-3">أبرز الشراكات:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>جامعة هارفارد - برنامج التبادل الأكاديمي</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>MIT - التعاون في البحوث التقنية</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>جامعة أكسفورد - برنامج الدراسات العليا المشترك</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* إحصائيات الأداء */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            مؤشرات الأداء الرئيسية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">94.2%</div>
              <div className="text-sm text-gray-600">رضا الطلاب</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">87.5%</div>
              <div className="text-sm text-gray-600">معدل التوظيف</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">156</div>
              <div className="text-sm text-gray-600">برنامج أكاديمي</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">4.2</div>
              <div className="text-sm text-gray-600">متوسط سنوات الدراسة</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
