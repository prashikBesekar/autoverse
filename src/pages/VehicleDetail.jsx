import React from "react";
import { useParams } from "react-router-dom";
import { vehicles } from "../data/vehicles";

function VehicleDetail() {
  const { id } = useParams();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  if (!vehicle) {
    return (
      <div>
        <p>Vehicle Not Found</p>
        <Link to="/vehicles">Back to Vehicles</Link>
      </div>
    );
  }
  return (
    <div>
      <Link to="/vehicles"> Back</Link>
      <h1 className="title">{vehicle.name}</h1>
      <p className="subtitle">{vehicle.brand}</p>
      <p className="price">₹{vehicle.price.toLocaleString("en-IN")}</p>
      <p>{vehicle.description}</p>

      <table className="specs">
        <tbody>
          <tr>
            <td>Type</td>
            <td>{vehicle.type}</td>
          </tr>
          <tr>
            <td>Type</td>
            <td>{vehicle.type}</td>
          </tr>
          <tr>
            <td>Fuel</td>
            <td>{vehicle.fuel}</td>
          </tr>
          <tr>
            <td>Engine</td>
            <td>{vehicle.engineCC} cc</td>
          </tr>
          <tr>
            <td>Mileage</td>
            <td>{vehicle.mileage} kmpl</td>
          </tr>
          <tr>
            <td>Seats</td>
            <td>{vehicle.seats}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default VehicleDetail;