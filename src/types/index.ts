export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
  successfulSurgeries: number;
  patientsServed: number;
  awards: string[];
  education: string;
  departmentId: string; // ❗ FIXED (no string name)
  designation?: string;
}

export interface Department {
  id: string;
  name: string;
  slug: string;
  icon: string;
  shortDesc: string;
  overview: string;
  detailedDesc?: string;
  services: string[];
  benefits: string[];
  doctorIds: string[]; // ❗ FIXED (no nested doctors)
  heroImages: string[];
  stats: { label: string; value: string }[];
  scopeOfTreatments?: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  departmentId: string;
  doctorId: string;
  date: string;
  time: string;
  message: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  departmentId: string;
  quote: string;
  videoUrl: string;
  thumbnail: string;
  rating: number;
}