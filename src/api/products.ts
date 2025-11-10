import api from './axios'

export async function listProducts(params: any = {}) {
    const {data} = await api.get('/api/products', {params});
    return data
}

export async function getProduct(id: any) {
    const {data} = await api.get(`/api/products/${id}`);
    return data
}

export async function saveProduct(p: any) {
    if (p.id) {
        const {data} = await api.put(`/api/products/${p.id}`, p);
        return data
    }
    const {data} = await api.post('/api/products', p);
    return data
}

export async function deleteProduct(id: number) {
    await api.delete(`/api/products/${id}`)
}
