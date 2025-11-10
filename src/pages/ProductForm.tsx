import {useEffect, useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {getProduct, saveProduct} from '../api/products'
import {Button, Paper, Stack, TextField, Typography, Switch, FormControlLabel} from '@mui/material'

export default function ProductForm() {
    const {id} = useParams();
    const nav = useNavigate()
    const [p, setP] = useState<any>({name: '', priceCents: 0, currency: 'USD', sku: '', inventory: 0, active: true})
    useEffect(() => {
        if (id) getProduct(id).then(setP)
    }, [id])
    return (
        <Paper sx={{p: 2}}>
            <Typography variant="h6" mb={2}>{id ? 'Edit' : 'New'} Product</Typography>
            <Stack gap={2} maxWidth={500}>
                <TextField label="Name" value={p.name} onChange={e => setP({...p, name: e.target.value})}/>
                <TextField label="Description" multiline minRows={3} value={p.description || ''}
                           onChange={e => setP({...p, description: e.target.value})}/>
                <TextField label="Price (cents)" type="number" value={p.priceCents}
                           onChange={e => setP({...p, priceCents: Number(e.target.value)})}/>
                <TextField label="SKU" value={p.sku || ''} onChange={e => setP({...p, sku: e.target.value})}/>
                <TextField label="Inventory" type="number" value={p.inventory}
                           onChange={e => setP({...p, inventory: Number(e.target.value)})}/>
                <FormControlLabel
                    control={<Switch checked={!!p.active} onChange={e => setP({...p, active: e.target.checked})}/>}
                    label="Active"/>
                <Stack direction="row" gap={2}>
                    <Button variant="contained" onClick={async () => {
                        await saveProduct(p);
                        nav('/products')
                    }}>Save</Button>
                    <Button onClick={() => nav(-1)}>Cancel</Button>
                </Stack>
            </Stack>
        </Paper>
    )
}
