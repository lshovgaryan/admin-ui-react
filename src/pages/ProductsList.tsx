import {useEffect, useState} from 'react'
import {listProducts, deleteProduct} from '../api/products'
import {Button, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography} from '@mui/material'
import {Link, useNavigate} from 'react-router-dom'

export default function ProductsList() {
    const [data, setData] = useState<any>({content: []})
    const nav = useNavigate()
    useEffect(() => {
        listProducts({page: 0, size: 50}).then(setData)
    }, [])
    return (
        <Paper sx={{p: 2}}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Products</Typography>
                <Button variant="contained" onClick={() => nav('/products/new')}>New Product</Button>
            </Stack>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>SKU</TableCell>
                        <TableCell>Active</TableCell>
                        <TableCell/>
                    </TableRow>
                </TableHead>
                <TableBody>
                {data.content?.map((p: any) => (
                    <TableRow key={p.id}>
                        <TableCell>{p.name}</TableCell>
                        <TableCell>${(p.priceCents / 100).toFixed(2)}</TableCell>
                        <TableCell>{p.sku}</TableCell>
                        <TableCell>{String(p.active)}</TableCell>
                        <TableCell>
                            <Button size="small" component={Link} to={`/products/${p.id}`}>Edit</Button>
                            <Button size="small" color="error" onClick={async () => {
                                await deleteProduct(p.id);
                                setData(await listProducts({page: 0, size: 50}))}
                            }>Delete</Button>
                        </TableCell>
                    </TableRow>))}
                </TableBody>
            </Table>
        </Paper>
    )
}
