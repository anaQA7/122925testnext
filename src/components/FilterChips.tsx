"use client";

import { useState } from "react";
import { Home, DollarSign, Wifi, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { FilterState } from "@/types/listing";

interface FilterChipsProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const propertyTypes = ["House", "Apartment", "Villa", "Cabin", "Studio"];
const amenitiesList = ["WiFi", "Kitchen", "Pool", "Parking", "Hot Tub", "Beach Access", "Gym", "Fireplace"];

export function FilterChips({ filters, onFilterChange }: FilterChipsProps) {
  const [openPopover, setOpenPopover] = useState<string | null>(null);

  const activeFilterCount = 
    filters.propertyTypes.length + 
    filters.amenities.length + 
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0);

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFilterChange({ ...filters, propertyTypes: newTypes });
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onFilterChange({ ...filters, amenities: newAmenities });
  };

  const clearFilters = () => {
    onFilterChange({
      propertyTypes: [],
      priceRange: [0, 1000],
      amenities: [],
      guests: 1,
      bedrooms: 0,
      bathrooms: 0,
    });
  };

  return (
    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-4xl px-4">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
        {/* Property Type Filter */}
        <Popover open={openPopover === "property"} onOpenChange={(open) => setOpenPopover(open ? "property" : null)}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="rounded-full bg-white hover:bg-gray-50 border-[#E8E5E0] shadow-sm whitespace-nowrap"
            >
              <Home className="w-4 h-4 mr-2" />
              Property Type
              {filters.propertyTypes.length > 0 && (
                <Badge className="ml-2 bg-[#FF5A5F] text-white rounded-full px-2 py-0 text-xs">
                  {filters.propertyTypes.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4">
            <h3 className="font-semibold text-[#2B2B2B] mb-4">Property Type</h3>
            <div className="space-y-3">
              {propertyTypes.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={filters.propertyTypes.includes(type)}
                    onCheckedChange={() => handlePropertyTypeToggle(type)}
                  />
                  <label htmlFor={type} className="text-sm font-medium leading-none cursor-pointer">
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Price Range Filter */}
        <Popover open={openPopover === "price"} onOpenChange={(open) => setOpenPopover(open ? "price" : null)}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="rounded-full bg-white hover:bg-gray-50 border-[#E8E5E0] shadow-sm whitespace-nowrap"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Price Range
              {(filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) && (
                <Badge className="ml-2 bg-[#FF5A5F] text-white rounded-full px-2 py-0 text-xs">1</Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4">
            <h3 className="font-semibold text-[#2B2B2B] mb-4">Price Range</h3>
            <div className="space-y-4">
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => onFilterChange({ ...filters, priceRange: value as [number, number] })}
                max={1000}
                step={10}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono font-medium">${filters.priceRange[0]}</span>
                <span className="text-gray-500">to</span>
                <span className="font-mono font-medium">${filters.priceRange[1]}</span>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Amenities Filter */}
        <Popover open={openPopover === "amenities"} onOpenChange={(open) => setOpenPopover(open ? "amenities" : null)}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="rounded-full bg-white hover:bg-gray-50 border-[#E8E5E0] shadow-sm whitespace-nowrap"
            >
              <Wifi className="w-4 h-4 mr-2" />
              Amenities
              {filters.amenities.length > 0 && (
                <Badge className="ml-2 bg-[#FF5A5F] text-white rounded-full px-2 py-0 text-xs">
                  {filters.amenities.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4">
            <h3 className="font-semibold text-[#2B2B2B] mb-4">Amenities</h3>
            <div className="space-y-3">
              {amenitiesList.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={filters.amenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                  />
                  <label htmlFor={amenity} className="text-sm font-medium leading-none cursor-pointer">
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Clear Filters */}
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="rounded-full text-[#FF5A5F] hover:bg-red-50"
          >
            <X className="w-4 h-4 mr-1" />
            Clear all
          </Button>
        )}
      </div>
    </div>
  );
}
