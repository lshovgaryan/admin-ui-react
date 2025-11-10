import api from './axios'

export async function listOrders(params: any = {}) {
    const {data} = await api.get('/api/orders', {params});
    return data
}

export async function getOrder(id: any) {
    const {data} = await api.get(`/api/orders/${id}`);
    return data
}

export async function updateOrderStatus(id: number, status: string) {
    const {data} = await api.put(`/api/orders/${id}/status`, {status});
    return data
}
