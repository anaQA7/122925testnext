"use client";

import { useState } from "react";
import { Calendar, MapPin, Users } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { SearchParams } from "@/types/listing";

interface SearchBarProps {
  searchParams: SearchParams;
  onSearchChange: (params: SearchParams) => void;
}

export function SearchBar({ searchParams, onSearchChange }: SearchBarProps) {
  const [open, setOpen] = useState<"location" | "dates" | "guests" | null>(
    null,
  );

  const handleGuestChange = (change: number) => {
    const newGuests = Math.max(1, searchParams.guests + change);
    onSearchChange({ ...searchParams, guests: newGuests });
  };

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
      <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-full px-6 py-3 flex items-center gap-4 border border-[#E8E5E0]">
        {/* Location Input */}
        <Popover
          open={open === "location"}
          onOpenChange={(isOpen) => setOpen(isOpen ? "location" : null)}
        >
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors">
              <MapPin className="w-5 h-5 text-[#FF5A5F]" />
              <div className="text-left">
                <div className="text-xs font-medium text-gray-500">Where</div>
                <div className="text-[15px] font-medium text-[#2B2B2B]">
                  {searchParams.location || "Search destinations"}
                </div>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4">
            <input
              type="text"
              placeholder="Search destinations"
              value={searchParams.location}
              onChange={(e) =>
                onSearchChange({ ...searchParams, location: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]"
            />
          </PopoverContent>
        </Popover>

        <div className="w-px h-8 bg-[#E8E5E0]" />

        {/* Date Picker */}
        <Popover
          open={open === "dates"}
          onOpenChange={(isOpen) => setOpen(isOpen ? "dates" : null)}
        >
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors">
              <Calendar className="w-5 h-5 text-[#FF5A5F]" />
              <div className="text-left">
                <div className="text-xs font-medium text-gray-500">When</div>
                <div className="text-[15px] font-medium text-[#2B2B2B]">
                  {searchParams.checkIn && searchParams.checkOut
                    ? `${format(searchParams.checkIn, "MMM d")} - ${format(searchParams.checkOut, "MMM d")}`
                    : "Add dates"}
                </div>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Check-in
                </label>
                <CalendarComponent
                  mode="single"
                  selected={searchParams.checkIn || undefined}
                  onSelect={(date) =>
                    onSearchChange({ ...searchParams, checkIn: date || null })
                  }
                  disabled={(date) => date < new Date()}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Check-out
                </label>
                <CalendarComponent
                  mode="single"
                  selected={searchParams.checkOut || undefined}
                  onSelect={(date) =>
                    onSearchChange({ ...searchParams, checkOut: date || null })
                  }
                  disabled={(date) =>
                    date < (searchParams.checkIn || new Date())
                  }
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <div className="w-px h-8 bg-[#E8E5E0]" />

        {/* Guest Selector */}
        <Popover
          open={open === "guests"}
          onOpenChange={(isOpen) => setOpen(isOpen ? "guests" : null)}
        >
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors">
              <Users className="w-5 h-5 text-[#FF5A5F]" />
              <div className="text-left">
                <div className="text-xs font-medium text-gray-500">Who</div>
                <div className="text-[15px] font-medium text-[#2B2B2B]">
                  {searchParams.guests}{" "}
                  {searchParams.guests === 1 ? "guest" : "guests"}
                </div>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-[#2B2B2B]">Guests</div>
                <div className="text-sm text-gray-500">Ages 13 or above</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => handleGuestChange(-1)}
                  disabled={searchParams.guests <= 1}
                >
                  -
                </Button>
                <span className="w-8 text-center font-medium">
                  {searchParams.guests}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => handleGuestChange(1)}
                >
                  +
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button
          className="ml-2 bg-[#FF5A5F] hover:bg-[#E0434E] text-white rounded-full px-6"
          variant={"outline"}
        >
          Search
        </Button>
      </div>
    </div>
  );
}
