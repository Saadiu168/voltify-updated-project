export interface Worker {
  id: string;
  name: string;
  skill: string;
  rating: number;
  reviews: number;
  location: string;
  image: string;
  bio: string;
  price: string;
  phone?: string;
  isPrime?: boolean;
  isVerified?: boolean;
  completedJobs?: number;
}

export const workers: Worker[] = [
  {
    id: "1",
    name: "Ahmed Khan",
    skill: "Electrician",
    rating: 4.8,
    reviews: 124,
    location: "Gulshan-e-Iqbal, Karachi",
    image: "https://picsum.photos/seed/worker1/400/400",
    bio: "Certified electrician with 10+ years of experience in residential and commercial wiring.",
    price: "Rs. 500/hr",
    phone: "+923001234567",
    isPrime: true,
    isVerified: true,
    completedJobs: 450
  },
  {
    id: "2",
    name: "Sajid Ali",
    skill: "Plumber",
    rating: 4.5,
    reviews: 89,
    location: "DHA Phase 6, Karachi",
    image: "https://picsum.photos/seed/worker2/400/400",
    bio: "Expert in fixing leakages, pipe installations, and bathroom fittings.",
    price: "Rs. 400/hr",
    phone: "+923007654321",
    isVerified: true,
    completedJobs: 210
  },
  {
    id: "3",
    name: "Zeeshan Ahmed",
    skill: "AC Technician",
    rating: 4.9,
    reviews: 210,
    location: "North Nazimabad, Karachi",
    image: "https://picsum.photos/seed/worker3/400/400",
    bio: "Specialist in AC repair, gas filling, and seasonal maintenance.",
    price: "Rs. 800/hr",
    phone: "+923001122334",
    isPrime: true,
    isVerified: true,
    completedJobs: 620
  },
  {
    id: "4",
    name: "Bilal Raza",
    skill: "Electrician",
    rating: 4.7,
    reviews: 56,
    location: "Bahria Town, Karachi",
    image: "https://picsum.photos/seed/worker4/400/400",
    bio: "Reliable electrician for home appliances and circuit repairs.",
    price: "Rs. 450/hr",
    phone: "+923004455667",
    isVerified: true,
    completedJobs: 130
  }
];

export const categories = [
  { id: "electrician", name: "Electrician", icon: "Zap" },
  { id: "plumber", name: "Plumber", icon: "Droplets" },
  { id: "ac", name: "AC Repair", icon: "Wind" },
  { id: "carpenter", name: "Carpenter", icon: "Hammer" },
  { id: "painter", name: "Painter", icon: "Paintbrush" }
];

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export const mockChats = [
  {
    id: "chat1",
    workerId: "1",
    messages: [
      { id: "m1", senderId: "user", text: "Hi Ahmed, are you available for a quick wiring check?", timestamp: "10:00 AM" },
      { id: "m2", senderId: "1", text: "Yes, I can come by in an hour. What's the issue?", timestamp: "10:05 AM" },
      { id: "m3", senderId: "user", text: "One of the sockets in the kitchen is sparking.", timestamp: "10:06 AM" }
    ]
  }
];

export const mockJobs = [
  { id: "j1", workerId: "1", service: "Wiring Check", status: "In Progress", date: "Oct 24, 2023" },
  { id: "j2", workerId: "3", service: "AC Servicing", status: "Completed", date: "Oct 20, 2023" },
  { id: "j3", workerId: "2", service: "Pipe Leakage", status: "Pending", date: "Oct 25, 2023" }
];
