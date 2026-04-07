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
  department: string;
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
  doctors: Doctor[];
  heroImages: string[];
  stats: { label: string; value: string }[];
  scopeOfTreatments?: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  message: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  department: string;
  quote: string;
  videoUrl: string;
  thumbnail: string;
  rating: number;
}


// export const Doctors: Doctor[] = [
// { 
//         id: "d1", 
//         name: "Dr. Jaivardhan Singh", 
//         designation: "Director", 
//         specialization: "Joint Replacement Surgeon", 
//         experience: "20 years", 
//         image: "https://globalstarhospital.com/images/team/drjaiwardhan.jpg", 
//         bio: "Dr. Jaiwardhan Singh is a renowned orthopedic surgeon and Director at Global Star Hospital.", 
//         successfulSurgeries: 8200, 
//         patientsServed: 22000, 
//         awards: ["Best Orthopedic Surgeon Raipur"], 
//         education: "MBBS, MS (Ortho) Fellowship in Joint Replacement Surgeries", 
//         department: "Orthopedic & Joint Replacement Surgery" 
// },
// {   
//         id: "d2", 
//         name: "Dr. Prakash Agrawal", 
//         designation: "Director", 
//         specialization: "Orthopedic and Trauma Specialist", 
//         experience: "18 years", 
//         image: "https://globalstarhospital.com/images/team/drprakash.jpg", 
//         bio: "Expert in complex trauma management.", 
//         successfulSurgeries: 5200, 
//         patientsServed: 18000, 
//         awards: ["Excellence in Trauma Care"], 
//         education: "MBBS, MS (Ortho)", department: "Complex Trauma and Emergency" 
// },
// { 
//         id: "d3", 
//         name: "Dr. Nupur Khandelwal", 
//         specialization: "Gynecologist", 
//         experience: "10 years", 
//         image: "https://globalstarhospital.com/images/team/drnupur.jpg",
//         bio: "Dr. Nupur Khandelwal is a dedicated gynecologist providing comprehensive women's healthcare including prenatal care, delivery, and gynecological treatments.", 
//         successfulSurgeries: 3000, 
//         patientsServed: 15000, 
//         awards: ["Best Gynecologist Award"], 			
//         education: "MBBS, DNB (Obs & Gyna)", 
//         department: "Obstetrics & Gynecology" 
// },
// { 
//         id: "d4", 
//         name: "Dr. Bishal Badal Mohanti", 
//         specialization: "General & Laparoscopic Surgeon", 
//         experience: "12 years", 
//         image: "https://globalstarhospital.com/images/team/drbishal.jpg", 
//         bio: "Dr. Bishal Badal Mohanti is an expert general and laparoscopic surgeon with extensive experience in minimally invasive procedures.", 
//         successfulSurgeries: 4500, 
//         patientsServed: 13000, 
//         awards: ["Laparoscopic Surgery Excellence Award"], 
//         education: "MBBS, DNB (General Surgery)", 
//         department: "General and Laparoscopy Surgery" 
// },
// { 
//         id: "d5", 
//         name: "Dr. (Wg Cdr) Shekhar Dorle", 
//         specialization: "Ex. Airforce Officer", 
//         designation: "General Medicine Consultant", 
//         experience: "25 years", 
//         image: "https://globalstarhospital.com/images/team/drshekhar.jpg", bio: "Dr. Shekhar Dorle is a former Air Force Wing Commander with extensive experience in general medicine and critical care. His military medical background brings discipline and precision to 		patient care.", 
//         successfulSurgeries: 1500, 
//         patientsServed: 25000, 
//         awards: ["Military Medical Service Award", "Excellence in Critical Care"], 
//         education: "MBBS, MD (General Medicine) (AFMC Pune)", 
//         department: "Critical Care & Anesthesiology"
//   },
//   { 
//         id: "d6", 
//         name: "Dr. Gaurav Kumar Malvi", 
//         specialization: "Consultant Urologist, Andrologist & Renal Transplant Surgeon", experience: "12 years", 
//         image: "https://globalstarhospital.com/images/team/drgaurav.jpg", 
//         bio: "Dr. Gaurav Kumar Malvi is a highly skilled urologist, andrologist, and renal transplant surgeon providing comprehensive urological care.", 
//         successfulSurgeries: 4000, 
//         patientsServed: 12000, 
//         awards: ["Best Urologist Award"], 
//         education: "MBBS, MS, M.Ch. (Urology)", department: "Urology and Uro Surgery" 
// },
// { 
//         id: "d7",
//        name: "Dr. Amit Shukla", 
//        specialization: "Neuro Surgeon", 
//        experience: "10 years", 
//        image: "https://globalstarhospital.com/images/team/dramit.jpg",
//       bio: "Dr. Amit Shukla is a skilled neurosurgeon specializing in brain and spine surgeries with expertise in minimally invasive neurosurgical techniques.", successfulSurgeries: 2500, 
//       patientsServed: 8000,
//       awards: ["Neurosurgery Excellence Award"], 
//       education: "MBBS, DrNB (Neurosurgery)", 
//       department: "Neuro Surgery and Spine Surgery"
//  },
//  { 
//         id: "d8", 
//         name: "Dr. Abhishek Singh", 
//         specialization: "Critical Care Specialist", 
//         experience: "8 years",
//         image: "https://globalstarhospital.com/images/team/drabhishek.jpg", 
//         bio: "Dr. Abhishek Singh is a dedicated critical care specialist with expertise in managing complex ICU cases and multi-organ failure patients.", 
//         successfulSurgeries: 800, 
//         patientsServed: 6000, 
//         awards: ["ICU Excellence Award"], 
//         education: "MBBS, MD, IDCLM", 
//         department: "Critical Care & Anesthesiology" 
//  },
//  {
// 	      id: "d9", 
//         name: "Dr. Suresh Rajwade", 
//         specialization: "Anesthesiologist & Critical Care Specialist", 
//         experience: "15 years", 
//         image: "https://globalstarhospital.com/images/team/drsuresh.jpg", 
//         bio: "Dr. Suresh Rajwade is a senior anesthesiologist with extensive experience in providing safe anesthesia for complex surgical procedures and critical care management.", 
//         successfulSurgeries: 12000, 
//         patientsServed: 20000, 
//         awards: ["Anesthesiology Excellence Award"], 
//         education: "MD (Anesthesiology & Critical Care)", 
//         department: "Critical Care & Anesthesiology" 
// },
// { 
//         id: "d10", 
//         name: "Dr. Kritika (Kitty) Agrawal", 
//         specialization: "Dental Surgeon", 
//         designation: "RCT Specialist", 
//         experience: "8 years", 
//         image: "https://globalstarhospital.com/images/team/drkritika.jpg", 
//         bio: "Dr. Kritika Agrawal is a skilled dental surgeon specializing in root canal treatments and comprehensive dental care.", 
//         successfulSurgeries: 5000, 
//         patientsServed: 15000, 
//         awards: ["Dental Excellence Award"], 
//         education: "BDS, RCT Specialist", 
//         department: "Dental and Maxillofacial Surgery" 
// },

