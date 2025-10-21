import { Metadata } from 'next';
import { Building2, Users, Award, TrendingUp, DollarSign, Globe, Shield, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'التعليم الأهلي والخاص - وزارة التعليم العالي',
  description: 'إدارة التعليم الأهلي والخاص والمجتمعي في المملكة العربية السعودية',
};

export default function PrivateCommunityEducationPage() {
  const stats = [
    { title: 'المؤسسات الأهلية', value: '245', icon: Building2, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'الكليات المجتمعية', value: '89', icon: Users, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'المراكز التدريبية', value: '156', icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'الطلاب المسجلين', value: '180K', icon: Users, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { title: 'معدل التوظيف', value: '78%', icon: TrendingUp, color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    { title: 'الاستثمارات', value: '12.5B', icon: DollarSign, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
  ];

  const institutions = [
    {
      name: 'جامعة الأمير سلطان الأهلية',
      type: 'جامعة أهلية',
      location: 'الرياض',
      students: '15,000',
      programs: '45',
      accreditation: 'معتمدة',
      ranking: 'المركز 3'
    },
    {
      name: 'كلية المجتمع التقنية',
      type: 'كلية مجتمعية',
      location: 'جدة',
      students: '8,500',
      programs: '28',
      accreditation: 'معتمدة',
      ranking: 'المركز 1'
    },
    {
      name: 'معهد الدراسات الإسلامية',
      type: 'معهد متخصص',
      location: 'المدينة المنورة',
      students: '3,200',
      programs: '12',
      accreditation: 'معتمد',
      ranking: 'المركز 2'
    },
  ];

  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-green-100 rounded-xl">
            <Building2 className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">التعليم الأهلي والخاص</h1>
            <p className="text-gray-600 text-lg mt-1">إدارة التعليم الخاص والمجتمعي والمؤسسات الأهلية</p>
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

      {/* المؤسسات البارزة */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-green-600" />
            أبرز المؤسسات الأهلية والخاصة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {institutions.map((institution, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{institution.name}</h3>
                      <p className="text-sm text-gray-600">{institution.type}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {institution.accreditation}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">الموقع:</span>
                      <span className="font-medium">{institution.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">الطلاب:</span>
                      <span className="font-medium">{institution.students}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">البرامج:</span>
                      <span className="font-medium">{institution.programs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">الترتيب:</span>
                      <span className="font-medium text-green-600">{institution.ranking}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* البرامج والمبادرات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              برامج دعم التعليم الأهلي
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">برنامج التمويل المؤسسي</h4>
                  <p className="text-sm text-gray-600">دعم مالي للمؤسسات الأهلية الجديدة</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">2.1 مليار ريال</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">برنامج تطوير الجودة</h4>
                  <p className="text-sm text-gray-600">تحسين معايير الجودة في التعليم الأهلي</p>
                </div>
                <Badge className="bg-green-100 text-green-800">850 مليون ريال</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">برنامج الابتعاث الخاص</h4>
                  <p className="text-sm text-gray-600">دعم الابتعاث للجامعات الأهلية</p>
                </div>
                <Badge className="bg-purple-100 text-purple-800">650 مليون ريال</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              الشراكات الدولية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">45</div>
                <div className="text-sm text-gray-600">شراكة أكاديمية</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">28</div>
                <div className="text-sm text-gray-600">برنامج تبادل</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">67</div>
                <div className="text-sm text-gray-600">مؤتمر مشترك</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">156</div>
                <div className="text-sm text-gray-600">بحث مشترك</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
