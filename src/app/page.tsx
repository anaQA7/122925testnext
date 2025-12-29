"use client";

import { useState, useEffect } from "react";
import { SearchBar } from "@/components/SearchBar";
import { FilterChips } from "@/components/FilterChips";
import { InteractiveMap } from "@/components/InteractiveMap";
import { ListingFeed } from "@/components/ListingFeed";
import { QuickViewModal } from "@/components/QuickViewModal";
import { mockListings } from "@/data/mockListings";
import { Listing, FilterState, SearchParams } from "@/types/listing";

export default function Page() {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    location: "California",
    checkIn: null,
    checkOut: null,
    guests: 2,
  });

  const [filters, setFilters] = useState<FilterState>({
    propertyTypes: [],
    priceRange: [0, 1000],
    amenities: [],
    guests: 1,
    bedrooms: 0,
    bathrooms: 0,
  });

  const [highlightedListingId, setHighlightedListingId] = useState<
    string | null
  >(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredListings, setFilteredListings] =
    useState<Listing[]>(mockListings);

  // Filter listings based on search and filters
  useEffect(() => {
    let filtered = mockListings;

    // Filter by location
    if (searchParams.location) {
      filtered = filtered.filter((listing) =>
        listing.location
          .toLowerCase()
          .includes(searchParams.location.toLowerCase()),
      );
    }

    // Filter by property type
    if (filters.propertyTypes.length > 0) {
      filtered = filtered.filter((listing) =>
        filters.propertyTypes.includes(listing.propertyType),
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (listing) =>
        listing.price >= filters.priceRange[0] &&
        listing.price <= filters.priceRange[1],
    );

    // Filter by amenities
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((listing) =>
        filters.amenities.every((amenity) =>
          listing.amenities.includes(amenity),
        ),
      );
    }

    // Filter by guests
    filtered = filtered.filter(
      (listing) => listing.guests >= searchParams.guests,
    );

    setFilteredListings(filtered);
  }, [searchParams, filters]);

  const handleListingClick = (listing: Listing) => {
    setSelectedListing(listing);
    setIsModalOpen(true);
  };
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#FAF8F5] paper-texture">
      {/* Search Bar */}
      <SearchBar searchParams={searchParams} onSearchChange={setSearchParams} />

      {/* Filter Chips */}
      <FilterChips filters={filters} onFilterChange={setFilters} />

      {/* Main Layout */}
      <div className="flex h-screen">
        {/* Map Section - 60% */}
        <div className="w-[60%] h-full">
          <InteractiveMap
            listings={filteredListings}
            onMarkerHover={setHighlightedListingId}
            onMarkerClick={handleListingClick}
            highlightedListingId={highlightedListingId}
          />
        </div>

        {/* Listing Feed - 40% */}
        <div className="w-[40%] h-full bg-white shadow-2xl">
          <ListingFeed
            listings={filteredListings}
            onListingHover={setHighlightedListingId}
            onListingClick={handleListingClick}
            highlightedListingId={highlightedListingId}
          />
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        listing={selectedListing}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
