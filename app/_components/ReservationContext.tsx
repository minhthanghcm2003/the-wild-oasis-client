'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import type { DateRange } from 'react-day-picker'; // <-- chú ý tên type

export interface ReservationContextType {
  range: DateRange | undefined;
  setRange: React.Dispatch<React.SetStateAction<DateRange | undefined>>;
  resetRange: () => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(
  undefined
);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [range, setRange] = useState<DateRange | undefined>(undefined);

  const resetRange = () => setRange(undefined);

  return (
    <ReservationContext.Provider value={{ range, setRange, resetRange }}>
      {children}
    </ReservationContext.Provider>
  );
}

export default function useReservation(): ReservationContextType {
  const ctx = useContext(ReservationContext);
  if (!ctx)
    throw new Error('useReservation must be used inside ReservationProvider');
  return ctx;
}
