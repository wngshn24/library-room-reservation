import { Room, TimeSlot } from "../types";

const generateTimeSlots = (bookedSlotIds: string[] = []): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 8; hour < 20; hour++) {
    const start = hour.toString().padStart(2, '0') + ":00";
    const end = (hour + 1).toString().padStart(2, '0') + ":00";
    const id = `slot-${start}-${end}`;
    slots.push({
      id,
      startTime: start,
      endTime: end,
      isBooked: bookedSlotIds.includes(id),
      bookedBy: bookedSlotIds.includes(id) ? "Anonymous Student" : undefined,
    });
  }
  return slots;
};

export const MOCK_ROOMS: Room[] = [
  {
    id: "room-101",
    code: "L1-101",
    name: "Quiet Study Hub",
    floor: 1,
    capacity: 4,
    amenities: ["Whiteboard", "TV Display", "Power Outlets"],
    description: "A bright and airy space perfect for small group study and focused collaboration.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots(["slot-09:00-10:00", "slot-10:00-11:00"]),
    isFullyBooked: false,
  },
  {
    id: "room-102",
    code: "L1-102",
    name: "Innovation Pod",
    floor: 1,
    capacity: 6,
    amenities: ["Whiteboard", "Projector", "Video Conferencing"],
    description: "Equipped with high-tech presentation tools for teams working on innovative projects.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots(["slot-08:00-09:00", "slot-09:00-10:00", "slot-10:00-11:00", "slot-11:00-12:00", "slot-12:00-13:00", "slot-13:00-14:00", "slot-14:00-15:00", "slot-15:00-16:00", "slot-16:00-17:00", "slot-17:00-18:00", "slot-18:00-19:00", "slot-19:00-20:00"]),
    isFullyBooked: true,
  },
  {
    id: "room-201",
    code: "L2-201",
    name: "Collaborative Booth",
    floor: 2,
    capacity: 3,
    amenities: ["Whiteboard", "Power Outlets"],
    description: "A cozy booth designed for intimate brainstorming and quick team huddles.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots(["slot-14:00-15:00"]),
    isFullyBooked: false,
  },
  {
    id: "room-202",
    code: "L2-202",
    name: "Mastermind Suite",
    floor: 2,
    capacity: 8,
    amenities: ["Whiteboard", "Smart Screen", "Conference Phone"],
    description: "The largest discussion room available, ideal for formal meetings and large group workshops.",
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots([]),
    isFullyBooked: false,
  },
  {
    id: "room-301",
    code: "L3-301",
    name: "Silent Research Den",
    floor: 3,
    capacity: 2,
    amenities: ["Dual Monitors", "Power Outlets"],
    description: "Strictly for high-focus research work. Minimum noise, maximum productivity.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots(["slot-09:00-10:00", "slot-15:00-16:00"]),
    isFullyBooked: false,
  },
  {
    id: "room-302",
    code: "L3-302",
    name: "Media Production Room",
    floor: 3,
    capacity: 5,
    amenities: ["Green Screen", "Podcast Mics", "Editing PC"],
    description: "Specialized space for content creation, recording, and media editing.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
    slots: generateTimeSlots(generateTimeSlots().map(s => s.id)), // All slots booked
    isFullyBooked: true,
  },
];
