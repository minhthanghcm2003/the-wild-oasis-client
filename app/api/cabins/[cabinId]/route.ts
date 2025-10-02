import { getBookedDatesByCabinId, getCabin } from '@/app/_lib/data-service';
import { NextRequest } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: { cabinId: string } }
) {
  try {
    const cabinId = Number(params.cabinId);

    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);

    return Response.json({ cabin, bookedDates });
  } catch {
    return Response.json({ message: 'Cabin not found!!!' }, { status: 404 });
  }
}
