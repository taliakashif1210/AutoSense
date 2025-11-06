import React, { useState } from "react";
import carsData from "../data/carsData";
import { Link } from "react-router-dom";

const CarListing = () => {
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const filteredCars = carsData.filter((car) => {
    return (
      (brand ? car.brand === brand : true) &&
      (type ? car.type === type : true) &&
      (price ? car.price <= parseInt(price) : true)
    );
  });

  return (
    <div className="px-6 md:px-16 py-12">

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">

        {/* Brand Filter */}
        <select
          className="border px-4 py-2 rounded-md bg-white text-gray-700"
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">Brand</option>
          <option value="Tesla">Tesla</option>
          <option value="Ford">Ford</option>
          <option value="Chevrolet">Chevrolet</option>
          <option value="Jeep">Jeep</option>
          <option value="BMW">BMW</option>
          <option value="Honda">Honda</option>
          <option value="Toyota">Toyota</option>
          <option value="KIA">KIA</option>
          <option value="MG">MG</option>
          <option value="Audi">Audi</option>
        </select>

        {/* Type Filter */}
        <select
          className="border px-4 py-2 rounded-md bg-white text-gray-700"
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Type</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Sports">Sports</option>
          <option value="Luxury Sedan">Luxury Sedan</option>
          <option value="Pickup Truck">Pickup Truck</option>
        </select>

        {/* Price Filter */}
        <select
          className="border px-4 py-2 rounded-md bg-white text-gray-700"
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="">Price Range</option>
          <option value="30000">Up to $30,000</option>
          <option value="45000">Up to $45,000</option>
          <option value="60000">Up to $60,000</option>
          <option value="90000">Up to $90,000</option>
          <option value="100000">Up to $100,000</option>
        </select>
      </div>

      {/* Car Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredCars.map((car) => (
          <div
            key={car.id}
            className="group bg-white shadow-md rounded-lg overflow-hidden relative transition hover:shadow-xl"
          >
            <img
              src={car.poster}
              alt={car.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold text-[#0f172a]">{car.name}</h2>
              <p className="text-[#38bdf8] font-bold">${car.price.toLocaleString()}</p>
              <p className="text-sm text-gray-600">{car.type} • {car.fuel}</p>
            </div>

            {/* Hover Button */}
            <Link
              to={`/car/${car.id}`}
              className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
            >
              <span className="bg-[#38bdf8] text-[#0f172a] px-4 py-2 rounded-md font-semibold">
                View Details
              </span>
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
};

export default CarListing;
