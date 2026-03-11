import type { Vehicle } from '../App'

export default function VehicleCatalog({ vehicles, onRefresh }: {
  vehicles: Vehicle[]
  onRefresh: () => void
}) {
  return (
    <div>
      <div className="catalog-header">
        <h2>Catálogo de Vehículos</h2>
        <button onClick={onRefresh}>🔄 Actualizar</button>
      </div>
      <div className="catalog">
        {vehicles.length === 0 && <p>No hay vehículos registrados.</p>}
        {vehicles.map(v => (
          <div key={v.id} className={`card ${v.status === 'Alquilado' ? 'rented' : 'available'}`}>
            <h3>{v.brand} {v.model}</h3>
            <p>Año: {v.year}</p>
            <p>${v.pricePerDay}/día</p>
            <span className={`badge ${v.status === 'Disponible' ? 'green' : 'red'}`}>
              {v.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
