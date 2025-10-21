import React from 'react';

// دالة للحصول على مؤشر التقدم البصري
export const getProgressIndicator = (progress?: number) => {
  if (!progress || progress === 0) return null;

  const color = progress >= 100 ? 'green' : progress >= 75 ? 'blue' : progress >= 50 ? 'yellow' : 'red';

  return (
    <div className="flex items-center gap-2 text-xs">
      <div className={`w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden`}>
        <div
          className={`h-full transition-all duration-300 ${
            color === 'green' ? 'bg-green-500' :
            color === 'blue' ? 'bg-blue-500' :
            color === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <span className={`font-medium ${
        color === 'green' ? 'text-green-600' :
        color === 'blue' ? 'text-blue-600' :
        color === 'yellow' ? 'text-yellow-600' : 'text-red-600'
      }`}>
        {progress}%
      </span>
    </div>
  );
};
