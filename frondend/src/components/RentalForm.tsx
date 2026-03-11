import { useState } from 'react'
import axios from 'axios'
import type { Vehicle, Customer } from '../App'

const API = 'http://localhost:3000'

export default function RentalForm({ vehicles, customers, onSuccess }: {
  vehicles: Vehicle[]
  customers: Customer[]
  onSuccess: () => void
}) {
  const [form, setForm] = useState({ vehicleId: '', customerId: '', startDate: '', endDate: '' })
  const [msg, setMsg] = useState('')

  const handleSubmit = async () => {
    try {
      const res = await axios.post(`${API}/rentals`, form)
      setMsg(`✅ Alquiler registrado. Total: $${res.data.totalPaid}`)
      setForm({ vehicleId: '', customerId: '', startDate: '', endDate: '' })
      onSuccess()
    } catch (err: any) {
      setMsg(`❌ ${err.response?.data?.error || 'Error al registrar alquiler'}`)
    }
  }

  return (
    <div className="form-card">
      <h2>Registrar Alquiler</h2>
      <select value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })}>
        <option value="">Seleccionar vehículo</option>
        {vehicles.filter(v => v.status === 'Disponible').map(v => (
          <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.year}) - ${v.pricePerDay}/día</option>
        ))}
      </select>
      <select value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })}>
        <option value="">Seleccionar cliente</option>
        {customers.map(c => (
          <option key={c.id} value={c.id}>{c.name} - {c.email}</option>
        ))}
      </select>
      <label>Fecha inicio</label>
      <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
      <label>Fecha fin</label>
      <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
      <button onClick={handleSubmit}>Confirmar Alquiler</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  )
}