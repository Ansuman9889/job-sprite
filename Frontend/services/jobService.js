import axios from 'axios';
import authService from './authService';

const API_URL = 'https://jobsprite-backend.onrender.com/api';

const getJobs = async (platform) => {
    const token = authService.getToken();
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        },
        withCredentials: true
    };
    const response = await axios.get(`${API_URL}/${platform}`, config);
    return response.data;
};

const searchJobs = async (query) => {
    const token = authService.getToken();
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        },
        withCredentials: true,
        params: { q: query }
    };
    const response = await axios.get(`${API_URL}/search`, config);
    return response.data;
};

const jobService = {
    getJobs,
    searchJobs
};

export default jobService;
