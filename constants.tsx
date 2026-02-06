
import React from 'react';
import { 
  Droplets, 
  Flame, 
  Wrench, 
  AlertCircle, 
  Waves, 
  Zap, 
  ShieldCheck, 
  Home 
} from 'lucide-react';
import { Service, Project, TeamMember } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Emergency Repairs',
    description: '24/7 rapid response for burst pipes, severe leaks, and plumbing catastrophes.',
    icon: <AlertCircle className="w-8 h-8 text-orange-600" />,
  },
  {
    id: '2',
    title: 'Water Heaters',
    description: 'Installation and maintenance of high-efficiency tankless and traditional systems.',
    icon: <Flame className="w-8 h-8 text-orange-600" />,
  },
  {
    id: '3',
    title: 'Sewer & Drain',
    description: 'Advanced hydro-jetting and camera inspections to keep your lines flowing clear.',
    icon: <Waves className="w-8 h-8 text-orange-600" />,
  },
  {
    id: '4',
    title: 'Commercial Plumbing',
    description: 'Heavy-duty solutions for businesses, from industrial kitchens to high-rise complexes.',
    icon: <Zap className="w-8 h-8 text-orange-600" />,
  },
  {
    id: '5',
    title: 'Residential Fixtures',
    description: 'Premium installation of luxury faucets, showers, and modern smart-home fixtures.',
    icon: <Home className="w-8 h-8 text-orange-600" />,
  },
  {
    id: '6',
    title: 'Leak Detection',
    description: 'Precision electronic leak detection to prevent costly water damage and high bills.',
    icon: <Droplets className="w-8 h-8 text-orange-600" />,
  },
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'Skyline Penthouse Kitchen', category: 'Luxury Residential', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800' },
  { id: 'p2', title: 'Central Power Station Boilers', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=800' },
  { id: 'p3', title: 'The Ritz Bathroom Suite', category: 'Commercial Hospitality', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { id: 'p4', title: 'Mainline Utility Overhaul', category: 'Civil Infrastructure', image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800' },
  { id: 'p5', title: 'Whole-Estate Filtration', category: 'Water Engineering', image: 'https://images.unsplash.com/photo-1617103023188-fb6c08d8b3b4?auto=format&fit=crop&q=80&w=800' },
  { id: 'p6', title: 'Automated Pressure Matrix', category: 'Technology', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800' },
  { id: 'p7', title: 'Minimalist Copper Install', category: 'Design Focus', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800' },
  { id: 'p8', title: 'Bio-Metric Tap Systems', category: 'Smart Home', image: 'https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=800' },
  { id: 'p9', title: 'Marine Grade Piping', category: 'Industrial', image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=800' },
  { id: 'p10', title: 'Basement Sump Redesign', category: 'Emergency Prep', image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=800' },
  { id: 'p11', title: 'Outdoor Spa Flow', category: 'Luxury Leisure', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
  { id: 'p12', title: 'High-Flow Shower Wall', category: 'Luxury Residential', image: 'https://images.unsplash.com/photo-1600566752355-397921139bc0?auto=format&fit=crop&q=80&w=800' },
];

export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Cheyenne Belsito', role: 'Chief Executive', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400', isCEO: true },
  { id: 't2', name: 'Marcus Sterling', role: 'Operations Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
  { id: 't3', name: 'Sarah Jenkins', role: 'Principal Estimator', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
  { id: 't4', name: 'David Chen', role: 'Master Craftsman', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
  { id: 't5', name: 'Elena Rodriguez', role: 'Supply Chain Lead', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
  { id: 't6', name: 'James Wilson', role: 'Field Supervisor', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400' },
  { id: 't7', name: 'Michael O’Brian', role: 'Rapid Dispatch Chief', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
  { id: 't8', name: 'Lisa Varma', role: 'Client Relations', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400' },
  { id: 't9', name: 'Robert Vance', role: 'Technical Auditor', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400' },
];
