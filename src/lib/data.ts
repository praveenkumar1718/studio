import type { User, Gig, JobCategory, NavItem } from './types';
import { Wrench, Plug, Paintbrush, Hammer, HardHat, Construction, LayoutGrid, Briefcase, PlusCircle, MessageSquare, User as UserIcon } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

const getUserAvatar = (id: number) => PlaceHolderImages.find(img => img.id === `user-${id}`)?.imageUrl || `https://picsum.photos/seed/user${id}/100/100`;

export const categories: JobCategory[] = [
  { id: '1', name: 'Plumber', icon: Wrench },
  { id: '2', name: 'Electrician', icon: Plug },
  { id: '3', name: 'Painter', icon: Paintbrush },
  { id: '4', name: 'Carpenter', icon: Hammer },
  { id: '5', name: 'Handyman', icon: HardHat },
  { id: '6', name: 'General Labor', icon: Construction },
];

export const users: User[] = [
  {
    id: 'user-1', name: 'John Doe', phone: '+15551234567', role: 'worker', skills: ['Pipe fitting', 'Drain cleaning', 'Water heaters'], location: 'San Francisco, CA',
    avatarUrl: getUserAvatar(1), rating: 4.9, reviewCount: 125, isVerified: true, tagline: "Expert plumbing services at your doorstep. 10+ years of experience.", category: 'Plumber'
  },
  {
    id: 'user-2', name: 'Jane Smith', phone: '+15552345678', role: 'worker', skills: ['Wiring', 'Light fixtures', 'Panel upgrades'], location: 'Oakland, CA',
    avatarUrl: getUserAvatar(2), rating: 4.8, reviewCount: 88, isVerified: true, tagline: "Licensed electrician for residential and commercial projects.", category: 'Electrician'
  },
  {
    id: 'user-3', name: 'Mike Johnson', phone: '+15553456789', role: 'poster', skills: [], location: 'San Francisco, CA',
    avatarUrl: getUserAvatar(3), rating: 5.0, reviewCount: 12, isVerified: true, tagline: "Homeowner looking for reliable help.", category: 'General Labor'
  },
  {
    id: 'user-4', name: 'Emily White', phone: '+15554567890', role: 'worker', skills: ['Interior painting', 'Exterior painting', 'Drywall repair'], location: 'Berkeley, CA',
    avatarUrl: getUserAvatar(4), rating: 4.9, reviewCount: 95, isVerified: true, tagline: "Transforming spaces with a fresh coat of paint. Meticulous and clean.", category: 'Painter'
  },
    {
    id: 'user-5', name: 'Carlos Rodriguez', phone: '+15555678901', role: 'worker', skills: ['Framing', 'Custom furniture', 'Deck building'], location: 'San Mateo, CA',
    avatarUrl: getUserAvatar(5), rating: 4.7, reviewCount: 76, isVerified: false, tagline: "Skilled carpenter creating beautiful and functional woodwork.", category: 'Carpenter'
  },
  {
    id: 'user-6', name: 'Sarah Chen', phone: '+15556789012', role: 'poster', skills: [], location: 'Palo Alto, CA',
    avatarUrl: getUserAvatar(6), rating: 4.9, reviewCount: 5, isVerified: true, tagline: "Small business owner.", category: 'General Labor'
  },
  {
    id: 'user-7', name: 'David Lee', phone: '+15557890123', role: 'worker', skills: ['General repairs', 'Furniture assembly', 'Mounting'], location: 'San Francisco, CA',
    avatarUrl: getUserAvatar(7), rating: 4.8, reviewCount: 150, isVerified: true, tagline: "Your friendly neighborhood handyman for all odd jobs.", category: 'Handyman'
  },
  {
    id: 'user-8', name: 'Maria Garcia', phone: '+15558901234', role: 'worker', skills: ['Moving help', 'Yard work', 'Event setup'], location: 'Daly City, CA',
    avatarUrl: getUserAvatar(8), rating: 4.9, reviewCount: 210, isVerified: true, tagline: "Strong and reliable labor for any task you need.", category: 'General Labor'
  },
  {
    id: 'user-9', name: 'Tom Wilson', phone: '+15559012345', role: 'worker', skills: ['Faucet Repair', 'Toilet Installation'], location: 'San Francisco, CA',
    avatarUrl: getUserAvatar(9), rating: 4.6, reviewCount: 45, isVerified: false, tagline: "Affordable and quick plumbing solutions.", category: 'Plumber'
  },
  {
    id: 'user-10', name: 'Jessica Brown', phone: '+15550123456', role: 'worker', skills: ['Ceiling Fans', 'Outlet replacement'], location: 'South San Francisco, CA',
    avatarUrl: getUserAvatar(10), rating: 4.8, reviewCount: 62, isVerified: true, tagline: "Quick and safe electrical fixes for your home.", category: 'Electrician'
  },
];

export const gigs: Gig[] = [
  {
    id: 'gig-1', title: 'Install New Kitchen Sink', description: 'Need a professional to remove an old kitchen sink and install a new one. All parts provided.', category: 'Plumber',
    pay: 250, location: 'Mission District, SF', status: 'open', postedBy: 'user-3', createdAt: '2023-10-26T10:00:00Z'
  },
  {
    id: 'gig-2', title: 'Paint Living Room Walls', description: 'Looking for a meticulous painter for a medium-sized living room. Walls are prepped. Paint will be provided.', category: 'Painter',
    pay: 400, location: 'Palo Alto, CA', status: 'open', postedBy: 'user-6', createdAt: '2023-10-25T14:30:00Z'
  },
  {
    id: 'gig-3', title: 'Replace 5 Light Fixtures', description: 'Need to replace five old ceiling light fixtures with new LED ones. 10-foot ceilings.', category: 'Electrician',
    pay: 300, location: 'Nob Hill, SF', status: 'open', postedBy: 'user-3', createdAt: '2023-10-25T11:00:00Z'
  },
   {
    id: 'gig-4', title: 'Assemble IKEA Bookshelf', description: 'Need help assembling a large BILLY bookshelf from IKEA. Instructions and tools available.', category: 'Handyman',
    pay: 80, location: 'Berkeley, CA', status: 'open', postedBy: 'user-6', createdAt: '2023-10-24T18:00:00Z'
  },
  {
    id: 'gig-5', title: 'Build a Small Garden Shed', description: 'Looking for a carpenter to build a 6x8 garden shed from a pre-fabricated kit.', category: 'Carpenter',
    pay: 700, location: 'San Mateo, CA', status: 'open', postedBy: 'user-3', createdAt: '2023-10-23T09:00:00Z'
  },
  {
    id: 'gig-6', title: 'Help Moving on Saturday', description: 'Need two strong people to help move boxes and furniture for 4 hours this Saturday morning.', category: 'General Labor',
    pay: 120, location: 'Oakland, CA', status: 'open', postedBy: 'user-6', createdAt: '2023-10-22T16:00:00Z'
  },
];

export const navItems: NavItem[] = [
    { href: '/', label: 'Home', icon: LayoutGrid },
    { href: '/my-jobs', label: 'My Jobs', icon: Briefcase },
    { href: '/post-a-job', label: 'Post Job', icon: PlusCircle },
    { href: '/my-chats', label: 'Chats', icon: MessageSquare },
    { href: '/my-profile', label: 'Profile', icon: UserIcon },
];
