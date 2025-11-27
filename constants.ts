
import { User } from './types';

// Only keeping the User constant as we don't have Auth implemented in this step yet
export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Ahmet Yılmaz',
  role: 'Yönetici',
  avatarUrl: 'https://ui-avatars.com/api/?name=Ahmet+Yilmaz&background=000000&color=fff'
};

export const MOCK_SETTINGS = [];
export const MOCK_PRODUCTS = [];
export const MOCK_ORDERS = [];
export const MOCK_TRANSFERS = [];
