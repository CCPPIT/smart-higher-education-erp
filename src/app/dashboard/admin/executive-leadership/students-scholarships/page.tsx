import { Metadata } from 'next';
import { Users, GraduationCap, Plane, Award, DollarSign, Globe, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'شؤون الطلاب والابتعاث - وزارة التعليم العالي',
  description: 'إدارة شؤون الطلاب والمنح الدراسية والبرامج الابتعاثية',
};

export default function StudentsScholarshipsPage() {
  const stats = [
    { title: 'إجمالي الطلاب', value: '1.8M', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'الطلاب المبتعثين', value: '45K', icon: Plane, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'المنح الدراسية', value: '280K', icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'الميزانية المخصصة', value: '12.5B', icon: DollarSign, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { title: 'معدل العائد', value: '94%', icon: TrendingUp, color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    { title: 'الدول المشمولة', value: '85', icon: Globe, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
  ];

  const programs = [
    {
      name: 'برنامج خادم الحرمين الشريفين للابتعاث الخارجي',
      description: 'أكبر برنامج ابتعاث في العالم يغطي جميع التخصصات والمستويات',
      students: '35,000',
      budget: '8.5 مليار ريال',
      countries: '85 دولة',
      duration: '2020-2025'
    },
    {
      name: 'برنامج المنح الدراسية الداخلية',
      description: 'دعم الطلاب المتميزين في الجامعات السعودية',
      students: '180,000',
      budget: '3.2 مليار ريال',
      coverage: 'تغطية شاملة',
      duration: 'مستمر'
    },
    {
      name: 'برنامج تطوير الكوادر الوطنية',
      description: 'تأهيل الخريجين لسوق العمل السعودي',
      students: '65,000',
      budget: '1.8 مليار ريال',
      focus: 'التخصصات الحرجة',
      duration: '2021-2026'
    },
  ];

  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-green-100 rounded-xl">
            <Users className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">شؤون الطلاب والابتعاث</h1>
            <p className="text-gray-600 text-lg mt-1">إدارة شاملة لشؤون الطلاب والمنح والبرامج الابتعاثية</p>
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

      {/* البرامج الرئيسية */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-green-600" />
            برامج الابتعاث والمنح الرئيسية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{program.name}</h3>
                      <p className="text-sm text-gray-600">{program.description}</p>
                    </div>
                    <Badge variant="outline">{program.duration}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">الطلاب:</span>
                      <span className="font-medium text-gray-900 ml-2">{program.students}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">الميزانية:</span>
                      <span className="font-medium text-gray-900 ml-2">{program.budget}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">الدول:</span>
                      <span className="font-medium text-gray-900 ml-2">{program.countries || program.coverage}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">التركيز:</span>
                      <span className="font-medium text-gray-900 ml-2">{program.focus || 'شامل'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* إحصائيات التوزيع */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              توزيع الطلاب المبتعثين حسب القارة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">أوروبا</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <span className="text-sm font-medium">45%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">أمريكا الشمالية</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                  <span className="text-sm font-medium">35%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">آسيا</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                  <span className="text-sm font-medium">15%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">أخرى</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                  </div>
                  <span className="text-sm font-medium">5%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              مؤشرات الأداء
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">94.2%</div>
                <div className="text-sm text-gray-600">معدل العائد من الابتعاث</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-600">87%</div>
                  <div className="text-xs text-gray-600">رضا الطلاب</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">92%</div>
                  <div className="text-xs text-gray-600">معدل التوظيف</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-xl font-bold text-purple-600">156</div>
                  <div className="text-xs text-gray-600">تخصص مدعوم</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-xl font-bold text-orange-600">85</div>
                  <div className="text-xs text-gray-600">دولة مشمولة</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
