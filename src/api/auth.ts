import api, {setAccessToken} from './axios'

export async function login(email: string, password: string) {
    const {data} = await api.post('/auth/login', {email, password})
    setAccessToken(data.accessToken);
    return data
}
