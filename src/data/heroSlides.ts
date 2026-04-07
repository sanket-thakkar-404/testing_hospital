export interface HeroSlide {
  image: string;
  title: string;
  subtitle?: string;
}

import hero1 from "@/assets/HeroSlides/hospital-photo.jpg";
import hero2 from "@/assets/HeroSlides/all-member.jpg";
import hero3 from "@/assets/HeroSlides/hero-3.jpg";
import hero4 from "@/assets/Patients/patients1.jpg";
import hero5 from "@/assets/HeroSlides/modern-faclites.jpg";

export const heroSlides: HeroSlide[] = [
  {
    image: hero1,
    title: "Your Health, Our Priority",
    subtitle: "World-class medical care with compassion",
  },
  {
    image: hero2,
    title: "Expert Medical Team",
    subtitle: "50+ board-certified specialists",
  },
  {
    image: hero3,
    title: "Advanced Technology",
    subtitle: "State-of-the-art surgical & diagnostic equipment",
  },
  {
    image: hero4,
    title: "Personalized Care",
    subtitle: "Every patient receives individualized attention",
  },
  {
    image: hero5,
    title: "Modern Facilities",
    subtitle: "Comfortable, healing environments",
  },
];