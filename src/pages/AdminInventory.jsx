import InventoryTable from '../components/inventory/InventoryTable'
import * as api from '../services/inventoryApi'
import { useInventory } from '../store/InventoryContext'

export default function AdminInventory() {
    const { items, reload, loading, error, setItems } = useInventory()

    async function handleDelete(id) {
        if (!window.confirm('Ви справді хочете видалити?')) return
        try { await api.deleteItem(id); setItems(prev => prev.filter(i => i.id !== id)) } catch (e) { alert('Delete failed') }
    }

    return (
        <div>
            <h2>Список інвентарю</h2>
            {loading && <div>Loading...</div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <InventoryTable items={items} onDelete={handleDelete} />
            <div style={{ marginTop: 12 }}>
                <button className="btn" onClick={reload}>Оновити</button>
            </div>
        </div>
    )
}
