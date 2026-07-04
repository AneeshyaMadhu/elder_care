import api from './api';

export const getPatients = async () => {
  const response = await api.get('/patients');
  return response.data;
};

export const createPatient = async (patientData: any) => {
  const response = await api.post('/patients', patientData);
  return response.data;
};

export const getPatientById = async (id: string) => {
  const response = await api.get(`/patients/${id}`);
  return response.data;
};

export const updatePatient = async (id: string, patientData: any) => {
  const response = await api.put(`/patients/${id}`, patientData);
  return response.data;
};
