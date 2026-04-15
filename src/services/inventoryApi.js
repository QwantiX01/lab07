const API_BASE = 'http://localhost:3000'

export async function fetchAll() {
  const res = await fetch(`${API_BASE}/inventory`)
  if (!res.ok) throw new Error('Failed to load')
  return res.json()
}

export async function fetchById(id) {
  const res = await fetch(`${API_BASE}/inventory/${id}`)
  if (!res.ok) throw new Error('Not found')
  return res.json()
}

export async function createItem({ inventory_name, description, photoFile }) {
  const form = new FormData()
  form.append('inventory_name', inventory_name)
  form.append('description', description || '')
  if (photoFile) form.append('photo', photoFile)
  const res = await fetch(`${API_BASE}/register`, { method: 'POST', body: form })
  return res.json()
}

export async function updateText(id, payload) {
  const res = await fetch(`${API_BASE}/inventory/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  return res.json()
}

export async function updatePhoto(id, photoFile) {
  const form = new FormData(); form.append('photo', photoFile)
  const res = await fetch(`${API_BASE}/inventory/${id}/photo`, { method: 'PUT', body: form })
  return res.json()
}

export async function deleteItem(id) {
  const res = await fetch(`${API_BASE}/inventory/${id}`, { method: 'DELETE' })
  return res.json()
}
