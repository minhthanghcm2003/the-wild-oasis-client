import { auth } from '@/app/_lib/auth';
import { Suspense } from 'react';
import Spinner from '@/app/_components/Spinner';

export const metadata = {
  title: 'Guest Area',
};
export default async function Page() {
  const session = await auth();
  const firstname = session!.user!.name!.split(' ')[0];
  return (
    <Suspense fallback={<Spinner />}>
      <h2 className='font-semibold text-2xl text-accent-400 mb-4'>
        Welcome, {firstname}
      </h2>
    </Suspense>
  );
}
