import type { LucideIcon } from 'lucide-react';

export type UserRole = 'worker' | 'poster';

export type User = {
  id: string;
  name: string;
  phone?: string;
  role: UserRole;
  skills: string[];
  location: string;
  avatarUrl: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  tagline: string;
  category: string;
};

export type Gig = {
  id: string;
  title: string;
  description: string;
  category: string;
  pay: number;
  location: string;
  status: 'open' | 'in-progress' | 'completed';
  postedBy: string; // User ID
  createdAt: string;
};

export type JobCategory = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};
