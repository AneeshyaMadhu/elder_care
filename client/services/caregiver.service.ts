import api from './api';

export const getAllCaregivers = async (params = {}) => {
  const response = await api.get('/caregivers', { params });
  return response.data;
};

export const getCaregiverById = async (id: string) => {
  const response = await api.get(`/caregivers/${id}`);
  return response.data;
};

export const getCaregiverProfile = async () => {
  const response = await api.get('/caregivers/profile');
  return response.data;
};

export const updateCaregiverProfile = async (data: any) => {
  const response = await api.put('/caregivers/profile', data);
  return response.data;
};
