import { Testimonial } from "@/types";
import t1 from "@/assets/Testimonial-Video/t-1.mp4";
import t2 from "@/assets/Testimonial-Video/t-2.mp4";
import t3 from "@/assets/Testimonial-Video/t-3.mp4";
import t4 from "@/assets/Testimonial-Video/t-4.mp4";
import t5 from "@/assets/Testimonial-Video/t-5.mp4";
import t1Thumbnail from "@/assets/Testimonial-Video/t1-thumbnail.jpg";
import t2Thumbnail from "@/assets/Testimonial-Video/t2-thumbnail.jpg";
import t3Thumbnail from "@/assets/Testimonial-Video/t3-thumbnail.jpg";
import t4Thumbnail from "@/assets/Testimonial-Video/t4-thumbnail.jpg";
import t5Thumbnail from "@/assets/Testimonial-Video/t5-thumbnail.jpg";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Mrs. Dehuti Baghel",
    treatment: "Robotic Knee Replacement Surgery",
    departmentId: "Orthopedics",
    quote: "I had been suffering from severe knee pain for years, which made even simple daily activities difficult. At Global Star Hospital, I underwent robotic knee replacement surgery under Dr. Jaivardhan Singh. The advanced technology and care I received were exceptional. My recovery was faster than I expected, and today I can walk comfortably and live independently again.",
    videoUrl: t1,
    thumbnail: t1Thumbnail,
    rating: 5
  },
  {
    id: "t2",
    name: "Mr. Vinay Kumar",
    treatment: "Robotic Knee Replacement Surgery",
    departmentId: "Orthopedics",
    quote: "I was dealing with constant knee pain that affected my daily life. At Global Star Hospital, I underwent robotic knee replacement surgery under Dr. Jaivardhan Singh. The entire process—from consultation to recovery—was smooth and well-managed. The staff was very supportive, and the facilities were excellent. Today, I feel much more active and pain-free.",
    videoUrl: t2,
    thumbnail: t2Thumbnail,
    rating: 5
  },
  {
    id: "t3",
    name: "Mr. Surya Narayan Parasar",
    treatment: "Robotic Knee Replacement Surgery",
    departmentId: "Orthopedics",
    quote: "I had been struggling with knee pain for a long time, which made walking and daily activities difficult. At Global Star Hospital, I underwent robotic knee replacement surgery under Dr. Jaivardhan Singh. The treatment, technology, and care I received were excellent. My recovery was smooth, and now I can move more comfortably and get back to my normal routine.",
    videoUrl: t3,
    thumbnail: t3Thumbnail,
    rating: 5
  },
  {
    id: "t4",
    name: "Miss Neelu Sharma",
    treatment: "Robotic Knee Replacement Surgery",
    departmentId: "Orthopedics",
    quote: "I was facing constant knee pain that made even simple movements difficult. At Global Star Hospital, I underwent robotic knee replacement surgery under Dr. Jaiwardhan Singh. The doctors and staff were very supportive throughout the process, and the facilities were excellent. My recovery was smooth, and now I feel much more confident and comfortable in my daily life.",
    videoUrl: t4,
    thumbnail: t4Thumbnail,
    rating: 5
  },
  {
    id: "t5",
    name: "Mr. Saket Vilas Rao",
    treatment: "Pelvic & Humeral Fracture Surgery",
    departmentId: "Orthopedics",
    quote: "After my accident, I suffered multiple fractures and was in severe pain. I was treated at Global Star Hospital under Dr. Jaivardhan Singh and Dr. Prakash Agrawal. The surgery was successful, and the support I received during my recovery made a big difference. The doctors explained everything clearly, and the staff took great care of me. I am now recovering well and slowly getting back to normal life.",
    videoUrl: t5,
    thumbnail: t5Thumbnail,
    rating: 5
  },
];