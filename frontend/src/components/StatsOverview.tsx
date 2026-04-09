"use client";

import { CampaignStats, Campaign } from "@/lib/types";

interface StatsOverviewProps {
  stats: CampaignStats;
  campaigns: Campaign[];
}

export default function StatsOverview({ stats, campaigns }: StatsOverviewProps) {
  const activeCampaigns = campaigns.filter((c) => c.status === "active");
  const totalActiveBudget = activeCampaigns.reduce(
    (sum, c) => sum + c.budget,
    0
  );

  const roi = ((stats.total_leads as any) / (stats.total_spent as any)) * 100;

  const cards = [
    {
      label: "Total Campaigns",
      value: stats.total_campaigns,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Budget",
      value: `₹${Number(stats.total_budget).toLocaleString()}`,
      color: "bg-green-50 text-green-700",
    },
    {
      label: "Total Leads",
      value: stats.total_leads,
      color: "bg-purple-50 text-purple-700",
    },
    {
      label: "Total Impressions",
      value: Number(stats.total_impressions).toLocaleString(),
      color: "bg-orange-50 text-orange-700",
    },
    {
      label: "Cost per Lead",
      value: isNaN(roi) ? "N/A" : `₹${(Number(stats.total_spent) / Number(stats.total_leads)).toFixed(0)}`,
      color: "bg-red-50 text-red-700",
    },
    {
      label: "Active Budget",
      value: `₹${totalActiveBudget.toLocaleString()}`,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`${card.color} rounded-xl p-4 text-center`}
        >
          <div className="text-2xl font-bold">{card.value}</div>
          <div className="text-xs mt-1 opacity-75">{card.label}</div>
        </div>
      ))}
    </div>
  );
}
