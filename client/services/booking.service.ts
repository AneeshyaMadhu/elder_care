import api from './api';

export const getMyBookings = async () => {
  const response = await api.get('/bookings');
  return response.data;
};

export const createBooking = async (bookingData: any) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getBookingById = async (id: string) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

export const updateBookingStatus = async (id: string, status: string, careNotes?: string) => {
  const response = await api.put(`/bookings/${id}/status`, { status, careNotes });
  return response.data;
};
