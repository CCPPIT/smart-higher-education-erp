'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

// مكون منفصل للتاريخ لتجنب مشكلة hydration في Next.js
// يضمن عرض التاريخ بشكل صحيح في الخادم والعميل
interface FormattedDateProps {
  dateString: string;
  formatString?: string;
}

const FormattedDate: React.FC<FormattedDateProps> = ({
  dateString,
  formatString = 'dd/MM/yyyy'
}) => {
  const [formattedDate, setFormattedDate] = useState<string>('');

  useEffect(() => {
    // تنسيق التاريخ باللغة العربية
    setFormattedDate(format(new Date(dateString), formatString, { locale: ar }));
  }, [dateString, formatString]);

  return <span suppressHydrationWarning>{formattedDate}</span>;
};

export default FormattedDate;
