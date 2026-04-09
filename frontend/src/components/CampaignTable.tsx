"use client";

import { Campaign } from "@/lib/types";

interface CampaignTableProps {
  campaigns: Campaign[];
}

export default function CampaignTable({ campaigns }: CampaignTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="text-left p-3 font-medium">Campaign</th>
            <th className="text-left p-3 font-medium">Property</th>
            <th className="text-right p-3 font-medium">Budget</th>
            <th className="text-right p-3 font-medium">Spent</th>
            <th className="text-right p-3 font-medium">Leads</th>
            <th className="text-right p-3 font-medium">CTR</th>
            <th className="text-center p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id} className="border-b hover:bg-gray-50">
              <td className="p-3 font-medium">{campaign.name}</td>
              <td className="p-3 text-gray-500">{campaign.property_title}</td>
              <td className="p-3 text-right">
                ₹{campaign.budget.toLocaleString()}
              </td>
              <td className="p-3 text-right">
                ₹{campaign.spent.toLocaleString()}
              </td>
              <td className="p-3 text-right">{campaign.leads}</td>
              <td className="p-3 text-right">
                {campaign.impressions > 0
                  ? ((campaign.clicks / campaign.impressions) * 100).toFixed(1)
                  : 0}
                %
              </td>
              <td className="p-3 text-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    campaign.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {campaign.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
