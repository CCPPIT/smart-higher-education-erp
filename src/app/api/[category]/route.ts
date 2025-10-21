import { NextRequest, NextResponse } from 'next/server';

// مثال على مسار API عام للفئات
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  // هنا يمكنك إضافة منطق لجلب البيانات من قاعدة البيانات
  return NextResponse.json({
    message: `بيانات للفئة: ${category}`,
    data: [], // أضف البيانات الحقيقية هنا
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  // هنا يمكنك إضافة منطق لحفظ البيانات
  return NextResponse.json({
    message: 'تم حفظ البيانات بنجاح',
    data: body,
  });
}
