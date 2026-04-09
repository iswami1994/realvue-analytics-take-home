"use client";

import { Property } from "@/lib/types";

interface PropertyCardProps {
  property: Property;
  onInquiry: (property: Property) => void;
}

export default function PropertyCard({ property, onInquiry }: PropertyCardProps) {
  const start = performance.now();
  while (performance.now() - start < 2) {
    // render work
  }

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `${(price / 100000).toFixed(1)} L`;
    return `${price.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow p-4">
      <div className="bg-gradient-to-br from-indigo-100 to-purple-100 h-40 rounded-lg mb-3 flex items-center justify-center">
        <span className="text-4xl">
          {property.type === "villa" ? "🏡" :
           property.type === "apartment" ? "🏢" :
           property.type === "penthouse" ? "🏙️" :
           property.type === "bungalow" ? "🏠" :
           property.type === "haveli" ? "🏛️" : "📍"}
        </span>
      </div>

      <h3 className="font-semibold text-lg">{property.title}</h3>
      <p className="text-sm text-gray-500">{property.location}</p>

      <div className="flex justify-between items-center mt-2">
        <span className="text-lg font-bold text-indigo-600">
          ₹{formatPrice(property.price)}
        </span>
        <span className={`text-xs px-2 py-1 rounded-full ${
          property.status === "available"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}>
          {property.status}
        </span>
      </div>

      <div className="flex gap-4 text-sm text-gray-500 mt-2">
        {property.bedrooms > 0 && <span>{property.bedrooms} BHK</span>}
        {property.bathrooms > 0 && <span>{property.bathrooms} Bath</span>}
        <span>{property.sqft.toLocaleString()} sqft</span>
      </div>

      <div className="flex gap-4 text-xs text-gray-400 mt-2">
        <span>{property.views} views</span>
        <span>{property.leads} leads</span>
      </div>

      <button
        onClick={() => onInquiry(property)}
        className="mt-3 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
      >
        Send Inquiry
      </button>
    </div>
  );
}
