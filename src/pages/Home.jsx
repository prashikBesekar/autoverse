import React from "react";
import { vehicles } from "../data/vehicles";
import { Link } from "react-router-dom";
import VehicleList from "../components/VehicleList";

function Home(){
    const featured  = vehicles.slice(0,3)

    return (
        <div >
            <h1 className="title">Find your next ride</h1>
            <p className="subtitle">Cars and bikes, all in one place.</p>
            <Link to="/vehicles" className="btn">Browse all vehicles</Link>

            <h2>Featured</h2>
            <VehicleList vehicles={featured} />
        </div>
    )
}
export default Home;