// App.jsx
import React, { useState } from "react";
import "./App.css";
import logo from "./assets/logo.jpg"; // Import the logo
import { Routes, Route, Link, useParams } from "react-router-dom";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const listings = {
    Beach: [
      { id: "beach-1", title: "Spacious 1BR (45sqm) w/ Balcony Taal View", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1800 / night", rating: 4.36, reviews: 48, description: "The spacious and cozy condominium unit is a private home-away-from-home charmingly blending modern and rustic elements. It is designed to provide a homey and comfortable stay for you, your family or friends. Our place is perfect for relaxing, unwinding, or simply spending quality time with loved ones.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-2", title: "Beach House", img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2500 / night", rating: 4.91, reviews: 25, description: "Stay close to the ocean in this cozy beach house.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-3", title: "Oceanfront Bungalow", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1800 / night", rating: 4.85, reviews: 32, description: "Relax by the beach in this oceanfront bungalow.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-4", title: "Surf Shack", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1500 / night", rating: 4.78, reviews: 18, description: "Perfect for surfers with easy beach access.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-5", title: "Coastal Cabin", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1700 / night", rating: 4.92, reviews: 45, description: "Rustic charm with coastal views.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-6", title: "Luxury Beachfront", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱3000 / night", rating: 4.96, reviews: 60, description: "High-end stay with luxury amenities.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
      { id: "beach-7", title: "Seaside Retreat", img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2200 / night", rating: 4.87, reviews: 29, description: "Cozy escape by the seaside.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Balcony", "Microwave", "Security cameras on property"] },
    ],
    Mountain: [
      { id: "mountain-1", title: "Mountain Cabin", img: "https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1900 / night", rating: 4.88, reviews: 37, description: "Peaceful mountainside cabin for relaxation.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154206-60a90e1f0e8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-2", title: "Alpine Lodge", img: "https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2400 / night", rating: 4.82, reviews: 28, description: "Cozy lodge with stunning alpine views.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1503265192946-88932a465e17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-3", title: "Snow Chalet", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2600 / night", rating: 4.93, reviews: 50, description: "Winter paradise with snowy surroundings.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-4", title: "Rustic Cottage", img: "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2000 / night", rating: 4.79, reviews: 20, description: "Woodland charm in a rustic setting.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-5", title: "Woodland Retreat", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2300 / night", rating: 4.86, reviews: 35, description: "Surrounded by trees for a nature escape.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-6", title: "Ski House", img: "https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2500 / night", rating: 4.90, reviews: 42, description: "Close to slopes for skiing enthusiasts.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519167758480-5fd063e2e8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
      { id: "mountain-7", title: "Hillside Cabin", img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2100 / night", rating: 4.84, reviews: 30, description: "Scenic hillside retreat with great views.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Fireplace", "Microwave", "Security cameras on property"] },
    ],
    City: [
      { id: "city-1", title: "City Apartment", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2000 / night", rating: 4.81, reviews: 22, description: "Modern amenities in the heart of the city.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-2", title: "Downtown Condo", img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2300 / night", rating: 4.89, reviews: 38, description: "Central location with urban convenience.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-3", title: "Penthouse Suite", img: "https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱3500 / night", rating: 4.97, reviews: 55, description: "Luxury living with panoramic city views.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154494-07c8bdbfdd8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-4", title: "Studio Apartment", img: "https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1800 / night", rating: 4.77, reviews: 15, description: "Compact and cozy urban stay.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154287-2b9c2c3f5c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-5", title: "Luxury Condo", img: "https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱3000 / night", rating: 4.94, reviews: 47, description: "High-rise views with luxury features.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1513694204206-14e2d0b1e1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-6", title: "Modern Loft", img: "https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2600 / night", rating: 4.87, reviews: 33, description: "Trendy design in a modern loft.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154298-7f6b8e9b56e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
      { id: "city-7", title: "Skyline View", img: "https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2800 / night", rating: 4.91, reviews: 40, description: "Stunning skyline views from this apartment.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154516-15a8f8e61b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Elevator", "Microwave", "Security cameras on property"] },
    ],
    Forest: [
      { id: "forest-1", title: "Forest Retreat", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1700 / night", rating: 4.83, reviews: 41, description: "Nature escape surrounded by forests.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-2", title: "Treehouse Stay", img: "https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2200 / night", rating: 4.90, reviews: 36, description: "Live among trees in this unique treehouse.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154497-7b7e5c3f5c0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-3", title: "Cabin in Woods", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1900 / night", rating: 4.85, reviews: 27, description: "Peaceful getaway in a wooded area.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-4", title: "Nature Lodge", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2100 / night", rating: 4.88, reviews: 34, description: "Eco-friendly stay in a natural setting.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-5", title: "Jungle Bungalow", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2000 / night", rating: 4.82, reviews: 23, description: "Exotic retreat in a jungle environment.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-6", title: "Eco Cabin", img: "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱1800 / night", rating: 4.86, reviews: 31, description: "Sustainable living in a forest cabin.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1600585154526-990d71c4e0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
      { id: "forest-7", title: "Forest Hideaway", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", price: "₱2300 / night", rating: 4.91, reviews: 39, description: "Hidden gem for a forest getaway.", location: "Tagaytay, Philippines", guests: 4, bedrooms: 1, beds: 1, baths: 1, images: ["https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80", "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"], sleeping: [{ room: "Bedroom", desc: "1 queen bed" }, { room: "Living room", desc: "1 sofa bed" }], amenities: ["Free parking on premises", "Wifi", "TV", "Hammock", "Microwave", "Security cameras on property"] },
    ],
  };

  const allListings = Object.values(listings).flat(); // Flatten for easy ID lookup in detail page

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo-container">
          <div className="logo">airbnb</div>
          <img src={logo} alt="Airbnb Logo" className="logo-image" />
        </div>
        <div className="search-bar">
          <div className="search-option">
            <div className="option-label">Where</div>
            <div className="option-value">Search destinations</div>
          </div>
          <div className="divider"></div>
          <div className="search-option">
            <div className="option-label">Check in</div>
            <div className="option-value">Add dates</div>
          </div>
          <div className="divider"></div>
          <div className="search-option">
            <div className="option-label">Check out</div>
            <div className="option-value">Add dates</div>
          </div>
          <div className="divider"></div>
          <div className="search-option">
            <div className="option-label">Who</div>
            <div className="option-value">Add guests</div>
          </div>
          <button className="search-icon">🔍</button>
        </div>
        <div className="nav-right">
          <button className="host-btn">Airbnb your home</button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            ☰ <span className="user-icon">👤</span>
          </button>
          {menuOpen && (
            <div className="dropdown">
              <ul>
                <li>Messages</li>
                <li>Trips</li>
                <li>Wishlists</li>
                <li className="divider-line"></li>
                <li>Airbnb your home</li>
                <li>Account</li>
                <li className="divider-line"></li>
                <li>Help</li>
                <li>Log out</li>
              </ul>
            </div>
          )}
        </div>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <main className="main-content">
              {/* Example carousel for Beach (as in your truncated code) */}
              <div className="carousel">
                {listings.Beach.slice(0, 4).map((room) => (
                  <Link to={`/listing/${room.id}`} key={room.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="card">
                      <div className="card-image-container">
                        <img src={room.img} alt={room.title} />
                        <button className="wishlist-btn">❤️</button>
                      </div>
                      <div className="card-content">
                        <div className="card-header">
                          <h2>{room.title}</h2>
                          <div className="rating">
                            <span>★</span> {room.rating}
                          </div>
                        </div>
                        <p className="card-details">{room.price}</p>
                        <div className="guest-favorite">
                          <span>Guest favorite</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {Object.keys(listings).map((category) => (
                <section key={category} className="category-section">
                  <h1 className="title">{category} Stays</h1>
                  <div className="carousel">
                    {listings[category].map((room) => (
                      <Link to={`/listing/${room.id}`} key={room.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="card">
                          <div className="card-image-container">
                            <img src={room.img} alt={room.title} />
                            <button className="wishlist-btn">❤️</button>
                          </div>
                          <div className="card-content">
                            <div className="card-header">
                              <h2>{room.title}</h2>
                              <div className="rating">
                                <span>★</span> {room.rating}
                              </div>
                            </div>
                            <p className="card-details">{room.price}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </main>
          }
        />
        <Route path="/listing/:id" element={<ListingDetail allListings={allListings} />} />
      </Routes>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-column">
          <h3>Support</h3>
          <ul>
            <li>Help Center</li>
            <li>Get help with a safety issue</li>
            <li>AirCover</li>
            <li>Anti-discrimination</li>
            <li>Disability support</li>
            <li>Cancellation options</li>
            <li>Report neighborhood concern</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Hosting</h3>
          <ul>
            <li>Airbnb your home</li>
            <li>Airbnb your experience</li>
            <li>Airbnb your service</li>
            <li>AirCover for Hosts</li>
            <li>Hosting resources</li>
            <li>Community forum</li>
            <li>Hosting responsibly</li>
            <li>Airbnb-friendly apartments</li>
            <li>Join a free Hosting class</li>
            <li>Find a co-host</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Airbnb</h3>
          <ul>
            <li>2025 Summer Release</li>
            <li>Newsroom</li>
            <li>Careers</li>
            <li>Investors</li>
            <li>Gift cards</li>
            <li>Airbnb.org emergency stays</li>
          </ul>
        </div>
      </footer>

      <div className="mini-footer">
        <p>© 2025 Airbnb, Inc. · Terms · Privacy · Sitemap</p>
      </div>
    </div>
  );
}

// Listing Detail Component
function ListingDetail({ allListings }) {
  const { id } = useParams();
  const listing = allListings.find((l) => l.id === id);

  if (!listing) return <div>Listing not found</div>;

  return (
    <div className="listing-detail">
      <h1>{listing.title}</h1>
      <div className="listing-header">
        <div>
          <span>★ {listing.rating}</span> · <span>{listing.reviews} reviews</span> · <span>{listing.location}</span>
        </div>
        <div>{listing.guests} guests · {listing.bedrooms} bedroom · {listing.beds} bed · {listing.baths} bath</div>
      </div>
      <div className="photos-grid">
        <img src={listing.images[0]} alt={listing.title} className="main-photo" />
        <div className="side-photos">
          <img src={listing.images[1]} alt={listing.title} />
          <img src={listing.images[2]} alt={listing.title} />
        </div>
        <div className="side-photos">
          <img src={listing.images[3]} alt={listing.title} />
          <img src={listing.images[4]} alt={listing.title} />
        </div>
      </div>
      <div className="description">
        <p>{listing.description} <a href="#">Show more</a></p>
      </div>
      <div className="reserve">
        <h2>{listing.price}</h2>
        <div className="date-inputs">
          <input type="date" placeholder="Check-in" />
          <input type="date" placeholder="Check-out" />
        </div>
        <input type="number" placeholder="Add guests" min="1" />
        <button>Reserve</button>
        <p>You won't be charged yet</p>
      </div>
      <h2>Where you'll sleep</h2>
      <div className="sleeping-arrangements">
        {listing.sleeping.map((s, index) => (
          <div key={index} className="sleep-room">
            <h3>{s.room}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
      <h2>What this place offers</h2>
      <ul className="amenities-list">
        {listing.amenities.map((amenity, index) => (
          <li key={index}>{amenity}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;