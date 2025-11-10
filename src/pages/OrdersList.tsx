import {useEffect, useState} from 'react'
import {listOrders} from '../api/orders'
import {Button, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography} from '@mui/material'
import {useNavigate} from 'react-router-dom'

export default function OrdersList() {
    const [data, setData] = useState<any>({content: []});
    const nav = useNavigate()
    useEffect(() => {
        listOrders({page: 0, size: 50}).then(setData)
    }, [])
    return (
        <Paper sx={{p: 2}}>
            <Typography variant="h6" mb={2}>Orders</Typography>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Total</TableCell>
                        <TableCell/>
                    </TableRow>
                </TableHead>
                <TableBody>
                {data.content?.map((o: any) => (
                    <TableRow key={o.id}>
                        <TableCell>{o.id}</TableCell>
                        <TableCell>{o.email}</TableCell>
                        <TableCell>{o.status}</TableCell>
                        <TableCell>${(o.totalCents / 100).toFixed(2)}</TableCell>
                        <TableCell>
                            <Button onClick={() => nav(`/orders/${o.id}`)}>Open</Button>
                        </TableCell>
                    </TableRow>))}
                </TableBody>
            </Table>
        </Paper>
    )
}
