import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Listing from "./pages/carListing";
import CarDetails from "./pages/carDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIRecommendations from "./pages/AIRecommendations";

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-midnight text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Listing />} />
          <Route path="/car/:id" element={<CarDetails />} /> 
          <Route path="/ai-recommend" element={<AIRecommendations />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
