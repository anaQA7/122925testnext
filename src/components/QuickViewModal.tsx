"use client";

import { useState } from "react";
import { X, Star, Users, Bed, Bath, ChevronLeft, ChevronRight } from "lucide-react";
import { Listing } from "@/types/listing";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface QuickViewModalProps {
  listing: Listing | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ listing, isOpen, onClose }: QuickViewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!listing) return null;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <div className="relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Carousel */}
          <div className="relative aspect-[16/9] bg-gray-100">
            <img
              src={listing.images[currentImageIndex]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />

            {/* Navigation Arrows */}
            {listing.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
              {currentImageIndex + 1} / {listing.images.length}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h2 className="font-display text-3xl font-bold text-[#2B2B2B] mb-1">
                    {listing.title}
                  </h2>
                  <p className="text-gray-600 text-lg">{listing.location}</p>
                </div>
                {listing.isSuperhost && (
                  <Badge className="bg-[#FF5A5F] text-white">Superhost</Badge>
                )}
              </div>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-current text-[#FF5A5F]" />
                  <span className="font-semibold">{listing.rating}</span>
                  <span className="text-gray-500">({listing.reviewCount} reviews)</span>
                </div>
                <span className="text-gray-300">·</span>
                <span className="text-gray-600">{listing.propertyType}</span>
              </div>
            </div>

            {/* Property Details */}
            <div className="flex items-center gap-6 py-4 border-y border-[#E8E5E0]">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{listing.guests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{listing.bedrooms} bedrooms</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{listing.bathrooms} bathrooms</span>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="font-display text-xl font-semibold text-[#2B2B2B] mb-3">
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {listing.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing and CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-[#E8E5E0]">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-[#2B2B2B]">
                    ${listing.price}
                  </span>
                  <span className="text-gray-600">per night</span>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-[#FF5A5F] hover:bg-[#E0434E] text-white px-8"
              >
                View Full Listing
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
