export interface Listing {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isSuperhost: boolean;
  propertyType: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  availableDates?: { start: Date; end: Date }[];
}

export interface FilterState {
  propertyTypes: string[];
  priceRange: [number, number];
  amenities: string[];
  guests: number;
  bedrooms: number;
  bathrooms: number;
}

export interface SearchParams {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
}
