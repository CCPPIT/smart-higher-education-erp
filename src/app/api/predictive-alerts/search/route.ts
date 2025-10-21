import { NextRequest, NextResponse } from 'next/server';
import { predictiveAlertsService } from '@/lib/predictive-alerts-service';

// GET /api/predictive-alerts/search - Search alerts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query || !query.trim()) {
      return NextResponse.json(
        { error: 'مصطلح البحث مطلوب', success: false },
        { status: 400 }
      );
    }

    const alerts = await predictiveAlertsService.searchAlerts(query.trim());

    return NextResponse.json({
      alerts,
      success: true,
      query: query.trim()
    });
  } catch (error) {
    console.error('Error searching alerts:', error);
    return NextResponse.json(
      { error: 'فشل في البحث في التنبيهات', success: false },
      { status: 500 }
    );
  }
}
