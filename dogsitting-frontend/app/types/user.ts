// Define the possible user roles
export type UserRole = 'owner' | 'sitter';

// Basic user interface
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// Extended interface for Dog Owners
export interface DogOwner extends User {
  role: 'owner';
  dogs?: Dog[];
  bookings?: Booking[];
}

// Extended interface for Dog Sitters
export interface DogSitter extends User {
  role: 'sitter';
  bio?: string;
  experience?: string;
  availability?: Availability[];
  ratings?: Rating[];
  bookings?: Booking[];
}

// Supporting interfaces
interface Dog {
  id: string;
  name: string;
  breed: string;
  age: number;
  size: 'small' | 'medium' | 'large';
  specialNeeds?: string;
}

interface Booking {
  id: string;
  ownerId: string;
  sitterId: string;
  dogId: string;
  startDate: Date;
  endDate: Date;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
}

interface Availability {
  id: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string;
  endTime: string;
}

interface Rating {
  id: string;
  rating: number; // 1-5
  comment?: string;
  fromUserId: string;
  createdAt: Date;
} 