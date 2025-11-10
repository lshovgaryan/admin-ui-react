import {Routes as R, Route, Navigate} from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProductsList from './pages/ProductsList'
import ProductForm from './pages/ProductForm'
import OrdersList from './pages/OrdersList'
import OrderDetail from './pages/OrderDetail'
import {RequireAuth} from './auth/RequireAuth'

export default function Routes() {
    return (
        <R>
            <Route path="/login" element={<Login/>}/>
            <Route element={<RequireAuth/>}>
                <Route element={<Layout/>}>
                    <Route path="/" element={<Navigate to="/dashboard"/>}/>
                    <Route path="/dashboard" element={<Dashboard/>}/>
                    <Route path="/products" element={<ProductsList/>}/>
                    <Route path="/products/new" element={<ProductForm/>}/>
                    <Route path="/products/:id" element={<ProductForm/>}/>
                    <Route path="/orders" element={<OrdersList/>}/>
                    <Route path="/orders/:id" element={<OrderDetail/>}/>
                </Route>
            </Route>
        </R>
    )
}
