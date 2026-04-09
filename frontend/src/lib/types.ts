export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  status: string;
  leads: number;
  views: number;
  image_url: string;
  created_at: string;
}

export interface Inquiry {
  id: number;
  property_id: number;
  property_title?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: string;
  created_at: string;
}

export interface Campaign {
  id: number;
  name: string;
  property_id: number;
  property_title?: string;
  property_location?: string;
  budget: number;
  spent: number;
  leads: number;
  clicks: number;
  impressions: number;
  status: string;
  start_date: string;
  end_date: string;
  created_at: string;
}

export interface CampaignStats {
  total_campaigns: string;
  total_budget: string;
  total_spent: string;
  total_leads: string;
  total_clicks: string;
  total_impressions: string;
}
