import api from './index';

export const registerUser = (data) => api.post('/user/register/', data);

export const loginUser = (data) => api.post('/user/login/', data);

export const deleteUser = () => api.delete('/user/delete/');

export const fetchMyItems = () => api.get('/item/my-items/');

export const fetchProducts = (query) => api.get(`/item/search/?q=${query}`);

export const fetchItem = (itemId) => api.get(`/item/my-items/${itemId}/`);

export const fetchItemById = (itemId) => api.get(`/item/search_by_id/${itemId}/`);


export const createItem = (data) => api.post('/item/my-items/', data, );

export const updateItem = (itemId, data) => api.patch(`/item/my-items/${itemId}/`, data);

export const fetchReviews = (itemId) => api.get(`/review/item/${itemId}/reviews/`);

export const createReview = (itemId, data) => api.post(`/review/item/${itemId}/reviews/`, data);

export const fetchOrders = () => api.get('/order/');

export const createOrder = (data) => api.post('/order/', data);

export const updateOrderStatus = (orderId, data) => api.patch(`/order/${orderId}/`, data);

export const changePassword = async (passwordData) => {
    return await api.post('/user/change-password/', passwordData);
};