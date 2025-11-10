import {Button, Card, CardContent, Stack, TextField, Typography} from '@mui/material'
import {useForm} from 'react-hook-form'
import {login} from '../api/auth'
import {useAuth} from '../auth/AuthProvider'
import {useNavigate} from 'react-router-dom'

export default function Login() {
    const {register, handleSubmit} = useForm()
    const {setAuth} = useAuth()
    const nav = useNavigate()
    const onSubmit = async (v: any) => {
        try {
            const res = await login(v.email, v.password);
            setAuth(res.accessToken, res.user);
            nav('/dashboard')
        } catch (e) {
            alert('Invalid credentials')
        }
    }
    return (
        <Stack alignItems="center" mt={10}>
            <Card sx={{maxWidth: 400, width: '100%'}}>
                <CardContent>
                    <Typography variant="h6" mb={2}>Admin Login</Typography>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack gap={2}>
                            <TextField label="Email" {...register('email')} />
                            <TextField label="Password" type="password" {...register('password')} />
                            <Button type="submit" variant="contained">Login</Button>
                        </Stack>
                    </form>
                </CardContent>
            </Card>
        </Stack>
    )
}
