import { createContext, useContext, useState } from 'react';

const BookingContext = createContext(undefined);

export function BookingProvider({ children }) {
  const [bookingDetails, setBookingDetails] = useState({
    checkIn: null,
    checkOut: null,
    guests: 1,
    rooms: 1,
  });

  const updateBookingDetails = (details) => {
    setBookingDetails((prev) => ({ ...prev, ...details }));
  };

  return (
    <BookingContext.Provider value={{ bookingDetails, updateBookingDetails }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context)
    throw new Error('useBooking must be used within a BookingProvider');
  return context;
};
