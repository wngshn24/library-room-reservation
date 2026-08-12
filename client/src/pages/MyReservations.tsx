import React from "react";
import { useReservation } from "../contexts/ReservationContext";
import { Link } from "wouter";
import { Calendar, Clock, MapPin, QrCode, Trash2, ArrowRight, BookOpen, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function MyReservations() {
  const { reservations, cancelReservation } = useReservation();

  const handleCancel = (id: string, roomCode: string) => {
    cancelReservation(id);
    toast.success(`Reservation for ${roomCode} successfully cancelled.`);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 via-primary/5 to-transparent py-10 border-b">
        <div className="container px-4 md:px-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Calendar size={13} />
              <span>Front Desk Pass</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display text-foreground">
              My Active Reservations
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              Show your digital reservation pass at the library front desk to collect your room key.
            </p>
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 mt-8 space-y-6">
        {reservations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reservations.map((res) => (
              <Card key={res.id} className="border shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
                <div className="p-6 space-y-6">
                  {/* Top card header */}
                  <div className="flex items-start justify-between border-b pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="default" className="font-mono text-xs">
                          {res.roomCode}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin size={12} /> Floor {res.floor}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold font-display text-foreground">
                        {res.roomName}
                      </h3>
                    </div>

                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <QrCode size={24} />
                    </div>
                  </div>

                  {/* Reservation details */}
                  <div className="grid grid-cols-2 gap-4 bg-secondary/50 p-4 rounded-xl text-sm">
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground block flex items-center gap-1">
                        <Calendar size={13} /> Date
                      </span>
                      <span className="font-semibold">{res.date}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground block flex items-center gap-1">
                        <Clock size={13} /> Time Slot
                      </span>
                      <span className="font-semibold font-mono text-primary">
                        {res.startTime} – {res.endTime}
                      </span>
                    </div>

                    <div className="space-y-1 pt-2 border-t col-span-2 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <User size={13} /> Reserved By
                      </span>
                      <span className="font-medium text-xs">{res.studentName} ({res.studentId})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                    <ShieldCheck size={16} className="shrink-0" />
                    <span>Confirmed & Reserved. Valid for collection at Front Desk.</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 bg-secondary/30 border-t flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Booked on {new Date(res.createdAt).toLocaleDateString()}
                  </span>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm" className="gap-1.5 h-8 text-xs">
                        <Trash2 size={14} /> Cancel Reservation
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Cancel Reservation?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to cancel your booking for <span className="font-semibold text-foreground">{res.roomName} ({res.roomCode})</span> on {res.date} ({res.startTime} - {res.endTime})? This time slot will become immediately available for other students.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep Reservation</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleCancel(res.id, res.roomCode)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Yes, Cancel
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4 bg-card border rounded-2xl p-8 max-w-lg mx-auto shadow-sm">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <Calendar size={28} />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-display">No Active Reservations</h3>
              <p className="text-sm text-muted-foreground">
                You don't have any active room reservations right now. Browse available study rooms and secure your spot.
              </p>
            </div>
            <Link href="/">
              <Button className="gap-2 mt-2">
                <span>Browse Rooms Now</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