// ]


export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Kumar",
    treatment: "Joint Replacement Surgery",
    department: "Orthopedics",
    quote: "Global Star Hospital saved my life. The orthopedic team was exceptional — from diagnosis to recovery, every step was handled with care and precision. I'm grateful beyond words.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "",
    rating: 5,
  },
  {
    id: "t2",
    name: "Anita Sharma",
    treatment: "Knee Replacement",
    department: "Orthopedics",
    quote: "After years of knee pain, Dr. Jaiwardhan performed my knee replacement. Within weeks I was walking again. The physiotherapy team was incredibly supportive.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "",
    rating: 5,
  },
  {
    id: "t3",
    name: "Mohammed Ali",
    treatment: "Neuro Surgery",
    department: "Neuro Surgery",
    quote: "I was diagnosed with a spinal condition and was terrified. The neurosurgery team at Global Star explained everything clearly and the surgery was a complete success.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "",
    rating: 5,
  },
  {
    id: "t4",
    name: "Priya Patel",
    treatment: "Laparoscopic Surgery",
    department: "General Surgery",
    quote: "I needed gallbladder surgery and was nervous about recovery time. Dr. Bishal used minimally invasive techniques — I was back to work in just 5 days!",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "",
    rating: 5,
  },
  {
    id: "t5",
    name: "Suresh Reddy",
    treatment: "Urology Treatment",
    department: "Urology",
    quote: "Dr. Gaurav Kumar Malvi is an excellent urologist. His expertise and patient-centric approach made my treatment smooth and comfortable. Highly recommended!",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "",
    rating: 5,
  },
];

