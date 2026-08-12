import React, { useState } from "react";
import { useRoute, Link } from "wouter";
import { useReservation } from "../contexts/ReservationContext";
import { ArrowLeft, MapPin, Users, CheckCircle2, XCircle, Clock, ShieldAlert, Sparkles, Building2, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { TimeSlot } from "../types";

export default function RoomDetail() {
  const [, params] = useRoute("/room/:id");
  const roomId = params?.id;
  const { getRoomById, selectedDate, setSelectedDate, bookSlot } = useReservation();

  const room = getRoomById(roomId || "");

  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!room) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="h-16 w-16 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-bold font-display">Room Not Found</h2>
        <p className="text-muted-foreground text-sm max-w-md">
          The discussion room you are looking for does not exist or may have been removed.
        </p>
        <Link href="/">
          <Button>Back to Browse Rooms</Button>
        </Link>
      </div>
    );
  }

  const handleSlotClick = (slot: TimeSlot) => {
    if (slot.isBooked) {
      toast.error(`Slot ${slot.startTime} - ${slot.endTime} is already booked.`);
      return;
    }
    setSelectedSlot(slot);
    setIsModalOpen(true);
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    if (!studentName.trim() || !studentId.trim()) {
      toast.error("Please enter both your Full Name and Student ID.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const result = bookSlot(room.id, selectedSlot.id, studentName.trim(), studentId.trim());
      setIsSubmitting(false);

      if (result.success) {
        toast.success(result.message, {
          description: `Room ${room.code} reserved for ${selectedDate} (${selectedSlot.startTime} - ${selectedSlot.endTime})`,
        });
        setIsModalOpen(false);
        setSelectedSlot(null);
        setStudentName("");
        setStudentId("");
      } else {
        toast.error(result.message);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Top Bar / Back button */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="container px-4 md:px-6 py-3 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft size={16} /> Back to Rooms
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Date:</span>
            <input
              type="date"
              value={selectedDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-secondary/50 px-2.5 py-1 rounded-md text-xs font-semibold focus:outline-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 mt-6 space-y-8">
        {/* Room Header Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden shadow-md">
              <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <Badge className="bg-black/60 backdrop-blur-md text-white border-white/20 font-mono text-sm px-3 py-1">
                  {room.code}
                </Badge>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary/80 backdrop-blur-md px-2.5 py-1 rounded-full text-primary-foreground">
                    <MapPin size={13} /> Floor {room.floor}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
                    <Users size={13} /> Capacity: {room.capacity} Students
                  </span>
                </div>
                <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-display">
                  {room.name}
                </h1>
              </div>
            </div>

            <div className="space-y-4 bg-card border rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold font-display">About This Room</h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {room.description}
              </p>

              <div className="pt-4 border-t">
                <h4 className="text-sm font-semibold mb-3">Room Amenities & Equipment</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-secondary/50 border text-sm font-medium">
                      <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Check size={14} />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Time Slot Picker Sidebar */}
          <div className="space-y-6">
            <Card className="border shadow-sm sticky top-32">
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-lg">Select Time Slot</h3>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={14} /> Same-day
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Click an available slot to reserve. Booked slots are disabled with reason.
                  </p>
                </div>

                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
                  {room.slots.map((slot) => {
                    return (
                      <div
                        key={slot.id}
                        onClick={() => handleSlotClick(slot)}
                        className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${
                          slot.isBooked
                            ? "bg-muted/60 border-muted text-muted-foreground cursor-not-allowed opacity-75"
                            : "bg-card hover:border-primary hover:bg-primary/5 cursor-pointer shadow-2xs group"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                            slot.isBooked ? "bg-muted-foreground/20 text-muted-foreground" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                          }`}>
                            <Clock size={15} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold">
                              {slot.startTime} – {slot.endTime}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {slot.isBooked ? (
                                <span className="text-destructive font-medium flex items-center gap-1">
                                  <XCircle size={12} /> Booked ({slot.bookedBy || "Student"})
                                </span>
                              ) : (
                                <span className="text-emerald-600 font-medium flex items-center gap-1">
                                  <CheckCircle2 size={12} /> Available for booking
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {!slot.isBooked && (
                          <Button size="sm" variant="ghost" className="text-xs h-8 text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                            Reserve
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Reservation Confirmation Modal (Screen 3: Reserve Room) */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Confirm Room Reservation</DialogTitle>
            <DialogDescription>
              You are booking <span className="font-semibold text-foreground">{room.name} ({room.code})</span> on <span className="font-semibold text-foreground">{selectedDate}</span>.
            </DialogDescription>
          </DialogHeader>

          {selectedSlot && (
            <form onSubmit={handleConfirmReservation} className="space-y-4 pt-2">
              <div className="p-3 rounded-xl bg-secondary/50 border flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Time Slot:</span>
                <span className="font-bold font-mono text-foreground">
                  {selectedSlot.startTime} – {selectedSlot.endTime}
                </span>
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentName">Full Name</Label>
                <Input
                  id="studentName"
                  placeholder="e.g. Alex Johnson"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  placeholder="e.g. STU-10492"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>
                  Please present your student ID at the front desk when collecting the room key. Reservations are held for 10 minutes past start time.
                </span>
              </div>

              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="gap-2">
                  {isSubmitting ? "Confirming..." : "Confirm Reservation"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
