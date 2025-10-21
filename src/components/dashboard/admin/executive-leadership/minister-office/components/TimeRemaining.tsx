'use client';

import React, { useState, useEffect } from 'react';
import { differenceInDays } from 'date-fns';

// مكون لعرض الوقت المتبقي للتنبيه
// يحسب الوقت المتبقي ويعرضه بتنسيق مناسب
interface TimeRemainingProps {
  targetDate: string;
}

const TimeRemaining: React.FC<TimeRemainingProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date(targetDate);
      const diffInDays = differenceInDays(target, now);

      if (diffInDays < 0) {
        setTimeLeft('انتهت المهلة');
      } else if (diffInDays === 0) {
        setTimeLeft('اليوم');
      } else if (diffInDays === 1) {
        setTimeLeft('غداً');
      } else if (diffInDays < 7) {
        setTimeLeft(`بعد ${diffInDays} أيام`);
      } else {
        setTimeLeft(`بعد ${Math.ceil(diffInDays / 7)} أسابيع`);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // تحديث كل دقيقة

    return () => clearInterval(timer);
  }, [targetDate]);

  return <span className={`font-medium ${timeLeft.includes('انتهت') ? 'text-red-600' : 'text-gray-600'}`}>{timeLeft}</span>;
};

export default TimeRemaining;
