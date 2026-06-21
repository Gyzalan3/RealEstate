import api from './api';

export const getHousesApi = async (params?: {
  type?: string; minRooms?: number; minPrice?: number; maxPrice?: number; search?: string;
}) => {
  const res = await api.get('/houses', { params });
  return res.data;
};

export const getHouseByIdApi = async (id: string) => {
  const res = await api.get(`/houses/${id}`);
  return res.data;
};

export const getFavoritesApi = async () => {
  const res = await api.get('/houses/favorites');
  return res.data;
};

export const toggleFavoriteApi = async (id: string) => {
  const res = await api.post(`/houses/${id}/favorite`);
  return res.data;
};
