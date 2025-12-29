"use client";

import { Listing } from "@/types/listing";
import { PropertyCard } from "./PropertyCard";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ListingFeedProps {
  listings: Listing[];
  onListingHover?: (id: string | null) => void;
  onListingClick?: (listing: Listing) => void;
  highlightedListingId?: string | null;
}

export function ListingFeed({ 
  listings, 
  onListingHover, 
  onListingClick,
  highlightedListingId 
}: ListingFeedProps) {
  return (
    <ScrollArea className="h-screen pt-40 pb-8">
      <div className="px-6 space-y-6">
        {listings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-gray-500 text-lg">No listings found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          listings.map((listing, index) => (
            <div
              key={listing.id}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <PropertyCard
                listing={listing}
                onHover={onListingHover}
                onClick={onListingClick}
                isHighlighted={highlightedListingId === listing.id}
              />
            </div>
          ))
        )}
      </div>
    </ScrollArea>
  );
}
