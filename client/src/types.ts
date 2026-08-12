export interface TimeSlot {
  id: string;
  startTime: string; // e.g. "09:00"
  endTime: string;   // e.g. "10:00"
  isBooked: boolean;
  bookedBy?: string; // student name if booked
}

export interface Room {
  id: string;
  code: string;
  name: string;
  floor: number;
  capacity: number;
  amenities: string[];
  description: string;
  image: string;
  slots: TimeSlot[];
  isFullyBooked: boolean;
}

export interface Reservation {
  id: string;
  roomId: string;
  roomCode: string;
  roomName: string;
  floor: number;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  slotId: string;
  studentName: string;
  studentId: string;
  createdAt: string;
}