export const departments: Department[] = [
  {
    id: "1",
    name: "Orthopedic & Joint Replacement Surgery",
    slug: "orthopedics",
    icon: "Bone",
    shortDesc: "State-of-the-art orthopedic & joint replacement center for advanced musculoskeletal care.",
    overview: "Your premier destination for advanced orthopedic care in Raipur. Our state-of-the-art orthopedic center is dedicated to providing comprehensive solutions for musculoskeletal health, ensuring a higher standard of treatment and a path to a pain-free life.",
    detailedDesc: "We understand the unique demands of patients seeking relief from bone and joint problems. Whether you need a total joint replacement, fracture care, or sports injury treatment, our team of experienced orthopedic surgeons provides personalized care using the latest surgical techniques and rehabilitation protocols.",
    services: ["Joint Replacement Surgery", "Arthroscopy", "Fracture Care", "Sports Medicine", "Spine Surgery", "Physical Therapy & Rehabilitation"],
    benefits: ["Expert Orthopedic Specialists", "Cutting-Edge Technology", "Comprehensive Orthopedic Services", "Minimally Invasive Procedures", "Patient-Centric Orthopedic Care"],
    heroImages: [],
    stats: [
      { label: "Joint Replacements", value: "12,000+" },
      { label: "Orthopedic Surgeons", value: "4" },
      { label: "Sports Injuries Treated", value: "20,000+" },
      { label: "Success Rate", value: "99%" },
    ],
    scopeOfTreatments: ["Routine and medical care", "Injury Assessment", "Arthroscopic Surgery", "Sports Rehabilitation"],
    doctors: [
      { id: "d1", 
        name: "Dr. Jaivardhan Singh", 
        designation: "Director",
        specialization: "Joint Replacement Surgeon", 
        experience: "20 years", 
        image: "https://globalstarhospital.com/images/team/drjaiwardhan.jpg", 
        bio: "Dr. Jaiwardhan Singh is a renowned orthopedic surgeon and Director at Global Star Hospital. With fellowship in Joint Replacement Surgeries, he has performed over 8,000 successful joint replacements using advanced robotic-assisted techniques.", successfulSurgeries: 8200, 
        patientsServed: 22000, 
        awards: ["Best Orthopedic Surgeon Raipur", "Joint Replacement Excellence Award"], education: "MBBS, MS (Ortho) Fellowship in Joint Replacement Surgeries", 
        department: "Orthopedic & Joint Replacement Surgery" },

      { id: "d2", 
        name: "Dr. Prakash Agrawal", 
        designation: "Director", 
        specialization: "Orthopedic and Trauma Specialist", 
        experience: "18 years", 
        image: "https://globalstarhospital.com/images/team/drprakash.jpg", 
        bio: "Dr. Prakash Agrawal is a Director and expert orthopedic surgeon specializing in trauma and complex fracture management. He brings years of experience in treating musculoskeletal injuries.", 
        successfulSurgeries: 5200, 
        patientsServed: 18000, 
        awards: ["Excellence in Trauma Care", "Best Orthopedic Surgeon CG"], 
        education: "MBBS, MS (Ortho)",
        department: "Orthopedic & Joint Replacement Surgery" 
      },
    ],
  },
  {
    id: "2",
    name: "Sport Injury and Arthroscopy",
    slug: "sport-injury",
    icon: "Activity",
    shortDesc: "Specialized sports injury treatment and arthroscopic procedures.",
    overview: "We understand the unique demands of athletes and enthusiasts, offering specialized Sport Injury and Arthroscopy services to help you overcome challenges, achieve peak performance, and get back in the game.",
    detailedDesc: "Sports injuries can be both physically and emotionally challenging. Whether you're a professional athlete or someone passionate about sports and fitness, injuries can disrupt your routine and impact your overall well-being. At Global Star Hospital, Raipur, we recognize the importance of a comprehensive approach to sports-related injuries and orthopedic conditions.\n\nArthroscopy has revolutionized the field of orthopedics, particularly in the realm of sports injuries. This minimally invasive technique allows our surgeons to visualize, diagnose, and treat joint conditions with unparalleled precision. The benefits of arthroscopy include smaller incisions, reduced postoperative pain, faster recovery times, and minimal scarring – factors crucial for athletes eager to return to their activities promptly.",
    services: ["ACL Reconstruction", "Meniscus Repair", "Shoulder Arthroscopy", "Rotator Cuff Repair", "Ligament Reconstruction", "Sports Rehabilitation"],
    benefits: ["Minimally Invasive Techniques", "Faster Recovery Times", "Expert Sports Medicine Team", "Advanced Arthroscopic Equipment"],
    heroImages: [],
    stats: [
      { label: "Arthroscopic Surgeries", value: "5,000+" },
      { label: "Athletes Treated", value: "8,000+" },
      { label: "Recovery Rate", value: "97%" },
      { label: "Years of Excellence", value: "15+" },
    ],
    scopeOfTreatments: ["Routine and medical care", "Injury Assessment", "Arthroscopic Surgery", "Sports Rehabilitation"],
    doctors: [
      { 
        id: "d1", 
        name: "Dr. Jaivardhan Singh", 
        designation: "Director", 
        specialization: "Joint Replacement Surgeon", 
        experience: "20 years", 
        image: "https://globalstarhospital.com/images/team/drjaiwardhan.jpg", 
        bio: "Dr. Jaiwardhan Singh is a renowned orthopedic surgeon and Director at Global Star Hospital.", 
        successfulSurgeries: 8200, 
        patientsServed: 22000, 
        awards: ["Best Orthopedic Surgeon Raipur"], 
        education: "MBBS, MS (Ortho) Fellowship in Joint Replacement Surgeries", 
        department: "Orthopedic & Joint Replacement Surgery" },
    ],
  },
  {
    id: "3",
    name: "Complex Trauma and Emergency",
    slug: "trauma-emergency",
    icon: "Siren",
    shortDesc: "24/7 emergency care and complex trauma management.",
    overview: "Our Complex Trauma and Emergency department provides round-the-clock emergency medical care with a team of experienced trauma surgeons and critical care specialists ready to handle any emergency situation.",
    services: ["24/7 Emergency Care", "Trauma Surgery", "Critical Care Management", "Accident & Emergency", "Fracture Fixation", "Emergency Stabilization"],
    benefits: ["24/7 Availability", "Rapid Response Team", "Advanced Trauma Equipment", "ICU Backup"],
    heroImages: [],
    stats: [
      { label: "Emergency Cases", value: "15,000+" },
      { label: "Trauma Surgeries", value: "5,000+" },
      { label: "Response Time", value: "<10 min" },
      { label: "Survival Rate", value: "98%" },
    ],
    doctors: [
      { id: "d2", 
        name: "Dr. Prakash Agrawal", 
        designation: "Director", 
        specialization: "Orthopedic and Trauma Specialist", 
        experience: "18 years", 
        image: "https://globalstarhospital.com/images/team/drprakash.jpg", 
        bio: "Expert in complex trauma management.", 
        successfulSurgeries: 5200, 
        patientsServed: 18000, 
        awards: ["Excellence in Trauma Care"], 
        education: "MBBS, MS (Ortho)", department: "Complex Trauma and Emergency" 
      },
    ],
  },
  {
    id: "4",
    name: "Nephrology and Dialysis",
    slug: "nephrology",
    icon: "Droplets",
    shortDesc: "Comprehensive kidney care and dialysis services.",
    overview: "Our Nephrology and Dialysis department offers comprehensive kidney care including diagnosis, treatment, and management of kidney diseases, along with state-of-the-art dialysis facilities.",
    services: ["Hemodialysis", "Kidney Disease Management", "Renal Biopsy", "Electrolyte Management", "Hypertension Management", "Transplant Evaluation"],
    benefits: ["Modern Dialysis Units", "Experienced Nephrologists", "Patient Education Programs", "Continuous Monitoring"],
    heroImages: [],
    stats: [
      { label: "Dialysis Sessions", value: "20,000+" },
      { label: "Patients Managed", value: "5,000+" },
      { label: "Success Rate", value: "96%" },
      { label: "Years of Service", value: "10+" },
    ],
    doctors: [],
  },
  {
    id: "5",
    name: "General and Laparoscopy Surgery",
    slug: "general-surgery",
    icon: "Scissors",
    shortDesc: "Skilled surgical care with minimally invasive laparoscopic techniques.",
    overview: "Our General and Laparoscopy Surgery department performs a wide range of surgical procedures with precision and care. Our surgeons specialize in minimally invasive laparoscopic techniques, ensuring faster recovery times and better outcomes.",
    services: ["Laparoscopic Surgery", "Hernia Repair", "Gallbladder Surgery", "Appendectomy", "Thyroid Surgery", "Wound Care"],
    benefits: ["Minimally Invasive Techniques", "Rapid Recovery Protocols", "Experienced Surgical Team", "Post-operative Support"],
    heroImages: [],
    stats: [
      { label: "Surgeries Completed", value: "20,000+" },
      { label: "Surgeons", value: "3" },
      { label: "Same-Day Discharges", value: "8,000+" },
      { label: "Complication Rate", value: "<1%" },
    ],
    doctors: [
      { 
        id: "d4", 
        name: "Dr. Bishal Badal Mohanti", 
        specialization: "General & Laparoscopic Surgeon", 
        experience: "12 years", 
        image: "https://globalstarhospital.com/images/team/drbishal.jpg", 
        bio: "Dr. Bishal Badal Mohanti is an expert general and laparoscopic surgeon with extensive experience in minimally invasive procedures.", 
        successfulSurgeries: 4500, 
        patientsServed: 13000, 
        awards: ["Laparoscopic Surgery Excellence Award"], 
        education: "MBBS, DNB (General Surgery)", 
        department: "General and Laparoscopy Surgery" },
    ],
  },
  {
    id: "6",
    name: "Neuro Surgery and Spine Surgery",
    slug: "neurosurgery",
    icon: "Brain",
    shortDesc: "Expert neurosurgical care for brain and spine conditions.",
    overview: "Our Neuro Surgery and Spine Surgery department specializes in the diagnosis and surgical treatment of conditions affecting the brain, spinal cord, and peripheral nerves. From complex brain tumors to spinal deformities, our team provides cutting-edge surgical care.",
    services: ["Brain Tumor Surgery", "Spine Surgery", "Disc Surgery", "Craniotomy", "Spinal Fusion", "Nerve Decompression"],
    benefits: ["Advanced Neurosurgical Equipment", "Experienced Neurosurgeons", "Comprehensive Rehabilitation", "24/7 Emergency Neurosurgery"],
    heroImages: [],
    stats: [
      { label: "Brain Surgeries", value: "3,000+" },
      { label: "Spine Surgeries", value: "5,000+" },
      { label: "Recovery Rate", value: "96%" },
      { label: "Years of Excellence", value: "10+" },
    ],
    doctors: [
      { 
        id: "d7",
       name: "Dr. Amit Shukla", 
       specialization: "Neuro Surgeon", 
       experience: "10 years", 
       image: "https://globalstarhospital.com/images/team/dramit.jpg",
      bio: "Dr. Amit Shukla is a skilled neurosurgeon specializing in brain and spine surgeries with expertise in minimally invasive neurosurgical techniques.", successfulSurgeries: 2500, 
      patientsServed: 8000,
      awards: ["Neurosurgery Excellence Award"], 
      education: "MBBS, DrNB (Neurosurgery)", 
      department: "Neuro Surgery and Spine Surgery" },
    ],
  },
  {
    id: "7",
    name: "Urology and Uro Surgery",
    slug: "urology",
    icon: "Stethoscope",
    shortDesc: "Comprehensive urological care and surgical treatments.",
    overview: "Our Urology department provides comprehensive care for urinary tract and male reproductive system conditions. From kidney stones to complex urological surgeries, our team delivers expert treatment.",
    services: ["Kidney Stone Treatment", "Prostate Surgery", "Urological Cancer Treatment", "Andrology Services", "Renal Transplant", "Minimally Invasive Urology"],
    benefits: ["Advanced Laser Technology", "Experienced Urologists", "Minimally Invasive Options", "Comprehensive Follow-up"],
    heroImages: [],
    stats: [
      { label: "Urological Procedures", value: "8,000+" },
      { label: "Kidney Stone Removals", value: "5,000+" },
      { label: "Success Rate", value: "98%" },
      { label: "Transplants", value: "200+" },
    ],
    doctors: [
      { 
        id: "d6", 
        name: "Dr. Gaurav Kumar Malvi", 
        specialization: "Consultant Urologist, Andrologist & Renal Transplant Surgeon", experience: "12 years", 
        image: "https://globalstarhospital.com/images/team/drgaurav.jpg", 
        bio: "Dr. Gaurav Kumar Malvi is a highly skilled urologist, andrologist, and renal transplant surgeon providing comprehensive urological care.", 
        successfulSurgeries: 4000, 
        patientsServed: 12000, 
        awards: ["Best Urologist Award"], 
        education: "MBBS, MS, M.Ch. (Urology)", department: "Urology and Uro Surgery" },
    ],
  },
  {
    id: "8",
    name: "Burn Unit & Plastic Surgery",
    slug: "burn-plastic-surgery",
    icon: "Flame",
    shortDesc: "Specialized burn treatment and reconstructive plastic surgery.",
    overview: "Our Burn Unit & Plastic Surgery department provides specialized treatment for burn injuries and reconstructive plastic surgery procedures to restore form and function.",
    services: ["Burn Treatment", "Skin Grafting", "Reconstructive Surgery", "Scar Revision", "Hand Surgery", "Cosmetic Procedures"],
    benefits: ["Dedicated Burn ICU", "Expert Plastic Surgeons", "Advanced Wound Care", "Rehabilitation Support"],
    heroImages: [],
    stats: [
      { label: "Burn Cases Treated", value: "3,000+" },
      { label: "Reconstructive Surgeries", value: "2,000+" },
      { label: "Recovery Rate", value: "95%" },
      { label: "Years of Service", value: "10+" },
    ],
    doctors: [],
  },
  {
    id: "9",
    name: "Cardiology",
    slug: "cardiology",
    icon: "Heart",
    shortDesc: "Comprehensive heart care with advanced diagnostics and treatment.",
    overview: "Our Cardiology department offers world-class cardiac care, from preventive screenings to complex interventional procedures. Equipped with state-of-the-art catheterization labs and cardiac imaging suites.",
    services: ["Echocardiography", "Cardiac Catheterization", "Pacemaker Implantation", "Heart Failure Management", "Preventive Cardiology", "Cardiac Rehabilitation"],
    benefits: ["24/7 Cardiac Emergency Care", "Advanced Imaging Technology", "Minimally Invasive Procedures", "Dedicated Cardiac ICU"],
    heroImages: [],
    stats: [
      { label: "Cardiac Procedures", value: "10,000+" },
      { label: "Cardiologists", value: "3" },
      { label: "Years of Excellence", value: "15+" },
      { label: "Patient Satisfaction", value: "98%" },
    ],
    doctors: [],
  },
  {
    id: "10",
    name: "Obstetrics & Gynecology",
    slug: "obstetrics-gynecology",
    icon: "Baby",
    shortDesc: "Comprehensive women's health and maternity care.",
    overview: "Our Obstetrics & Gynecology department provides complete women's healthcare from prenatal care through delivery and beyond, with experienced gynecologists and state-of-the-art facilities.",
    services: ["Prenatal Care", "Normal & C-Section Delivery", "High-Risk Pregnancy", "Gynecological Surgery", "Infertility Treatment", "Women's Health Screening"],
    benefits: ["Experienced Gynecologists", "Modern Labor Rooms", "NICU Support", "Comprehensive Women's Care"],
    heroImages: [],
    stats: [
      { label: "Deliveries", value: "15,000+" },
      { label: "Gynecological Surgeries", value: "5,000+" },
      { label: "Patient Satisfaction", value: "99%" },
      { label: "NICU Beds", value: "20" },
    ],
    doctors: [
      { 
        id: "d3", 
        name: "Dr. Nupur Khandelwal", 
        specialization: "Gynecologist", 
        experience: "10 years", 
        image: "https://globalstarhospital.com/images/team/drnupur.jpg",
        bio: "Dr. Nupur Khandelwal is a dedicated gynecologist providing comprehensive women's healthcare including prenatal care, delivery, and gynecological treatments.", successfulSurgeries: 3000, patientsServed: 15000, awards: ["Best Gynecologist Award"], education: "MBBS, DNB (Obs & Gyna)", department: "Obstetrics & Gynecology" },
    ],
  },
  {
    id: "11",
    name: "Oncology and Onco Surgery",
    slug: "oncology",
    icon: "Shield",
    shortDesc: "Comprehensive cancer care with advanced treatment options.",
    overview: "Our Oncology department provides comprehensive cancer diagnosis, treatment, and supportive care using the latest chemotherapy protocols, surgical techniques, and radiation therapy.",
    services: ["Chemotherapy", "Surgical Oncology", "Cancer Screening", "Targeted Therapy", "Palliative Care", "Cancer Rehabilitation"],
    benefits: ["Multidisciplinary Tumor Board", "Advanced Treatment Protocols", "Supportive Care Services", "Patient Counseling"],
    heroImages: [],
    stats: [
      { label: "Cancer Surgeries", value: "3,000+" },
      { label: "Patients Treated", value: "8,000+" },
      { label: "Survival Rate", value: "85%" },
      { label: "Years of Service", value: "10+" },
    ],
    doctors: [],
  },
  {
    id: "12",
    name: "Dental and Maxillofacial Surgery",
    slug: "dental",
    icon: "Smile",
    shortDesc: "Complete dental care and maxillofacial surgical treatments.",
    overview: "Our Dental and Maxillofacial Surgery department offers comprehensive dental treatments from routine care to complex maxillofacial surgeries for jaw and facial conditions.",
    services: ["Root Canal Treatment", "Dental Implants", "Maxillofacial Surgery", "Orthodontics", "Wisdom Tooth Extraction", "Cosmetic Dentistry"],
    benefits: ["Advanced Dental Equipment", "Painless Procedures", "Expert Dental Surgeons", "Comprehensive Dental Care"],
    heroImages: [],
    stats: [
      { label: "Dental Procedures", value: "25,000+" },
      { label: "Implants Placed", value: "3,000+" },
      { label: "Patient Satisfaction", value: "98%" },
      { label: "Dental Surgeons", value: "2" },
    ],
    doctors: [
      { 
        id: "d10", 
        name: "Dr. Kritika (Kitty) Agrawal", 
        specialization: "Dental Surgeon", 
        designation: "RCT Specialist", 
        experience: "8 years", 
        image: "https://globalstarhospital.com/images/team/drkritika.jpg", 
        bio: "Dr. Kritika Agrawal is a skilled dental surgeon specializing in root canal treatments and comprehensive dental care.", 
        successfulSurgeries: 5000, 
        patientsServed: 15000, 
        awards: ["Dental Excellence Award"], 
        education: "BDS, RCT Specialist", 
        department: "Dental and Maxillofacial Surgery" 
      },
    ],
  },
  {
    id: "13",
    name: "Pediatrics and NICU",
    slug: "pediatrics",
    icon: "Baby",
    shortDesc: "Compassionate healthcare for infants, children, and adolescents.",
    overview: "Our Pediatrics and NICU department is dedicated to the health and well-being of children from birth through adolescence, with a specialized Neonatal Intensive Care Unit for premature and critically ill newborns.",
    services: ["Well-Child Visits", "Vaccinations", "Pediatric Emergency Care", "NICU Care", "Developmental Assessments", "Pediatric Surgery"],
    benefits: ["Child-Friendly Environment", "Advanced NICU", "Family-Centered Care", "24/7 Pediatric Specialists"],
    heroImages: [],
    stats: [
      { label: "Children Treated", value: "50,000+" },
      { label: "NICU Admissions", value: "5,000+" },
      { label: "NICU Beds", value: "30" },
      { label: "Parent Satisfaction", value: "99%" },
    ],
    doctors: [],
  },
  {
    id: "14",
    name: "State of the Art Physiotherapy",
    slug: "physiotherapy",
    icon: "Dumbbell",
    shortDesc: "Advanced physiotherapy and rehabilitation services.",
    overview: "Our Physiotherapy department provides state-of-the-art rehabilitation services to help patients recover from injuries, surgeries, and chronic conditions through evidence-based therapeutic interventions.",
    services: ["Post-Surgical Rehabilitation", "Sports Physiotherapy", "Neurological Rehabilitation", "Orthopedic Physiotherapy", "Pain Management", "Electrotherapy"],
    benefits: ["Modern Equipment", "Experienced Physiotherapists", "Personalized Programs", "Home Exercise Guidance"],
    heroImages: [],
    stats: [
      { label: "Patients Rehabilitated", value: "30,000+" },
      { label: "Therapy Sessions", value: "100,000+" },
      { label: "Recovery Rate", value: "95%" },
      { label: "Physiotherapists", value: "8" },
    ],
    doctors: [],
  },
  {
    id: "15",
    name: "Gastroenterology & Endoscopy",
    slug: "gastroenterology",
    icon: "Stethoscope",
    shortDesc: "Expert digestive system care with advanced endoscopic procedures.",
    overview: "Our Gastroenterology department provides comprehensive care for digestive system disorders with advanced endoscopic diagnostic and therapeutic procedures.",
    services: ["Upper GI Endoscopy", "Colonoscopy", "Liver Disease Management", "ERCP", "Gastric Balloon", "IBD Management"],
    benefits: ["Advanced Endoscopy Suite", "Experienced Gastroenterologists", "Comprehensive Liver Care", "Minimally Invasive Procedures"],
    heroImages: [],
    stats: [
      { label: "Endoscopic Procedures", value: "15,000+" },
      { label: "Patients Treated", value: "20,000+" },
      { label: "Success Rate", value: "97%" },
      { label: "Years of Service", value: "10+" },
    ],
    doctors: [],
  },
  {
    id: "16",
    name: "Pulmonology and Bronchoscopy",
    slug: "pulmonology",
    icon: "Wind",
    shortDesc: "Comprehensive respiratory care and bronchoscopic procedures.",
    overview: "Our Pulmonology department specializes in the diagnosis and treatment of respiratory diseases with advanced bronchoscopy and pulmonary function testing facilities.",
    services: ["Bronchoscopy", "Pulmonary Function Tests", "Asthma Management", "COPD Treatment", "Sleep Study", "Chest Physiotherapy"],
    benefits: ["Advanced Bronchoscopy Suite", "Experienced Pulmonologists", "Comprehensive Respiratory Care", "Sleep Lab"],
    heroImages: [],
    stats: [
      { label: "Bronchoscopies", value: "5,000+" },
      { label: "Patients Treated", value: "15,000+" },
      { label: "Success Rate", value: "96%" },
      { label: "Years of Service", value: "8+" },
    ],
    doctors: [],
  },
  {
    id: "17",
    name: "Critical Care & Anesthesiology",
    slug: "critical-care",
    icon: "HeartPulse",
    shortDesc: "24/7 intensive care and expert anesthesia services.",
    overview: "Our Critical Care and Anesthesiology department provides round-the-clock intensive care and expert anesthesia services for all surgical procedures.",
    services: ["ICU Management", "Ventilator Support", "General Anesthesia", "Regional Anesthesia", "Pain Management", "Post-operative Care"],
    benefits: ["24/7 ICU Coverage", "Modern Ventilators", "Experienced Intensivists", "Advanced Monitoring"],
    heroImages: [],
    stats: [
      { label: "ICU Admissions", value: "10,000+" },
      { label: "Surgeries Supported", value: "25,000+" },
      { label: "Survival Rate", value: "95%" },
      { label: "ICU Beds", value: "30" },
    ],
    doctors: [
      { id: "d5", 
        name: "Dr. (Wg Cdr) Shekhar Dorle", 
        specialization: "Ex. Airforce Officer", 
        designation: "General Medicine Consultant", 
        experience: "25 years", 
        image: "https://globalstarhospital.com/images/team/drshekhar.jpg", bio: "Dr. Shekhar Dorle is a former Air Force Wing Commander with extensive experience in general medicine and critical care. His military medical background brings discipline and precision to patient care.", 
        successfulSurgeries: 1500, 
        patientsServed: 25000, 
        awards: ["Military Medical Service Award", "Excellence in Critical Care"], 
        education: "MBBS, MD (General Medicine) (AFMC Pune)", 
        department: "Critical Care & Anesthesiology"
       },
       { 
        id: "d8", 
        name: "Dr. Abhishek Singh", 
        specialization: "Critical Care Specialist", 
        experience: "8 years",
        image: "https://globalstarhospital.com/images/team/drabhishek.jpg", 
        bio: "Dr. Abhishek Singh is a dedicated critical care specialist with expertise in managing complex ICU cases and multi-organ failure patients.", 
        successfulSurgeries: 800, 
        patientsServed: 6000, 
        awards: ["ICU Excellence Award"], 
        education: "MBBS, MD, IDCLM", 
        department: "Critical Care & Anesthesiology" 
      },
      { id: "d9", 
        name: "Dr. Suresh Rajwade", 
        specialization: "Anesthesiologist & Critical Care Specialist", 
        experience: "15 years", 
        image: "https://globalstarhospital.com/images/team/drsuresh.jpg", 
        bio: "Dr. Suresh Rajwade is a senior anesthesiologist with extensive experience in providing safe anesthesia for complex surgical procedures and critical care management.", 
        successfulSurgeries: 12000, 
        patientsServed: 20000, 
        awards: ["Anesthesiology Excellence Award"], 
        education: "MD (Anesthesiology & Critical Care)", 
        department: "Critical Care & Anesthesiology" 
      },
    ],
  },
];

// Get all doctors across all departments (unique by id)
export function getAllDoctors(): Doctor[] {
  const seen = new Set<string>();
  const result: Doctor[] = [];
  for (const dept of departments) {
    for (const doc of dept.doctors) {
      if (!seen.has(doc.id)) {
        seen.add(doc.id);
        result.push(doc);
      }
    }
  }
  return result;
}

// Appointment storage helpers
const STORAGE_KEY = "hospital_appointments";

export function getAppointments(): Appointment[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveAppointment(appt: Omit<Appointment, "id" | "createdAt">): Appointment {
  const appointments = getAppointments();
  const newAppt: Appointment = {
    ...appt,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  appointments.push(newAppt);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  return newAppt;
}
