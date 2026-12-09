export default function VehicleCard({ vehicle }) {
  return (
    <div className="card">
      <h2>{vehicle.name}</h2>
      <p>{vehicle.brand} • {vehicle.fuel}</p>
      <p className="price">₹{vehicle.price.toLocaleString("en-IN")}</p>
    </div>
  )
}