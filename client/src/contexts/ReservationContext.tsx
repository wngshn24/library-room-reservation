import React, { createContext, useContext, useState, useEffect } from "react";
import { Room, Reservation, TimeSlot } from "../types";
import { MOCK_ROOMS } from "../data/mockRooms";

interface ReservationContextType {
  rooms: Room[];
  reservations: Reservation[];
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  bookSlot: (roomId: string, slotId: string, studentName: string, studentId: string) => { success: boolean; message: string };
  cancelReservation: (reservationId: string) => void;
  getRoomById: (id: string) => Room | undefined;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export const ReservationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem("lib_rooms_v1");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return MOCK_ROOMS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem("lib_reservations_v1");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: "res-initial-1",
        roomId: "room-101",
        roomCode: "L1-101",
        roomName: "Quiet Study Hub",
        floor: 1,
        date: new Date().toISOString().split("T")[0],
        startTime: "11:00",
        endTime: "12:00",
        slotId: "slot-11:00-12:00",
        studentName: "Alex Chen",
        studentId: "STU-88231",
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ];
  });

  const [selectedDate, setSelectedDate] = useState<string>(() => {
    return new Date().toISOString().split("T")[0];
  });

  useEffect(() => {
    localStorage.setItem("lib_rooms_v1", JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem("lib_reservations_v1", JSON.stringify(reservations));
  }, [reservations]);

  const bookSlot = (roomId: string, slotId: string, studentName: string, studentId: string) => {
    let success = false;
    let message = "";

    setRooms((prevRooms) => {
      return prevRooms.map((room) => {
        if (room.id !== roomId) return room;

        const targetSlot = room.slots.find((s) => s.id === slotId);
        if (!targetSlot) {
          message = "Selected time slot does not exist.";
          return room;
        }

        if (targetSlot.isBooked) {
          message = "This slot has already been booked by another student.";
          return room;
        }

        success = true;
        message = "Room successfully reserved!";

        const updatedSlots = room.slots.map((s) =>
          s.id === slotId ? { ...s, isBooked: true, bookedBy: studentName } : s
        );

        const isAllBooked = updatedSlots.every((s) => s.isBooked);

        const newReservation: Reservation = {
          id: `res-${Date.now()}`,
          roomId: room.id,
          roomCode: room.code,
          roomName: room.name,
          floor: room.floor,
          date: selectedDate,
          startTime: targetSlot.startTime,
          endTime: targetSlot.endTime,
          slotId: targetSlot.id,
          studentName,
          studentId,
          createdAt: new Date().toISOString(),
        };

        setReservations((prevRes) => [newReservation, ...prevRes]);

        return {
          ...room,
          slots: updatedSlots,
          isFullyBooked: isAllBooked,
        };
      });
    });

    return { success, message };
  };

  const cancelReservation = (reservationId: string) => {
    const targetRes = reservations.find((r) => r.id === reservationId);
    if (!targetRes) return;

    setReservations((prev) => prev.filter((r) => r.id !== reservationId));

    setRooms((prevRooms) => {
      return prevRooms.map((room) => {
        if (room.id !== targetRes.roomId) return room;

        const updatedSlots = room.slots.map((s) =>
          s.id === targetRes.slotId ? { ...s, isBooked: false, bookedBy: undefined } : s
        );

        return {
          ...room,
          slots: updatedSlots,
          isFullyBooked: false,
        };
      });
    });
  };

  const getRoomById = (id: string) => {
    return rooms.find((r) => r.id === id);
  };

  return (
    <ReservationContext.Provider
      value={{
        rooms,
        reservations,
        selectedDate,
        setSelectedDate,
        bookSlot,
        cancelReservation,
        getRoomById,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservation = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error("useReservation must be used within a ReservationProvider");
  }
  return context;
};
