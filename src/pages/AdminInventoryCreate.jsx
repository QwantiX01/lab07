import { useNavigate } from 'react-router-dom'
import InventoryForm from '../components/inventory/InventoryForm'
import * as api from '../services/inventoryApi'

export default function AdminInventoryCreate() {
    const nav = useNavigate()
    async function handleSubmit(payload) {
        try { const it = await api.createItem(payload); nav('/admin') } catch (e) { alert('Create failed') }
    }
    return (
        <div>
            <h2>Додати інвентар</h2>
            <InventoryForm onSubmit={handleSubmit} />
        </div>
    )
}
