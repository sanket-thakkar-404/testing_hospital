export type EnquiryStatus = "NEW" | "READ" | "REPLIED";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  product?: string;
  message: string;
  status: EnquiryStatus;
  date: string;
}

export const dummyEnquiries: Enquiry[] = [
  {
    id: "enq-001",
    name: "KUNAL Thakkar",
    email: "sanketthakkar500@gmail.com",
    phone: "8109921203",
    product: "Infinity Diamond Bracelet",
    message: "I am interested in \"Infinity Diamond Bracelet\". Please share more details.",
    status: "READ",
    date: "2026-03-20T07:23:23.600Z",
  },
  {
    id: "enq-002",
    name: "Sanket Thakkar",
    email: "sanket@example.com",
    phone: "9876543210",
    product: "Twilight Sapphire Ring",
    message: "I am interested in \"Twilight Sapphire Ring\". Please share more details.",
    status: "READ",
    date: "2026-03-20T07:20:30.015Z",
  },
  {
    id: "enq-003",
    name: "Sanket Thakkar",
    email: "sanket@example.com",
    phone: "9876543210",
    product: "Lotus Pearl Pendant",
    message: "I am interested in \"Lotus Pearl Pendant\". Please share more details.",
    status: "READ",
    date: "2026-03-02T10:17:09.851Z",
  },
  {
    id: "enq-004",
    name: "test1",
    email: "test@example.com",
    phone: "1122334455",
    product: "Maharani Bridal Set",
    message: "I am interested in \"Maharani Bridal Set\". Please share more details.",
    status: "REPLIED",
    date: "2026-02-27T04:31:23.333Z",
  },
  {
    id: "enq-005",
    name: "dds",
    email: "dds@example.com",
    phone: "5566778899",
    product: "Infinity Diamond Bracelet",
    message: "I am interested in \"Infinity Diamond Bracelet\". Please share more details.",
    status: "READ",
    date: "2026-02-27T04:25:51.044Z",
  },
  {
    id: "enq-006",
    name: "giya Thakkar",
    email: "giya@example.com",
    phone: "7788990011",
    product: "Celestial Diamond Ring",
    message: "I am interested in \"Celestial Diamond Ring\". Please share more details.",
    status: "NEW",
    date: "2026-02-27T04:24:36.966Z",
  },
  {
    id: "enq-007",
    name: "chandan Thakkar",
    email: "chandan@example.com",
    phone: "9988776655",
    product: "Infinity Diamond Bracelet",
    message: "I am interested in \"Infinity Diamond Bracelet\". Please share more details.",
    status: "NEW",
    date: "2026-02-27T04:22:49.674Z",
  },
  {
    id: "enq-008",
    name: "krisha sahu",
    email: "krisha@example.com",
    phone: "8899776644",
    product: "Twilight Sapphire Ring",
    message: "I am interested in \"Twilight Sapphire Ring\". Please share more details.",
    status: "NEW",
    date: "2026-02-27T04:16:01.767Z",
  },
  {
    id: "enq-009",
    name: "vivek sharma",
    email: "vivek@example.com",
    phone: "7766554433",
    product: "Infinity Diamond Bracelet",
    message: "I am interested in \"Infinity Diamond Bracelet\". Please share more details.",
    status: "NEW",
    date: "2026-02-27T04:13:30.974Z",
  },
];

export interface FeedbackData {
  id: string;
  patientName: string;
  rating: number;
  message: string;
  date: string;
}

export const dummyFeedbacks: FeedbackData[] = [
  {
    id: "fb-001",
    patientName: "Rahul Verma",
    rating: 5,
    message: "Doctor explained everything clearly, Staff was polite and helpful.",
    date: "2026-04-01T09:12:00Z",
  },
  {
    id: "fb-002",
    patientName: "Sneha Patil",
    rating: 4,
    message: "Quick and smooth appointment process.",
    date: "2026-03-29T14:30:00Z",
  },
  {
    id: "fb-003",
    patientName: "Amit Kumar",
    rating: 5,
    message: "Clean and hygienic environment. Minimal waiting time.",
    date: "2026-03-25T11:45:00Z",
  },
];

export interface AppointmentData {
  id: string;
  patientName: string;
  phone: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  createdAt: string;
}

export const dummyAppointments: AppointmentData[] = [
  {
    id: "app-1",
    patientName: "Aditi Rao",
    phone: "9876543210",
    department: "Cardiology",
    doctor: "Dr. Ananya Sharma",
    date: "2026-04-10",
    time: "10:00 AM",
    createdAt: "2026-04-05T08:00:00Z",
  },
  {
    id: "app-2",
    patientName: "Rohan Das",
    phone: "8765432109",
    department: "Orthopedics",
    doctor: "Dr. Vikram Singh",
    date: "2026-04-11",
    time: "11:30 AM",
    createdAt: "2026-04-06T09:15:00Z",
  },
  {
    id: "app-3",
    patientName: "Sneha Gupta",
    phone: "7654321098",
    department: "Pediatrics",
    doctor: "Dr. Meera Patel",
    date: "2026-04-12",
    time: "02:00 PM",
    createdAt: "2026-04-06T10:30:00Z",
  },
  {
    id: "app-4",
    patientName: "Kabir Khan",
    phone: "6543210987",
    department: "Neurology",
    doctor: "Dr. Rajesh Kumar",
    date: "2026-04-14",
    time: "04:15 PM",
    createdAt: "2026-04-06T14:45:00Z",
  },
];
