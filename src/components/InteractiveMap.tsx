"use client";

import { useState, useCallback } from "react";
import { Listing } from "@/types/listing";

interface InteractiveMapProps {
  listings: Listing[];
  onMarkerHover?: (id: string | null) => void;
  onMarkerClick?: (listing: Listing) => void;
  highlightedListingId?: string | null;
}

export function InteractiveMap({ 
  listings, 
  onMarkerHover, 
  onMarkerClick,
  highlightedListingId 
}: InteractiveMapProps) {
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);

  // Calculate center based on listings
  const center = listings.length > 0
    ? {
        lat: listings.reduce((sum, l) => sum + l.latitude, 0) / listings.length,
        lng: listings.reduce((sum, l) => sum + l.longitude, 0) / listings.length,
      }
    : { lat: 34.0522, lng: -118.2437 };

  const handleMarkerClick = useCallback((listing: Listing) => {
    onMarkerClick?.(listing);
  }, [onMarkerClick]);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Map placeholder with markers */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          {/* Simplified map visualization */}
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(100,150,200,0.1)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="1000" height="1000" fill="url(#grid)" />
            
            {/* Map markers */}
            {listings.map((listing) => {
              // Convert lat/lng to SVG coordinates (simplified)
              const x = ((listing.longitude + 118.8) / 1.1) * 1000;
              const y = (1 - (listing.latitude - 33.9) / 0.4) * 1000;
              const isHovered = hoveredMarkerId === listing.id || highlightedListingId === listing.id;
              
              return (
                <g
                  key={listing.id}
                  transform={`translate(${x}, ${y})`}
                  onMouseEnter={() => {
                    setHoveredMarkerId(listing.id);
                    onMarkerHover?.(listing.id);
                  }}
                  onMouseLeave={() => {
                    setHoveredMarkerId(null);
                    onMarkerHover?.(null);
                  }}
                  onClick={() => handleMarkerClick(listing)}
                  className="cursor-pointer transition-transform duration-200"
                  style={{ 
                    transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                    transformOrigin: 'center',
                  }}
                >
                  {/* Glow effect when hovered */}
                  {isHovered && (
                    <circle
                      cx="0"
                      cy="0"
                      r="20"
                      fill="#FF5A5F"
                      opacity="0.3"
                      className="animate-pulse"
                    />
                  )}
                  
                  {/* Price marker */}
                  <g className="transition-all duration-200">
                    <rect
                      x="-30"
                      y="-15"
                      width="60"
                      height="30"
                      rx="15"
                      fill={isHovered ? "#FF5A5F" : "white"}
                      stroke={isHovered ? "#FF5A5F" : "#2B2B2B"}
                      strokeWidth="2"
                      className="drop-shadow-lg"
                    />
                    <text
                      x="0"
                      y="5"
                      textAnchor="middle"
                      className="font-mono font-semibold"
                      fontSize="14"
                      fill={isHovered ? "white" : "#2B2B2B"}
                    >
                      ${listing.price}
                    </text>
                  </g>

                  {/* Mini preview on hover */}
                  {isHovered && (
                    <g transform="translate(0, -100)">
                      <foreignObject x="-75" y="-85" width="150" height="85">
                        <div className="bg-white rounded-lg shadow-xl overflow-hidden animate-fade-in">
                          <img
                            src={listing.images[0]}
                            alt={listing.title}
                            className="w-full h-16 object-cover"
                          />
                          <div className="p-2">
                            <p className="text-xs font-semibold text-[#2B2B2B] truncate">
                              {listing.title}
                            </p>
                          </div>
                        </div>
                      </foreignObject>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <button className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
        <button className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
