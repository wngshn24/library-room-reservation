import React, { useState, useMemo } from "react";
import { useReservation } from "../contexts/ReservationContext";
import { Link } from "wouter";
import { Search, MapPin, Users, Wifi, Monitor, CheckCircle2, XCircle, Calendar, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BrowseRooms() {
  const { rooms, selectedDate, setSelectedDate } = useReservation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFloor, setSelectedFloor] = useState<string>("all");
  const [selectedAmenity, setSelectedAmenity] = useState<string>("all");

  // Extract all unique amenities
  const allAmenities = useMemo(() => {
    const set = new Set<string>();
    rooms.forEach((r) => r.amenities.forEach((a) => set.add(a)));
    return Array.from(set);
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesSearch =
        room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFloor = selectedFloor === "all" || room.floor.toString() === selectedFloor;
      const matchesAmenity = selectedAmenity === "all" || room.amenities.includes(selectedAmenity);

      return matchesSearch && matchesFloor && matchesAmenity;
    });
  }, [rooms, searchQuery, selectedFloor, selectedAmenity]);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-b from-primary/10 via-primary/5 to-transparent py-10 md:py-14 border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles size={13} />
                <span>Live Campus Availability</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display text-foreground">
                Discussion Room Reservation
              </h1>
              <p className="text-muted-foreground text-sm md:text-base max-w-xl">
                Check real-time room availability, pick your time slot, and secure your study space instantly before walking to the library.
              </p>
            </div>

            {/* Date Selector Card */}
            <div className="bg-card border shadow-sm rounded-xl p-4 flex items-center gap-4 self-start md:self-auto">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Calendar size={20} />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block">Reservation Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-transparent font-semibold text-sm focus:outline-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 mt-8 space-y-6">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              placeholder="Search by room name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Floor Filter */}
            <Tabs value={selectedFloor} onValueChange={setSelectedFloor} className="w-full md:w-auto">
              <TabsList className="grid grid-cols-4 md:flex h-9">
                <TabsTrigger value="all" className="text-xs">All Floors</TabsTrigger>
                <TabsTrigger value="1" className="text-xs">Floor 1</TabsTrigger>
                <TabsTrigger value="2" className="text-xs">Floor 2</TabsTrigger>
                <TabsTrigger value="3" className="text-xs">Floor 3</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Amenity Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedAmenity("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors shrink-0 ${
              selectedAmenity === "all"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All Amenities
          </button>
          {allAmenities.map((amenity) => (
            <button
              key={amenity}
              onClick={() => setSelectedAmenity(amenity)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors shrink-0 ${
                selectedAmenity === amenity
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {amenity}
            </button>
          ))}
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => {
            const availableCount = room.slots.filter((s) => !s.isBooked).length;
            const totalCount = room.slots.length;
            const isFull = availableCount === 0 || room.isFullyBooked;

            return (
              <Card key={room.id} className="overflow-hidden border group hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-muted">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      {isFull ? (
                        <Badge variant="destructive" className="flex items-center gap-1.5 font-semibold shadow-md">
                          <XCircle size={14} /> Fully Booked
                        </Badge>
                      ) : (
                        <Badge variant="default" className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 font-semibold shadow-md">
                          <CheckCircle2 size={14} className="animate-pulse" /> {availableCount} Slots Open
                        </Badge>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-xs font-bold uppercase tracking-wider bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md">
                        {room.code}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5 space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                          {room.name}
                        </h3>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin size={13} /> Floor {room.floor}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {room.description}
                      </p>
                    </div>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t">
                      <span className="flex items-center gap-1">
                        <Users size={14} /> Capacity: {room.capacity}
                      </span>
                      <span className="flex items-center gap-1">
                        <ShieldCheck size={14} /> Instant Booking
                      </span>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-[11px] font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <div className="p-5 pt-0">
                  <Link href={`/room/${room.id}`}>
                    <Button className="w-full group-hover:bg-primary transition-colors flex items-center justify-center gap-2">
                      <span>View Slots & Reserve</span>
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-16 space-y-3 bg-card border rounded-xl p-8">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <Search size={24} />
            </div>
            <h3 className="text-lg font-bold font-display">No rooms found</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              We couldn't find any rooms matching your search or filter criteria. Try adjusting your search.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedFloor("all");
                setSelectedAmenity("all");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
