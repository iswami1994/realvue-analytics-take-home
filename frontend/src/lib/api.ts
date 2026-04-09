const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function fetchProperties(params?: Record<string, string>) {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";
  const res = await fetch(`${API_URL}/api/properties${query}`);
  if (!res.ok) throw new Error("Failed to fetch properties");
  return res.json();
}

export async function fetchCampaigns() {
  const res = await fetch(`${API_URL}/api/campaigns`);
  if (!res.ok) throw new Error("Failed to fetch campaigns");
  return res.json();
}

export async function fetchCampaignStats() {
  const res = await fetch(`${API_URL}/api/campaigns/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function fetchInquiries() {
  const res = await fetch(`${API_URL}/api/inquiries`);
  if (!res.ok) throw new Error("Failed to fetch inquiries");
  return res.json();
}

export async function submitInquiry(data: {
  property_id: number;
  name: string;
  email: string;
  phone?: string;
  message?: string;
}) {
  const res = await fetch(`${API_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit inquiry");
  return res.json();
}

export async function updateInquiryStatus(id: number, status: string) {
  const res = await fetch(`${API_URL}/api/inquiries/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}
