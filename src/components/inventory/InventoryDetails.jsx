import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import * as api from '../../services/inventoryApi'

export default function InventoryDetails() {
    const { id } = useParams()
    const [item, setItem] = useState(null)
    useEffect(() => { api.fetchById(id).then(setItem).catch(() => setItem(null)) }, [id])
    if (!item) return <div className="card">Loading...</div>
    return (
        <div className="card">
            <h2>{item.inventory_name}</h2>
            <p>{item.description}</p>
            {item.photo && <img src={item.photo} alt="full" style={{ maxWidth: '100%' }} />}
        </div>
    )
}
