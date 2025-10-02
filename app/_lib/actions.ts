'use server';

import { auth, signIn, signOut } from '@/app/_lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getBookings } from './data-service';
import { supabase } from './supabase';
import { BookingData } from '@/interface';

export async function updateGuest(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session) throw new Error('You must be logged in');

  const nationalID = formData.get('nationalID') as string;
  const [nationality, countryFlag] = (
    formData.get('nationality') as string
  ).split('%');

  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalID))
    throw new Error('Please provide a valid national ID');

  const updateData = { nationalID, nationality, countryFlag };

  const { error } = await supabase
    .from('guests')
    .update(updateData)
    .eq('id', session.user?.id);

  if (error) throw new Error('Guest could not be updated');

  revalidatePath('/account/profile');
}

export async function createBooking(
  bookingData: BookingData,
  formData: FormData
) {
  const session = await auth();
  if (!session) throw new Error('You must be logged in');

  const newBooking = {
    ...bookingData,
    guestId: session.user?.id,
    numGuests: Number(formData.get('numGuests')),
    observations: formData.get('observations')?.slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: 'unconfirmed',
  };

  const { error } = await supabase.from('bookings').insert([newBooking]);

  if (error) {
    throw new Error('Booking could not be created');
  }
  revalidatePath(`/cabin/${bookingData.cabinId}`);
  redirect('/cabins/thankyou');
}

export async function deleteBooking(bookingId: number) {
  const session = await auth();
  if (!session) throw new Error('You must be logged in');

  const guestBookings = await getBookings(session?.user?.id);
  const guestBookingIds = guestBookings.map((booking) => booking.id);
  if (!guestBookingIds.includes(bookingId)) {
    throw new Error('You are not allowed to delete this booking');
  }

  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) {
    console.error(error);
    throw new Error('Booking could not be deleted');
  }
  revalidatePath('/account/reservations');
}

export async function updateReservation(formData: FormData) {
  const reservationId = Number(formData.get('id'));
  // 1) Authentication
  const session = await auth();
  if (!session) throw new Error('You must be logged in');

  //2) Authorization
  const guestBookings = await getBookings(session?.user?.id);
  const guestBookingIds = guestBookings.map((booking) => booking.id);
  if (!guestBookingIds.includes(reservationId)) {
    throw new Error('You are not allowed to update this booking');
  }

  // 3) Building update data
  const updateData = {
    numGuests: Number(formData.get('numGuests')),
    observations: formData.get('observations')?.slice(0, 1000),
  };

  // 4) Mutation
  const { error } = await supabase
    .from('bookings')
    .update(updateData)
    .eq('id', reservationId)
    .select()
    .single();

  // 5) Error handling
  if (error) {
    console.error(error);
    throw new Error('Booking could not be updated');
  } else {
    // 6) Revalidate and Redirect
    revalidatePath(`/account/reservations/edit/${reservationId}`);
    revalidatePath(`/account/reservations`);

    redirect('/account/reservations');
  }
}

export async function signInAction() {
  await signIn('google', { redirectTo: '/account' });
}

export async function signOutAction() {
  await signOut({ redirectTo: '/' });
}
