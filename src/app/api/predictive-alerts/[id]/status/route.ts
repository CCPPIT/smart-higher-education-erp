import { NextRequest, NextResponse } from 'next/server';
import { predictiveAlertsService } from '@/lib/predictive-alerts-service';

// PUT /api/predictive-alerts/[id]/status - Update alert status
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status } = body;

    if (!status || !['active', 'acknowledged', 'resolved', 'dismissed'].includes(status)) {
      return NextResponse.json(
        { error: 'حالة غير صالحة', success: false },
        { status: 400 }
      );
    }

    const alert = await predictiveAlertsService.updateAlertStatus(params.id, status);

    return NextResponse.json({
      alert,
      success: true,
      message: 'تم تحديث حالة التنبيه بنجاح'
    });
  } catch (error) {
    console.error('Error updating alert status:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث حالة التنبيه', success: false },
      { status: 500 }
    );
  }
}
