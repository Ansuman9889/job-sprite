import axios from 'axios';

const API_URL = 'https://jobsprite-backend.onrender.com/auth';

const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password }, { withCredentials: true });
    if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

const signup = async (fullName, email, password) => {
    try {
        console.log('Attempting signup at:', `${API_URL}/signup`);
        const response = await axios.post(`${API_URL}/signup`, { fullName, email, password }, { withCredentials: true });
        if (response.data.token) {
            localStorage.setItem('user', JSON.stringify(response.data.user));
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    } catch (error) {
        console.error('Signup error details:', {
            message: error.message,
            code: error.code,
            response: error.response?.data,
            status: error.response?.status,
            headers: error.response?.headers
        });
        throw error;
    }
};

const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};

const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

const getToken = () => {
    return localStorage.getItem('token');
};

const verifyToken = async () => {
    const token = getToken();
    if (!token) return null;

    try {
        const response = await axios.get(`${API_URL}/verify`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Token verification failed:', error.response?.data || error.message);
        logout();
        return null;
    }
};

const authService = {
    login,
    signup,
    logout,
    getCurrentUser,
    getToken,
    verifyToken
};

export default authService;
