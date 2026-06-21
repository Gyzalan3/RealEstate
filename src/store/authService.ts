import api from './api';

export const loginApi = async (username: string, password: string) => {
  const res = await api.post('/auth/login', { username, password });
  return res.data;
};

export const registerApi = async (data: {
  username: string; email: string; password: string; firstName: string; lastName: string;
}) => {
  const res = await api.post('/auth/register', data);
  return res.data;
};

export const updateProfileApi = async (data: {
  username?: string; firstName?: string; lastName?: string; password?: string;
}) => {
  const res = await api.put('/user/profile', data);
  return res.data;
};
