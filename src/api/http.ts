import axios from 'axios';

const http = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? 'https://fakestoreapi.com',
    timeout: 10_000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

http.interceptors.response.use(
    (res) => res,
    (error) => {
        const status = error.response?.status ?? 0;
        const message =
            error.response?.data?.message ??
            (status === 0 ? 'Network error — is the server online?' : `Request failed (${status})`);
        return Promise.reject(new Error(message));
    }
);

export default http;