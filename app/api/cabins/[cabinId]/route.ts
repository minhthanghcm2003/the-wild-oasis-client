import { getBookedDatesByCabinId, getCabin } from '@/app/_lib/data-service';
import { NextRequest } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: { cabinId: string } }
) {
  try {
    const cabinId = Number(params.cabinId);
    if (isNaN(cabinId)) {
      return Response.json({ message: 'Invalid cabinId' }, { status: 400 });
    }

    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);

    if (!cabin) {
      return Response.json({ message: 'Cabin not found' }, { status: 404 });
    }

    return Response.json({ cabin, bookedDates });
  } catch (err) {
    console.error('API /cabin error:', err);
    return Response.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
