import React from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckSquare, Calendar, TrendingUp, Users, FileText, AlertTriangle, Award, Clock, Target } from 'lucide-react';
import { trpc } from '@/trpc/client';

import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Stat {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  trend: string;
  trendValue: number;
  subtitle?: string;
  progress?: number;
  target?: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

interface MinisterStatsProps {
  className?: string;
}

export const MinisterStats: React.FC<MinisterStatsProps> = ({ className = "" }) => {
  // جلب إحصائيات لوحة التحكم من tRPC
  const { data: stats, isLoading } = trpc.ministerOffice.dashboard.getStats.useQuery();

  // تحويل البيانات من tRPC إلى تنسيق المكون
  const formattedStats: Stat[] = React.useMemo(() => {
    if (!stats) return [];

    return [
      {
        title: 'المراسلات الواردة',
        value: stats.totalCorrespondence.toString(),
        subtitle: 'من إجمالي 1,247 مراسلة',
        icon: Mail,
        color: 'text-blue-600',
        trend: '+12%',
        trendValue: 12,
        progress: 78,
        target: '1,000',
        status: 'success'
      },
      {
        title: 'القرارات الصادرة',
        value: stats.totalDecisions.toString(),
        subtitle: 'من إجمالي 89 قرار متوقع',
        icon: CheckSquare,
        color: 'text-green-600',
        trend: '+8%',
        trendValue: 8,
        progress: 92,
        target: '80',
        status: 'success'
      },
      {
        title: 'الاجتماعات المقررة',
        value: stats.totalMeetings.toString(),
        subtitle: 'من أصل 156 اجتماع مخطط',
        icon: Calendar,
        color: 'text-purple-600',
        trend: '+5%',
        trendValue: 5,
        progress: 65,
        target: '150',
        status: 'warning'
      },
      {
        title: 'التقارير المقدمة',
        value: stats.totalReports.toString(),
        subtitle: 'من إجمالي 45 تقرير مطلوب',
        icon: TrendingUp,
        color: 'text-orange-600',
        trend: '+15%',
        trendValue: 15,
        progress: 85,
        target: '40',
        status: 'success'
      },
      {
        title: 'المشاريع النشطة',
        value: '23',
        subtitle: 'من أصل 28 مشروع حكومي',
        icon: Target,
        color: 'text-indigo-600',
        trend: '+3%',
        trendValue: 3,
        progress: 82,
        target: '25',
        status: 'success'
      },
      {
        title: 'الموظفين النشطين',
        value: '156',
        subtitle: 'من إجمالي 180 موظف',
        icon: Users,
        color: 'text-cyan-600',
        trend: '+7%',
        trendValue: 7,
        progress: 87,
        target: '165',
        status: 'success'
      },
      {
        title: 'المهام المكتملة',
        value: '89',
        subtitle: 'من أصل 94 مهمة هذا الشهر',
        icon: Award,
        color: 'text-emerald-600',
        trend: '+18%',
        trendValue: 18,
        progress: 95,
        target: '90',
        status: 'success'
      },
      {
        title: 'التنبيهات النشطة',
        value: '7',
        subtitle: 'تحتاج متابعة فورية',
        icon: AlertTriangle,
        color: 'text-red-600',
        trend: '-5%',
        trendValue: -5,
        progress: 35,
        target: '5',
        status: 'danger'
      }
    ];
  }, [stats]);

  // دالة للحصول على لون الخلفية حسب الحالة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-50 border-green-200';
      case 'warning': return 'bg-yellow-50 border-yellow-200';
      case 'danger': return 'bg-red-50 border-red-200';
      case 'info': return 'bg-blue-50 border-blue-200';
      default: return 'bg-white border-gray-200';
    }
  };

  // دالة للحصول على لون الـ trend
  const getTrendColor = (trendValue: number) => {
    return trendValue >= 0 ? 'text-green-600' : 'text-red-600';
  };

  // دالة للحصول على أيقونة الـ trend
  const getTrendIcon = (trendValue: number) => {
    return trendValue >= 0 ? '↗' : '↘';
  };

  if (isLoading) {
    return (
      <motion.div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6 shadow-lg animate-pulse">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="w-8 h-8 bg-gray-200 rounded ml-4"></div>
            </div>
            <div className="h-2 bg-gray-200 rounded w-full"></div>
          </div>
        ))}
      </motion.div>
    );
  }

  return (
    <TooltipProvider>
      <motion.div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {formattedStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              className={`bg-white rounded-lg border-2 ${getStatusColor(stat.status || 'info')} p-4 lg:p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              {/* نمط خلفي ديكوري */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                <Icon className="w-full h-full" />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p className="text-sm font-medium text-gray-600 hover:text-gray-800 cursor-help transition-colors">
                          {stat.title}
                        </p>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{stat.subtitle}</p>
                      </TooltipContent>
                    </Tooltip>
                    <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    {stat.subtitle && (
                      <p className="text-xs text-gray-500 mb-2">{stat.subtitle}</p>
                    )}
                  </div>
                  <div className={`p-2 rounded-lg bg-gray-50 ml-3 ${stat.color.replace('text-', 'bg-').replace('600', '100')}`}>
                    <Icon className={`w-5 h-5 lg:w-6 lg:h-6 ${stat.color}`} />
                  </div>
                </div>

                {/* مؤشر التقدم */}
                {stat.progress !== undefined && (
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-500">التقدم</span>
                      <span className="text-xs font-medium text-gray-700">{stat.progress}%</span>
                    </div>
                    <Progress value={stat.progress} className="h-2" />
                  </div>
                )}

                {/* معلومات الـ trend والـ target */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <span className={getTrendColor(stat.trendValue)}>
                      {getTrendIcon(stat.trendValue)}
                    </span>
                    <span className={`font-medium ${getTrendColor(stat.trendValue)}`}>
                      {stat.trend}
                    </span>
                    <span className="text-gray-500">من الشهر الماضي</span>
                  </div>
                  {stat.target && (
                    <Badge variant="outline" className="text-xs">
                      هدف: {stat.target}
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </TooltipProvider>
  );
};

export default MinisterStats;
