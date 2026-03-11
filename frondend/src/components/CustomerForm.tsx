import { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:3000'

export default function CustomerForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', license: '' })
  const [msg, setMsg] = useState('')

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/customers`, form)
      setMsg('✅ Cliente registrado exitosamente')
      setForm({ name: '', phone: '', email: '', license: '' })
      onSuccess()
    } catch {
      setMsg('❌ Error al registrar cliente')
    }
  }

  return (
    <div className="form-card">
      <h2>Registrar Cliente</h2>
      <input placeholder="Nombre" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Teléfono" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Correo electrónico" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Licencia" value={form.license} onChange={e => setForm({ ...form, license: e.target.value })} />
      <button onClick={handleSubmit}>Registrar</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  )
}