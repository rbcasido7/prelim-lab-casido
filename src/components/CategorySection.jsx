import React from "react";
import Card from "./Card";

function CategorySection({ title, listings }) {
  return (
    <div className="category-section">
      <h2>{title}</h2>
      <div className="cards-container">
        {listings.map((listing, index) => (
          <Card
            key={index}
            title={listing.title}
            description={listing.description}
            price={listing.price}
          />
        ))}
      </div>
    </div>
  );
}

export default CategorySection;
