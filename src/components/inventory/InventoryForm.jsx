import { useState } from 'react'

export default function InventoryForm({ initial = {}, onSubmit }) {
    const [name, setName] = useState(initial.inventory_name || '')
    const [desc, setDesc] = useState(initial.description || '')
    const [photo, setPhoto] = useState(null)

    function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) return alert('inventory_name required')
        onSubmit({ inventory_name: name, description: desc, photoFile: photo })
    }

    return (
        <form className="card" onSubmit={handleSubmit}>
            <div className="form-row">
                <label>Назва (обов'язково)</label>
                <input value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="form-row">
                <label>Опис</label>
                <textarea value={desc} onChange={e => setDesc(e.target.value)} />
            </div>
            <div className="form-row">
                <label>Фото</label>
                <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
            </div>
            <div>
                <button className="btn primary" type="submit">Зберегти</button>
            </div>
        </form>
    )
}
