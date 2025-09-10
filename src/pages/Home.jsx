import React from "react";
import CategorySection from "../components/CategorySection";

function Home() {
  const categories = [
    {
      title: "Beach Stays",
      listings: [
        { title: "Beach Villa", description: "Oceanfront views.", price: "$200" },
        { title: "Beach House", description: "Stay close to the ocean.", price: "$120" },
        { title: "Oceanfront Bungalow", description: "Relax by the beach.", price: "$180" },
        { title: "Surf Shack", description: "Perfect for surfers.", price: "$90" },
        { title: "Coastal Cabin", description: "Rustic charm.", price: "$150" },
        { title: "Luxury Beach Resort", description: "High-end stay.", price: "$250" },
        { title: "Seaside Cottage", description: "Cozy escape.", price: "$130" },
      ],
    },
    {
      title: "Mountain Stays",
      listings: [
        { title: "Mountain Cabin", description: "Peaceful mountains.", price: "$90" },
        { title: "Alpine Lodge", description: "Snowy retreats.", price: "$160" },
        { title: "Snow Chalet", description: "Winter paradise.", price: "$200" },
        { title: "Rustic Cottage", description: "Woodland charm.", price: "$110" },
        { title: "Woodland Retreat", description: "Surrounded by trees.", price: "$140" },
        { title: "Ski House", description: "Close to slopes.", price: "$190" },
        { title: "Hiker’s Haven", description: "Trail access.", price: "$100" },
      ],
    },
    {
      title: "City Stays",
      listings: [
        { title: "City Apartment", description: "Modern amenities.", price: "$150" },
        { title: "Downtown Condo", description: "Central location.", price: "$200" },
        { title: "Penthouse Suite", description: "Luxury living.", price: "$300" },
        { title: "Studio Apartment", description: "Compact and cozy.", price: "$120" },
        { title: "Luxury Condo", description: "High-rise views.", price: "$250" },
        { title: "Modern Loft", description: "Trendy design.", price: "$180" },
        { title: "Business Stay", description: "Close to offices.", price: "$160" },
      ],
    },
    {
      title: "Forest Stays",
      listings: [
        { title: "Forest Retreat", description: "Nature escape.", price: "$80" },
        { title: "Treehouse Stay", description: "Live among trees.", price: "$140" },
        { title: "Cabin in Woods", description: "Peaceful getaway.", price: "$100" },
        { title: "Nature Lodge", description: "Eco-friendly stay.", price: "$160" },
        { title: "Jungle Bungalow", description: "Exotic retreat.", price: "$130" },
        { title: "Eco Cabin", description: "Sustainable living.", price: "$110" },
        { title: "Woodland Villa", description: "Hidden gem.", price: "$170" },
      ],
    },
  ];

  return (
    <div className="home">
      {categories.map((category, index) => (
        <CategorySection
          key={index}
          title={category.title}
          listings={category.listings}
        />
      ))}
    </div>
  );
}

export default Home;
