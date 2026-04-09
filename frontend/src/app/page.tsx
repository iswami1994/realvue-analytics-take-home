"use client";

import { useState, useEffect } from "react";
import { Property, Campaign, CampaignStats } from "@/lib/types";
import { fetchProperties, fetchCampaigns, fetchCampaignStats } from "@/lib/api";
import SearchBar from "@/components/SearchBar";
import PropertyList from "@/components/PropertyList";
import CampaignTable from "@/components/CampaignTable";
import StatsOverview from "@/components/StatsOverview";
import InquiryModal from "@/components/InquiryModal";

export default function Dashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [stats, setStats] = useState<CampaignStats | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [props, camps, st] = await Promise.all([
          fetchProperties(),
          fetchCampaigns(),
          fetchCampaignStats(),
        ]);
        setProperties(props);
        setCampaigns(camps);
        setStats(st);
      } catch (err) {
        console.error("Failed to load data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter ? p.type === typeFilter : true;
    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">RealVue Analytics</h1>
          <p className="text-sm text-gray-500">Real Estate Marketing Dashboard</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {stats && <StatsOverview stats={stats} campaigns={campaigns} />}

        <section>
          <h2 className="text-xl font-semibold mb-4">Properties</h2>
          <SearchBar
            search={search}
            onSearchChange={setSearch}
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
          />
          <PropertyList
            properties={filteredProperties}
            onInquiry={(property) => setSelectedProperty(property)}
          />
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Campaign Performance</h2>
          <CampaignTable campaigns={campaigns} />
        </section>
      </main>

      {selectedProperty && (
        <InquiryModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
