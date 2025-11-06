import React from "react";
import { useParams, Link } from "react-router-dom";
import carsData from "../data/carsData";

const CarDetails = () => {
  const { id } = useParams();
  const car = carsData.find((c) => c.id.toString() === id.toString());

  if (!car) {
    return <div className="text-center py-20 text-gray-600">Car not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans animate-fadeIn">

      {/* Wrapper */}
      <div className="grid md:grid-cols-2 gap-10 bg-white shadow-xl rounded-2xl p-6 md:p-10 text-black">

        {/* Image */}
        <div className="overflow-hidden rounded-xl flex justify-center items-center">
          <img 
            src={car.poster} 
            alt={car.name} 
            className="w-[85%] rounded-xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{car.name}</h1>
          <p className="mt-2 text-lg text-gray-600">{car.type} • {car.fuel}</p>
          <p className="mt-3 text-[#38bdf8] font-bold text-2xl">${car.price.toLocaleString()}</p>

          {/* Specs */}
          <h2 className="text-2xl font-semibold mt-6 mb-2">Specifications</h2>
          <div className="grid grid-cols-2 gap-4 text-base">
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">Type: {car.type}</div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">Brand: {car.brand}</div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">Fuel: {car.fuel}</div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">Price: ${car.price}</div>
          </div>

          {/* Recommended Button */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-[#222b40]">Recommended Cars</h2>
            
            <Link to="/ai-recommend">
              <button className="mt-4 px-6 py-3 bg-[#38bdf8] text-black text-lg rounded-xl font-semibold hover:bg-[#0ea5e9] transition shadow-md">
                View Recommendations
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
