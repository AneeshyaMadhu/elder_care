import api from './api';

export const getPatientCareLogs = async (patientId: string) => {
  const response = await api.get(`/care-logs/patient/${patientId}`);
  return response.data;
};

export const createCareLog = async (logData: any) => {
  const response = await api.post('/care-logs', logData);
  return response.data;
};
