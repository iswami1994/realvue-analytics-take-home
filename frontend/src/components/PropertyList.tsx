"use client";

import { Property } from "@/lib/types";
import PropertyCard from "./PropertyCard";

interface PropertyListProps {
  properties: Property[];
  onInquiry: (property: Property) => void;
}

export default function PropertyList({ properties, onInquiry }: PropertyListProps) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No properties found matching your criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onInquiry={onInquiry}
        />
      ))}
    </div>
  );
}
