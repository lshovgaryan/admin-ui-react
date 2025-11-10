import {AppBar, Toolbar, Button, Container} from '@mui/material'
import {Link, Outlet, useNavigate} from 'react-router-dom'
import {useAuth} from '../auth/AuthProvider'

export default function Layout() {
    const nav = useNavigate();
    const {setAuth} = useAuth()
    return (<>
        <AppBar position="static"><Toolbar sx={{display: 'flex', gap: 2}}>
            <Button color="inherit" component={Link} to="/dashboard">Dashboard</Button>
            <Button color="inherit" component={Link} to="/products">Products</Button>
            <Button color="inherit" component={Link} to="/orders">Orders</Button>
            <span style={{flex: 1}}/>
            <Button color="inherit" onClick={() => {
                setAuth(null, null);
                nav('/login')
            }}>Logout</Button>
        </Toolbar></AppBar>
        <Container sx={{py: 3}}><Outlet/></Container>
    </>)
}
