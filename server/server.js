const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const multer = require('multer')

const app = express()
app.use(cors())
app.use(express.json({ limit: '5mb' }))

const DATA_FILE = path.join(__dirname, 'data.json')
const upload = multer()

function readData() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) } catch (e) { return { inventory: [] } }
}
function writeData(data) { fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2)) }

// GET /inventory
app.get('/inventory', (req, res) => {
  const data = readData()
  res.json(data.inventory)
})

// GET /inventory/:id
app.get('/inventory/:id', (req, res) => {
  const data = readData()
  const item = data.inventory.find(i => i.id === req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json(item)
})

// POST /register (multipart)
app.post('/register', upload.single('photo'), (req, res) => {
  const data = readData()
  const { inventory_name, description } = req.body
  if (!inventory_name || inventory_name.trim() === '') return res.status(400).json({ error: 'inventory_name required' })

  let photo = ''
  if (req.file) {
    const b64 = req.file.buffer.toString('base64')
    photo = `data:${req.file.mimetype};base64,${b64}`
  }

  const id = Date.now().toString()
  const item = { id, inventory_name, description: description || '', photo }
  data.inventory.push(item)
  writeData(data)
  res.status(201).json(item)
})

// PUT /inventory/:id (text fields JSON)
app.put('/inventory/:id', (req, res) => {
  const data = readData()
  const idx = data.inventory.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  const { inventory_name, description } = req.body
  if (inventory_name) data.inventory[idx].inventory_name = inventory_name
  if (description !== undefined) data.inventory[idx].description = description
  writeData(data)
  res.json(data.inventory[idx])
})

// PUT /inventory/:id/photo (multipart)
app.put('/inventory/:id/photo', upload.single('photo'), (req, res) => {
  const data = readData()
  const idx = data.inventory.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  if (!req.file) return res.status(400).json({ error: 'photo required' })
  const b64 = req.file.buffer.toString('base64')
  data.inventory[idx].photo = `data:${req.file.mimetype};base64,${b64}`
  writeData(data)
  res.json(data.inventory[idx])
})

// DELETE /inventory/:id
app.delete('/inventory/:id', (req, res) => {
  const data = readData()
  const idx = data.inventory.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  data.inventory.splice(idx, 1)
  writeData(data)
  res.json({ ok: true })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('Mock API server running on', PORT))
