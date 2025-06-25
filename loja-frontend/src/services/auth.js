import api from './api';

export const login = async (email, password) => {
  try {
    const response = await api.post('/users/sign_in', {
      user: { email, password }
    });
    localStorage.setItem('jwt', response.data.jwt);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('jwt');
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('jwt');
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get('/users/current');
    return response.data;
  } catch (error) {
    throw error;
  }
};