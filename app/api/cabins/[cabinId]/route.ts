import { getBookedDatesByCabinId, getCabin } from '@/app/_lib/data-service';
import { ParamsProps } from '@/interface';

export async function GET({ params }: ParamsProps) {
  const { cabinId } = params;
  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);
    return Response.json({ cabin, bookedDates });
  } catch {
    return Response.json({ message: 'Cabin not found!!!' });
  }
}
