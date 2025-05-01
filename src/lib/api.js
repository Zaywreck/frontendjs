import axios from "axios";
import { baseUrl, baseUrlAdmin, baseUrlAuth } from "./constants";

const API_URL = baseUrlAdmin;
const AUTH_URL = baseUrlAuth;

// Create API instances
const api = axios.create({
  baseURL: API_URL,
});

const authApi = axios.create({
  baseURL: AUTH_URL,
});

const userApi = axios.create({
  baseURL: baseUrl,
});

// Add auth token to requests
const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    authApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    userApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
    delete authApi.defaults.headers.common['Authorization'];
    delete userApi.defaults.headers.common['Authorization'];
  }
};

// Authentication endpoints
export const userLogin = (credentials) => authApi.post("/login", credentials);
export const adminLogin = (credentials) => authApi.post("/admin/login", credentials);
export const register = (userData) => authApi.post("/register", userData);

// User profile endpoints
export const getUserProfile = () => userApi.get("/auth/me");
export const updateUserProfile = (data) => userApi.put("/auth/me", data);

// Admin endpoints
export const getExperiences = () => api.get("/experience");
export const createExperience = (data) => api.post("/experience", data);
export const updateExperience = (id, data) => api.put(`/experience/${id}`, data);
export const deleteExperience = (id) => api.delete(`/experience/${id}`);

export const getEducation = () => api.get("/education");
export const createEducation = (data) => api.post("/education", data);
export const updateEducation = (id, data) => api.put(`/education/${id}`, data);
export const deleteEducation = (id) => api.delete(`/education/${id}`);

export const getProjects = () => api.get("/projects");
export const createProject = (data) => api.post("/projects", data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// Blog endpoints
export const getBlogs = () => userApi.get("/blogs");
export const getBlog = (id) => userApi.get(`/blogs/${id}`);
export const addComment = (blogId, commentData) => userApi.post(`/blogs/${blogId}/comments`, commentData);

// Visitor/Online/Gallery/CSRF endpoints
export const getVisitorCount = () => userApi.get('/visitors');
export const incrementVisitorCount = () => userApi.post('/visitors/increment');
export const getOnlineCount = () => userApi.get('/online');
export const pingOnlineUser = () => userApi.post('/online/ping');

export const getCsrfToken = () => userApi.get('/csrf-token', { withCredentials: true });
export const postDemoForm = (data, csrfToken) => userApi.post('/demo-form', data, {
  headers: { 'CSRF-Token': csrfToken },
  withCredentials: true
});
export const updateComment = (blogId, commentId, data) => userApi.put(`/blogs/${blogId}/comments/${commentId}`, data);
export const deleteComment = (blogId, commentId, userId) => userApi.delete(`/blogs/${blogId}/comments/${commentId}`, { data: { userId } });
export const toggleLike = (blogId, userId) => userApi.post(`/blogs/${blogId}/like`, { userId });

// Admin blog endpoints
export const createBlog = (data) => api.post("/blogs", data);
export const updateBlog = (id, data) => api.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);

export { setAuthToken };
