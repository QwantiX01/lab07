import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import InventoryForm from '../components/inventory/InventoryForm';
import * as api from '../services/inventoryApi';

export default function AdminInventoryEdit() {
    const { id } = useParams(); const nav = useNavigate()
    const [item, setItem] = useState(null)

    useEffect(() => { api.fetchById(id).then(setItem).catch(() => setItem(null)) }, [id])

    async function handleSubmit(payload) {
        try {
            await api.updateText(id, { inventory_name: payload.inventory_name, description: payload.description });
            if (payload.photoFile) await api.updatePhoto(id, payload.photoFile)
            nav('/admin')
        } catch (e) { alert('Update failed') }
    }

    if (!item) return <div className="card">Loading...</div>
    return (
        <div>
            <h2>Редагувати інвентар</h2>
            <InventoryForm initial={item} onSubmit={handleSubmit} />
        </div>
    )
}
