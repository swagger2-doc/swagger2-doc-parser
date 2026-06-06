import axios from 'axios';
const request = axios.create({ baseURL: 'http://localhost:8080', timeout: 15000 });
request.interceptors.response.use(r => r.data, e => Promise.reject(e));
export default request;
