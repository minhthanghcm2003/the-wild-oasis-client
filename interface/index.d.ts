import { ReactNode } from 'react';
import type { User } from '@auth/core/types';
export interface CabinProps {
  id: number;
  created_at: string;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: string;
}
interface SearchParams {
  searchParams?: {
    capacity?: string;
  };
}
export interface ButtonProps {
  filter: string;
  handleFilter: (filter: string) => void;
  activeFilter: string;
  children: string;
}
export type CabinCardProps = {
  cabin: {
    id: number;
    name: string;
    maxCapacity: number;
    regularPrice: number;
    discount: number;
    image: string;
  };
};
export interface ParamsProps {
  params: {
    cabinId?: number;
    reservationId?: number;
  };
}
type Guest = {
  fullName: string;
  email: string;
  nationalID: number;
  countryFlag: string;
};
export type Props = {
  children: ReactNode;
  guest: Guest;
};
export interface SelectCountryProps {
  defaultCountry: string;
  name: string;
  id: string;
  className: string;
}

// export interface User {
//   id: number;
//   name: string;
//   email: string;
//   image: string;
// }

export interface Country {
  name: string;
  flag: string;
}
export interface Cabins {
  name: string;
  image: string;
}

export interface Booking {
  id: number;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  totalPrice: number;
  guestId: number;
  cabinId: number;
  cabins: Cabin;
}
export type Bookings = Booking[];

export interface ReservationCardProps {
  booking: Booking;
  onDelete: (bookingId: number) => void;
}
export interface ReservationFormProps {
  cabin: CabinCardProps['cabin'];
  user: User;
}
export interface BookingData {
  startDate: string;
  endDate: string;
  numNights: number;
  cabinPrice: number;
  cabinId: number;
}
