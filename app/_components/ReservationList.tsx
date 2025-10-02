'use client';

import ReservationCard from '@/app/_components/ReservationCard';
import { deleteBooking } from '@/app/_lib/actions';
import { Bookings } from '@/interface';
import { useOptimistic } from 'react';

export default function ReservationList({ bookings }: { bookings: Bookings }) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (curBookings: Bookings, bookingId: number) => {
      return curBookings.filter((booking) => booking.id !== bookingId);
    }
  );

  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteBooking(bookingId);
  }

  return (
    <ul className='space-y-6'>
      {optimisticBookings.map((booking) => (
        <ReservationCard
          onDelete={handleDelete}
          booking={booking}
          key={booking.id}
        />
      ))}
    </ul>
  );
}
