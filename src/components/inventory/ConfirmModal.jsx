
export default function ConfirmModal({ message = 'Confirm?', onConfirm, onCancel }) {
    return (
        <div className="modal-overlay">
            <div className="card modal">
                <p style={{ marginBottom: 12 }}>{message}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button className="btn ghost" onClick={onCancel}>Скасувати</button>
                    <button className="btn warn" onClick={onConfirm} style={{ marginLeft: 12 }}>Підтвердити</button>
                </div>
            </div>
        </div>
    )
}
