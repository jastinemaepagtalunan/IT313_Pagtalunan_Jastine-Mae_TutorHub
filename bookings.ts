
export type Booking = {
  id: number;
  user_id: string;
  session_id: number;
  student_id: string;
  topic: string;
  checked_in: boolean;
  created_at: string;
};

export const bookings: Booking[] = [];

export function isSessionBooked(sessionId: number): boolean {
  return bookings.some(
    (booking) => booking.session_id === sessionId
  );
}

export function addBooking(booking: Booking): boolean {
  if (isSessionBooked(booking.session_id)) {
    return false;
  }

  bookings.push(booking);
  return true;
}

export function cancelBooking(bookingId: number): void {
  const index = bookings.findIndex(
    (booking) => booking.id === bookingId
  );

  if (index !== -1) {
    bookings.splice(index, 1);
  }
}

export function checkInBooking(bookingId: number): void {
  const booking = bookings.find(
    (item) => item.id === bookingId
  );

  if (booking) {
    booking.checked_in = true;
  }
}
