import React, { useState, useRef } from "react";
import carsData from "../data/carsData";
import { Link } from "react-router-dom";
import { FaRegSadTear } from "react-icons/fa";

const AIRecommendations = () => {
  const [budget, setBudget] = useState("");
  const [type, setType] = useState("");
  const [usage, setUsage] = useState("");
  const [recommended, setRecommended] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const recommendationsRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    let filtered = carsData;

    if (budget) filtered = filtered.filter((car) => car.price <= Number(budget));
    if (type)
      filtered = filtered.filter(
        (car) => car.type.toLowerCase() === type.toLowerCase()
      );
    if (usage) {
      filtered = filtered.filter((car) =>
        usage === "Daily"
          ? car.fuel !== "Diesel"
          : usage === "Family"
          ? ["SUV", "Sedan"].includes(car.type)
          : usage === "Performance"
          ? ["Sports", "Luxury Sedan"].includes(car.type)
          : true
      );
    }

    setRecommended(filtered.slice(0, 3));
    setSubmitted(true);

    setTimeout(() => {
      const offset = 200; 
      const topPosition =
        recommendationsRef.current.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }, 150);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h2 className="text-[#0f172a] text-3xl font-bold mb-6 text-center">
        AI Car Recommendation
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 p-6 rounded-xl shadow-md space-y-4 text-black"
      >
        {/* Budget */}
        <div>
          <label className="font-semibold">Budget (USD)</label>
          <select
            className="w-full p-3 mt-1 rounded-lg border"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Select Budget</option>
            <option value="30000">Below $30,000</option>
            <option value="50000">Below $50,000</option>
            <option value="80000">Below $80,000</option>
            <option value="120000">Below $120,000</option>
          </select>
        </div>

        {/* Car Type */}
        <div>
          <label className="font-semibold">Car Type</label>
          <select
            className="w-full p-3 mt-1 rounded-lg border"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Any Type</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Sports">Sports</option>
            <option value="Luxury Sedan">Luxury Sedan</option>
            <option value="Pickup Truck">Pickup Truck</option>
          </select>
        </div>

        {/* Usage */}
        <div>
          <label className="font-semibold">Usage</label>
          <select
            className="w-full p-3 mt-1 rounded-lg border"
            value={usage}
            onChange={(e) => setUsage(e.target.value)}
          >
            <option value="">Select</option>
            <option value="Daily">Daily Use</option>
            <option value="Family">Family Trips</option>
            <option value="Performance">Performance & Speed</option>
          </select>
        </div>

        <button className="w-full bg-[#0f172a] text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
          Get AI Recommendations
        </button>
      </form>

      {/* Recommendations */}
      {submitted && (
        <div ref={recommendationsRef} className="mt-10">
          <h3 className="text-[#0f172a] text-xl font-semibold mb-5 text-center">
            Top Matches for You
          </h3>

          {recommended.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {recommended.map((car) => (
                <div
                  key={car.id}
                  className="bg-white p-4 shadow rounded-xl text-black 
                   transform transition-all duration-300 hover:scale-105 
                   hover:shadow-2xl hover:bg-gray-50"
                >
                  <img
                    src={car.poster}
                    alt={car.name}
                    className="rounded-lg h-36 w-full object-cover transition-all duration-300 hover:opacity-90"
                  />
                  <h4 className="font-bold mt-3">{car.name}</h4>
                  <p className="text-gray-600 text-sm">
                    ${car.price.toLocaleString()}
                  </p>
                  <Link to={`/car/${car.id}`}>
                    <button className="mt-3 w-full bg-[#38bdf8] text-white py-2 rounded-lg hover:bg-[#0ea5e9] transition shadow-md text-sm">
                      View Details
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-[#0f172a] text-lg mt-6 flex items-center justify-center gap-2">
              <FaRegSadTear className="text-2xl text-[#0f172a]" />
              No cars match your preferences. Try changing your filters!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AIRecommendations;
