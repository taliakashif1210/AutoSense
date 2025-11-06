import React from "react";
import { Link } from "react-router-dom";
import heroCar from "../assets/hero-car.jpg"; 

const Home = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col">

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-9 md:pt-15 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#38bdf8]/15 via-transparent to-[#0f172a]/5 blur-3xl opacity-60"></div>

        {/* Left Content */}
        <div className="z-10 max-w-lg text-center md:text-left">
          <h1 className="text-[#222b40] text-4xl md:text-6xl font-bold leading-tight mb-6 drop-shadow-sm">
            Find Your Perfect Car with 
            <br/><span className="text-[#38bdf8]">Auto Intelligence</span>
          </h1>

          <p className="text-slate-600 mb-8 text-lg">
            AI-driven auto insights to match your lifestyle, budget & performance needs.
          </p>

          <Link
            to="/cars"
            className="px-8 py-3 bg-[#38bdf8] text-[#0f172a] font-semibold rounded-lg 
            hover:bg-[#3e4a66] hover:text-white transition shadow-md hover:shadow-lg"
          >
            Explore Cars
          </Link>
        </div>

        {/* Hero Car */}
        <div className="mt-10 md:mt-0 z-10">
          <img
            src={heroCar}
            alt="AI Car"
            className="w-[300px] md:w-[420px] drop-shadow-2xl animate-float"
          />
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
