"use client";

import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Listing } from "@/types/listing";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  listing: Listing;
  onHover?: (id: string | null) => void;
  onClick?: (listing: Listing) => void;
  isHighlighted?: boolean;
}

export function PropertyCard({ listing, onHover, onClick, isHighlighted }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1));
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      className={`group cursor-pointer transition-all duration-300 animate-fade-up ${
        isHighlighted ? "ring-2 ring-[#FF5A5F]" : ""
      }`}
      onMouseEnter={() => onHover?.(listing.id)}
      onMouseLeave={() => onHover?.(null)}
      onClick={() => onClick?.(listing)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-3">
        <img
          src={listing.images[currentImageIndex]}
          alt={listing.title}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imageLoading ? "blur-sm" : "blur-0"
          }`}
          onLoad={() => setImageLoading(false)}
        />
        
        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            isWishlisted 
              ? "bg-white/95 text-[#FF5A5F] animate-heart-bounce" 
              : "bg-black/30 text-white hover:bg-black/50"
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Superhost Badge */}
        {listing.isSuperhost && (
          <Badge className="absolute top-3 left-3 bg-white text-[#2B2B2B] font-medium shadow-md">
            Superhost
          </Badge>
        )}

        {/* Navigation Arrows */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Progress Dots */}
        {listing.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {listing.images.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        )}

        {isWishlisted && (
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 pointer-events-none" />
        )}
      </div>

      {/* Property Info */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-[#2B2B2B] text-[17px] line-clamp-1">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-current text-[#FF5A5F]" />
            <span className="font-medium text-sm">{listing.rating}</span>
            <span className="text-gray-500 text-sm">({listing.reviewCount})</span>
          </div>
        </div>

        <p className="text-gray-600 text-[15px]">{listing.location}</p>
        
        <p className="text-gray-500 text-[14px]">
          {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} baths
        </p>

        <div className="pt-1">
          <span className="font-mono font-semibold text-[#2B2B2B] text-[16px]">${listing.price}</span>
          <span className="text-gray-600 text-[14px]"> night</span>
        </div>
      </div>
    </div>
  );
}
