import React from 'react';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

const CategoryPage = ({ params }: CategoryPageProps) => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">إدارة {params.category}</h1>
      <p className="text-gray-600">محتوى خاص بفئة {params.category} قيد التطوير.</p>
      {/* أضف مكوناتك هنا لاحقًا */}
    </div>
  );
};

export default CategoryPage;
