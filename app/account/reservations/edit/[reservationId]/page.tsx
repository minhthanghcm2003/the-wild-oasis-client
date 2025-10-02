import SubmitButton from '@/app/_components/SubmitButton';
import { updateReservation } from '@/app/_lib/actions';
import { getBooking, getCabin } from '@/app/_lib/data-service';
import { ParamsProps } from '@/interface';
import Link from 'next/link';

export default async function Page({ params }: ParamsProps) {
  // CHANGE
  const { reservationId } = params;
  const { id, numGuests, observations, cabinId } = await getBooking(
    reservationId
  );
  const { maxCapacity } = await getCabin(cabinId);
  return (
    <div>
      <h2 className='font-semibold text-2xl text-accent-400 mb-7'>
        Edit Reservation #{reservationId}
      </h2>

      <form
        action={updateReservation}
        className='bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col'
      >
        <input type='hidden' name='id' value={id} />

        <div className='space-y-2'>
          <label htmlFor='numGuests'>How many guests?</label>
          <select
            name='numGuests'
            id='numGuests'
            className='px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm'
            defaultValue={numGuests}
            required
          >
            <option value='' key=''>
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </div>

        <div className='space-y-2'>
          <label htmlFor='observations'>
            Anything we should know about your stay?
          </label>
          <textarea
            name='observations'
            defaultValue={observations}
            className='px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm'
          />
        </div>

        <div className='flex justify-end items-center gap-6'>
          <Link
            href='/account/reservations'
            className='bg-primary-800 px-8 py-4 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300'
          >
            Back
          </Link>

          <SubmitButton>Update reservation</SubmitButton>
        </div>
      </form>
    </div>
  );
}
