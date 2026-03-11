import { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:3000'

export default function VehicleForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ model: '', brand: '', year: '', pricePerDay: '' })
  const [msg, setMsg] = useState('')

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/vehicles`, form)
      setMsg('✅ Vehículo registrado exitosamente')
      setForm({ model: '', brand: '', year: '', pricePerDay: '' })
      onSuccess()
    } catch {
      setMsg('❌ Error al registrar vehículo')
    }
  }

  return (
    <div className="form-card">
      <h2>Registrar Vehículo</h2>
      <input placeholder="Modelo" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} />
      <input placeholder="Marca" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} />
      <input placeholder="Año" type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
      <input placeholder="Precio por día ($)" type="number" value={form.pricePerDay} onChange={e => setForm({ ...form, pricePerDay: e.target.value })} />
      <button onClick={handleSubmit}>Registrar</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  )
}