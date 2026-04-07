import { Doctor } from "@/types"
import d1 from "@/assets/Doctors/d1.jpg"
import d2 from "@/assets/Doctors/d2.jpg"
import d3 from "@/assets/Doctors/d3.jpg"
import d4 from "@/assets/Doctors/d4.jpg"
import d5 from "@/assets/Doctors/d5.jpg"
import d6 from "@/assets/Doctors/d6.jpg"
import d7 from "@/assets/Doctors/d7.jpg"
import d8 from "@/assets/Doctors/d8.jpg"
import d9 from "@/assets/Doctors/d9.jpg"
import d10 from "@/assets/Doctors/d10.jpg"
import d11 from "@/assets/Doctors/d11.jpg"
import d12 from "@/assets/Doctors/d12.jpg"


export const Doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Jaivardhan Singh",
    designation: "Director",
    specialization: "Joint Replacement Surgeon",
    experience: "20 years",
    image: d1,
    bio: "Dr. Jaiwardhan Singh is a renowned orthopedic surgeon and Director at Global Star Hospital.",
    successfulSurgeries: 8200,
    patientsServed: 22000,
    awards: ["Best Orthopedic Surgeon Raipur"],
    education: "MBBS, MS (Ortho) Fellowship in Joint Replacement Surgeries",
    departmentId: "Orthopedic & Joint Replacement Surgery"
  },
  {
    id: "d2",
    name: "Dr. Prakash Agrawal",
    designation: "Director",
    specialization: "Orthopedic and Trauma Specialist",
    experience: "18 years",
    image: d2,
    bio: "Expert in complex trauma management.",
    successfulSurgeries: 5200,
    patientsServed: 18000,
    awards: ["Excellence in Trauma Care"],
    education: "MBBS, MS (Ortho)",
    departmentId: "Complex Trauma and Emergency"
  },
  {
    id: "d3",
    name: "Dr. Nupur Khandelwal",
    specialization: "Gynecologist",
    experience: "10 years",
    image: d3,
    bio: "Dr. Nupur Khandelwal is a dedicated gynecologist providing comprehensive women's healthcare including prenatal care, delivery, and gynecological treatments.",
    successfulSurgeries: 3000,
    patientsServed: 15000,
    awards: ["Best Gynecologist Award"],
    education: "MBBS, DNB (Obs & Gyna)",
    departmentId: "Obstetrics & Gynecology"
  },
  {
    id: "d4",
    name: "Dr. Bishal Badal Mohanti",
    specialization: "General & Laparoscopic Surgeon",
    experience: "12 years",
    image: d4,
    bio: "Dr. Bishal Badal Mohanti is an expert general and laparoscopic surgeon with extensive experience in minimally invasive procedures.",
    successfulSurgeries: 4500,
    patientsServed: 13000,
    awards: ["Laparoscopic Surgery Excellence Award"],
    education: "MBBS, DNB (General Surgery)",
    departmentId: "General and Laparoscopy Surgery"
  },
  {
    id: "d5",
    name: "Dr. (Wg Cdr) Shekhar Dorle",
    specialization: "Ex. Airforce Officer",
    designation: "General Medicine Consultant",
    experience: "25 years",
    image: d5,
    bio: "Dr. Shekhar Dorle is a former Air Force Wing Commander with extensive experience in general medicine and critical care. His military medical background brings discipline and precision to 		patient care.",
    successfulSurgeries: 1500,
    patientsServed: 25000,
    awards: ["Military Medical Service Award", "Excellence in Critical Care"],
    education: "MBBS, MD (General Medicine) (AFMC Pune)",
    departmentId: "Critical Care & Anesthesiology"
  },
  {
    id: "d6",
    name: "Dr. Gaurav Kumar Malvi",
    specialization: "Consultant Urologist, Andrologist & Renal Transplant Surgeon", experience: "12 years",
    image: d6,
    bio: "Dr. Gaurav Kumar Malvi is a highly skilled urologist, andrologist, and renal transplant surgeon providing comprehensive urological care.",
    successfulSurgeries: 4000,
    patientsServed: 12000,
    awards: ["Best Urologist Award"],
    education: "MBBS, MS, M.Ch. (Urology)",
    departmentId: "Urology and Uro Surgery"
  },
  {
    id: "d7",
    name: "Dr. Abhishek Singh",
    specialization: "Critical Care Specialist",
    experience: "8 years",
    image: d7,
    bio: "Dr. Abhishek Singh is a dedicated critical care specialist with expertise in managing complex ICU cases and multi-organ failure patients.",
    successfulSurgeries: 800,
    patientsServed: 6000,
    awards: ["ICU Excellence Award"],
    education: "MBBS, MD, IDCLM",
    departmentId: "Critical Care & Anesthesiology"
  },
  {
    id: "d8",
    name: "Dr. Suresh Rajwade",
    specialization: "Anesthesiologist & Critical Care Specialist",
    experience: "15 years",
    image: d8,
    bio: "Dr. Suresh Rajwade is a senior anesthesiologist with extensive experience in providing safe anesthesia for complex surgical procedures and critical care management.",
    successfulSurgeries: 12000,
    patientsServed: 20000,
    awards: ["Anesthesiology Excellence Award"],
    education: "MD (Anesthesiology & Critical Care)",
    departmentId: "Critical Care & Anesthesiology"
  },
  {
    id: "d9",
    name: "Dr. Kritika (Kitty) Agrawal",
    specialization: "Dental Surgeon",
    designation: "RCT Specialist",
    experience: "8 years",
    image: d9,
    bio: "Dr. Kritika Agrawal is a skilled dental surgeon specializing in root canal treatments and comprehensive dental care.",
    successfulSurgeries: 5000,
    patientsServed: 15000,
    awards: ["Dental Excellence Award"],
    education: "BDS, RCT Specialist",
    departmentId: "Dental and Maxillofacial Surgery"
  },
  {
  id: "d10",
  name: "Dr. Rajeev Sharma",
  designation: "HOD - Orthopedics",
  specialization: "Senior Orthopedic Surgeon",
  experience: "22 years",
  image: d10,
  bio: "Dr. Rajeev Sharma is a highly experienced orthopedic surgeon and Head of Department with expertise in joint replacement and trauma care.",
  successfulSurgeries: 9500,
  patientsServed: 30000,
  awards: ["Lifetime Achievement Award", "Best Surgeon CG"],
  education: "MBBS, MS (Ortho), Fellowship in Joint Replacement",
  departmentId: "orthopedics",
},
{
  id: "d11",
  name: "Dr. Neha Verma",
  designation: "HOD - Gynecology",
  specialization: "Senior Gynecologist",
  experience: "18 years",
  image:d12,
  bio: "Dr. Neha Verma leads the gynecology department with extensive experience in high-risk pregnancies and women's healthcare.",
  successfulSurgeries: 6200,
  patientsServed: 25000,
  awards: ["Best Gynecologist Award"],
  education: "MBBS, DNB (Obs & Gyna)",
  departmentId: "obstetrics-gynecology",
},
{
  id: "d12",
  name: "Dr. Amit Kulkarni",
  designation: "HOD - Cardiology",
  specialization: "Interventional Cardiologist",
  experience: "20 years",
  image:d11,
  bio: "Dr. Amit Kulkarni is an expert cardiologist specializing in angioplasty and heart disease management.",
  successfulSurgeries: 7000,
  patientsServed: 27000,
  awards: ["Cardiology Excellence Award"],
  education: "MBBS, MD (Cardiology), DM",
  departmentId: "cardiology",
}
]
