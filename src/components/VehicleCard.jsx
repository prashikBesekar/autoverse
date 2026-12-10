import React from 'react'
import { Link } from 'react-router-dom';


function VehicleCard({ vehicle }) {
  return (
    <Link to={`/vehicle/${vehicle.id}`} className="card-link">
      <div className="card">
        <h2>{vehicle.name}</h2>
        <p>{vehicle.brand} • {vehicle.fuel}</p>
        <p className="price">₹{vehicle.price.toLocaleString("en-IN")}</p>
      </div>
    </Link>
  )
}

export default VehicleCard;