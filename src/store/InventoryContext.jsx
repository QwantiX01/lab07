import { createContext, useContext, useEffect, useState } from 'react'
import * as api from '../services/inventoryApi'

const InventoryContext = createContext()

export function InventoryProvider({ children }) {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    async function load() {
        setLoading(true); setError(null)
        try { const data = await api.fetchAll(); setItems(data) } catch (e) { setError(e.message) }
        setLoading(false)
    }

    useEffect(() => { load() }, [])

    return (
        <InventoryContext.Provider value={{ items, setItems, loading, error, reload: load }}>
            {children}
        </InventoryContext.Provider>
    )
}

export function useInventory() { return useContext(InventoryContext) }
