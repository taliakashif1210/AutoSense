import teslaModelS from "../assets/tesla-model-s.jpg";
import mustangGT from "../assets/mustang.jpg";
import chevyTahoe from "../assets/tahoe.jpg";
import jeepWrangler from "../assets/wrangler.jpg";
import bmw7series from "../assets/bmw.jpg";
import civicTurbo from "../assets/civic.jpg";
import corollaGrande from "../assets/corolla.jpg";
import sportage from "../assets/sportage.jpg";
import mgHS from "../assets/mg-hs.jpg";
import hondaCity from "../assets/city.jpg";
import hilux from "../assets/hilux.jpg";
import audiA6 from "../assets/audi-a6.jpg";

const carsData = [
  {
    id: 1,
    name: "Tesla Model S",
    type: "Sedan",
    price: 89999,
    brand: "Tesla",
    fuel: "Electric",
    poster: teslaModelS,
    features: {
      horsepower: "1,020 hp",
      range: "396 miles",
      topSpeed: "200 mph",
      acceleration: "1.99s (0-60 mph)",
      drivetrain: "AWD Dual-Motor",
    },
  },
  {
    id: 2,
    name: "Ford Mustang GT",
    type: "Sports",
    price: 55000,
    brand: "Ford",
    fuel: "Gasoline",
    poster: mustangGT,
  },
  {
    id: 3,
    name: "Chevrolet Tahoe",
    type: "SUV",
    price: 65000,
    brand: "Chevrolet",
    fuel: "Gasoline",
    poster: chevyTahoe,
  },
  {
    id: 4,
    name: "Jeep Wrangler",
    type: "SUV",
    price: 48000,
    brand: "Jeep",
    fuel: "Gasoline",
    poster: jeepWrangler,
  },
  {
    id: 5,
    name: "BMW 7-Series",
    type: "Luxury Sedan",
    price: 98000,
    brand: "BMW",
    fuel: "Hybrid",
    poster: bmw7series,
  },
  {
    id: 6,
    name: "Honda Civic Turbo",
    type: "Sedan",
    price: 35000,
    brand: "Honda",
    fuel: "Gasoline",
    poster: civicTurbo,
  },
  {
    id: 7,
    name: "Toyota Corolla Grande",
    type: "Sedan",
    price: 32000,
    brand: "Toyota",
    fuel: "Gasoline",
    poster: corollaGrande,
  },
  {
    id: 8,
    name: "KIA Sportage",
    type: "SUV",
    price: 45000,
    brand: "KIA",
    fuel: "Gasoline",
    poster: sportage,
  },
  {
    id: 9,
    name: "MG HS",
    type: "SUV",
    price: 43000,
    brand: "MG",
    fuel: "Hybrid",
    poster: mgHS,
  },
  {
    id: 10,
    name: "Honda City",
    type: "Sedan",
    price: 28000,
    brand: "Honda",
    fuel: "Gasoline",
    poster: hondaCity,
  },
  {
    id: 11,
    name: "Toyota Hilux Revo",
    type: "Pickup Truck",
    price: 60000,
    brand: "Toyota",
    fuel: "Diesel",
    poster: hilux,
  },
  {
    id: 12,
    name: "Audi A6",
    type: "Luxury Sedan",
    price: 75000,
    brand: "Audi",
    fuel: "Hybrid",
    poster: audiA6,
  },
];

export default carsData;
