import axios from 'axios'

let accessToken: string | null = null
export const setAccessToken = (t: string | null) => {
    accessToken = t
}
const api = axios.create({baseURL: 'http://localhost:8080', withCredentials: true})
api.interceptors.request.use(cfg => {
    if (accessToken) (cfg.headers).Authorization = `Bearer ${accessToken}`;
    return cfg
})
export default api