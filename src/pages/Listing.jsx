import { useState } from "react";
import VehicleList from "../components/VehicleList";
import { vehicles } from "../data/vehicles";
import Searchbar from "../components/Searchbar";

function Listing() {
    const [search, setSearch] = useState("");
    const [type, setType] = useState("all");

    const filtered = vehicles.filter(v => {
        const matchesText = v.name.toLowerCase().includes(search.toLowerCase())
        const matchesType = type === "all" || v.type === type
        return matchesText && matchesType
    }) 

    return (
        <div>
            <h1 className="title">All Vehicles</h1>
            <Searchbar 
            search={search}
            onSearchChange={setSearch}
            type = {type}
            onTypeChange={setType} />

            <p id="count" >{filtered.length} vehicle found</p>
            <VehicleList vehicles={filtered} />
        </div>
    )
}
export default Listing;