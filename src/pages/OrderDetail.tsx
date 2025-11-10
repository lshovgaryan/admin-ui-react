import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {getOrder, updateOrderStatus} from '../api/orders'
import {
    Button,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
    Select,
    MenuItem
} from '@mui/material'

export default function OrderDetail() {
    const {id} = useParams();
    const [o, setO] = useState<any>(null);
    const [status, setStatus] = useState('NEW')
    useEffect(() => {
        if (id) getOrder(id).then(d => {
            setO(d);
            setStatus(d.status)
        })
    }, [id])
    if (!o) return null
    return (
        <Paper sx={{p: 2}}>
            <Typography variant="h6" mb={2}>Order #{o.id}</Typography>
            <Stack direction="row" gap={2} alignItems="center" mb={2}>
                <Select size="small" value={status} onChange={e => setStatus(String(e.target.value))}>
                    {['NEW', 'PAID', 'FULFILLED', 'CANCELED'].map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </Select>
                <Button variant="contained" onClick={async () => {
                    const x = await updateOrderStatus(o.id, status);
                    setO(x)
                }}>Update</Button>
            </Stack>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Qty</TableCell>
                        <TableCell>Unit</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>{(o.items || []).map((it: any) => (
                    <TableRow
                    key={it.id}>
                        <TableCell>{it.productId}</TableCell>
                        <TableCell>{it.quantity}</TableCell>
                        <TableCell>${(it.unitPriceCents / 100).toFixed(2)}</TableCell>
                    </TableRow>))}
                </TableBody>
            </Table>
        </Paper>
    )
}
