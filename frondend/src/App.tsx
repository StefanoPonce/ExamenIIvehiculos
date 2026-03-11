import { useState, useEffect } from 'react'
import axios from 'axios'
import VehicleForm from './components/VehicleForm'
import CustomerForm from './components/CustomerForm'
import RentalForm from './components/RentalForm'
import VehicleCatalog from './components/VehicleCatalog'
import './App.css'

export type Vehicle = {
  id: number
  model: string
  brand: string
  year: number
  pricePerDay: number
  status: string
}

export type Customer = {
  id: number
  name: string
  phone: string
  email: string
  license: string
}

const API = 'http://localhost:3000'

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [tab, setTab] = useState<'catalog' | 'vehicle' | 'customer' | 'rental'>('catalog')

  const fetchVehicles = async () => {
    const res = await axios.get(`${API}/vehicles`)
    setVehicles(res.data)
  }

  const fetchCustomers = async () => {
    const res = await axios.get(`${API}/customers`)
    setCustomers(res.data)
  }

  useEffect(() => {
    fetchVehicles()
    fetchCustomers()
  }, [])

  return (
    <div className="app">
      <header>
        <h1>Sistema de Alquiler de Vehículos</h1>
        <nav>
          <button onClick={() => setTab('catalog')} className={tab === 'catalog' ? 'active' : ''}>Catálogo</button>
          <button onClick={() => setTab('vehicle')} className={tab === 'vehicle' ? 'active' : ''}>Registrar Vehículo</button>
          <button onClick={() => setTab('customer')} className={tab === 'customer' ? 'active' : ''}>Registrar Cliente</button>
          <button onClick={() => setTab('rental')} className={tab === 'rental' ? 'active' : ''}>Nuevo Alquiler</button>
        </nav>
      </header>

      <main>
        {tab === 'catalog' && <VehicleCatalog vehicles={vehicles} onRefresh={fetchVehicles} />}
        {tab === 'vehicle' && <VehicleForm onSuccess={fetchVehicles} />}
        {tab === 'customer' && <CustomerForm onSuccess={fetchCustomers} />}
        {tab === 'rental' && <RentalForm vehicles={vehicles} customers={customers} onSuccess={fetchVehicles} />}
      </main>
    </div>
  )
}