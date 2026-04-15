import { Link, Navigate, Route, Routes } from 'react-router-dom'
import AdminInventory from './pages/AdminInventory'
import AdminInventoryCreate from './pages/AdminInventoryCreate'
import AdminInventoryDetails from './pages/AdminInventoryDetails'
import AdminInventoryEdit from './pages/AdminInventoryEdit'
import { InventoryProvider } from './store/InventoryContext'

export default function App() {
    return (
        <InventoryProvider>
            <div className="app">
                <header className="topbar">
                    <div className="brand">
                        <span className="logo" />
                        <h1>Inventory Admin</h1>
                    </div>
                    <nav>
                        <Link to="/admin">Admin</Link>
                        <Link to="/admin/create">Create</Link>
                    </nav>
                </header>

                <main>
                    <div className="container">
                        <Routes>
                            <Route path="/" element={<Navigate to="/admin" replace />} />
                            <Route path="/admin" element={<AdminInventory />} />
                            <Route path="/admin/create" element={<AdminInventoryCreate />} />
                            <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
                            <Route path="/admin/view/:id" element={<AdminInventoryDetails />} />
                        </Routes>
                    </div>
                </main>
            </div>
        </InventoryProvider>
    )
}
