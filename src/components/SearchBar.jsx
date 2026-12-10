import React from "react";


function Searchbar({search, onSearchChange, type, onTypeChange}) {
    return (
        <div>
            <input id="search"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search vehicles..."
            />
            <select id="typeFilter" value={type} onChange={e => onTypeChange(e.target.value)}>
                <option value="all">All</option>
                <option value="car">Cars</option>
                <option value="bike">Bikes</option>
            </select>
        </div>
    )

}

export default Searchbar;