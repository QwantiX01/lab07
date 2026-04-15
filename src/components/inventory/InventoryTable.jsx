import { Link, useNavigate } from 'react-router-dom'

export default function InventoryTable({ items, onDelete }) {
    const nav = useNavigate()
    return (
        <table className="table card">
            <thead>
                <tr><th>Назва</th><th>Опис</th><th>Фото</th><th>Дії</th></tr>
            </thead>
            <tbody>
                {items.length === 0 && (
                    <tr><td colSpan={4}>Порожній список</td></tr>
                )}
                {items.map(it => (
                    <tr key={it.id}>
                        <td>{it.inventory_name}</td>
                        <td>{it.description}</td>
                        <td>{it.photo ? <img src={it.photo} alt="p" className="preview-img" /> : '—'}</td>
                        <td>
                            <button className="btn" onClick={() => nav(`/admin/view/${it.id}`)}>Переглянути</button>
                            <Link className="btn" to={`/admin/edit/${it.id}`} style={{ marginLeft: 8 }}>Редагувати</Link>
                            <button className="btn warn" onClick={() => onDelete(it.id)} style={{ marginLeft: 8 }}>Видалити</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
