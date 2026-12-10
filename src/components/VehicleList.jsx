import React from "react";
import VehicleCard from "./VehicleCard";

function VehicleList({ vehicles }) {
  return (
    <div className="card-list">
      {vehicles.map(v => (
        <VehicleCard key={v.id} vehicle={v} />
      ))}
    </div>
  );
}

export default VehicleList;