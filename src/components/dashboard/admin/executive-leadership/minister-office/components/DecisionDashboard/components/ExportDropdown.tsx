/**
 * مكون قائمة التصدير
 * يوفر واجهة لتصدير البيانات بتنسيقات مختلفة
 * يدعم CSV وExcel وPDF مع تحسينات التفاعل
 */

import React from 'react';
import { Download, FileText, FileSpreadsheet, File } from 'lucide-react';

// استيراد مكونات واجهة المستخدم
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// استيراد الأنواع
import { ExportDropdownProps, ExportFormat } from '../types';

/**
 * مكون قائمة التصدير - التنسيقات المتعددة
 * @param props - خاصية المكون
 * @returns عنصر JSX للقائمة
 */
const ExportDropdown: React.FC<ExportDropdownProps> = ({
  onExport,
  isLoading = false,
  supportedFormats = ['csv', 'excel', 'pdf']
}) => {
  // تنسيقات التصدير المدعومة
  const exportFormats = [
    {
      format: 'csv' as ExportFormat,
      label: 'تصدير CSV',
      description: 'ملف نصي مفصول بفواصل',
      icon: FileText,
      color: 'hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700'
    },
    {
      format: 'excel' as ExportFormat,
      label: 'تصدير Excel',
      description: 'جداول بيانات Excel',
      icon: FileSpreadsheet,
      color: 'hover:bg-green-50 hover:border-green-300 hover:text-green-700'
    },
    {
      format: 'pdf' as ExportFormat,
      label: 'تصدير PDF',
      description: 'تقرير PDF منسق',
      icon: File,
      color: 'hover:bg-red-50 hover:border-red-300 hover:text-red-700'
    }
  ];

  // فلترة التنسيقات المدعومة
  const availableFormats = exportFormats.filter(format =>
    supportedFormats.includes(format.format)
  );

  return (
    // القائمة المنسدلة
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          disabled={isLoading}
          className="hover:bg-blue-50 hover:border-blue-300 transition-all"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin" />
              <span>جاري التصدير...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span>تصدير</span>
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        {availableFormats.map((format) => {
          const IconComponent = format.icon;
          return (
            <DropdownMenuItem
              key={format.format}
              onClick={() => onExport(format.format)}
              className={`cursor-pointer p-3 transition-all ${format.color}`}
            >
              <div className="flex items-center gap-3 w-full">
                {/* الأيقونة */}
                <div className="flex-shrink-0">
                  <IconComponent className="w-4 h-4" />
                </div>

                {/* النص والوصف */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">
                    {format.label}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {format.description}
                  </div>
                </div>
              </div>
            </DropdownMenuItem>
          );
        })}

        {/* فاصل */}
        {availableFormats.length > 0 && (
          <div className="border-t my-1" />
        )}

        {/* رسالة إذا لم تكن هناك تنسيقات مدعومة */}
        {availableFormats.length === 0 && (
          <DropdownMenuItem disabled className="text-center text-gray-500">
            لا توجد تنسيقات تصدير متاحة
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ExportDropdown;
