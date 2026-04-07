import patient1 from "@/assets/Patients/patients1.jpg";
import patient2 from "@/assets/Patients/patients2.jpg";
import patient3 from "@/assets/Patients/patients3.jpg";
import patient4 from "@/assets/Patients/patients4.jpg";
import patient5 from "@/assets/Patients/patients5.jpg";
import patient6 from "@/assets/Patients/patients6.jpg";
import patient7 from "@/assets/Patients/patients7.jpg";
import patient8 from "@/assets/Patients/patients8.jpg";
import patient9 from "@/assets/Patients/patients9.jpg";
import patient10 from "@/assets/Patients/patients10.jpg";
import patient11 from "@/assets/Patients/patients11.jpg";

export interface HeroSlide {
  image: string;
  title: string;
}

const commonTitle = "Our Patients";

export const patientSlides: HeroSlide[] = [
  { image: patient1, title: commonTitle },
  { image: patient2, title: commonTitle },
  { image: patient3, title: commonTitle },
  { image: patient4, title: commonTitle },
  { image: patient5, title: commonTitle },
  { image: patient6, title: commonTitle },
  { image: patient7, title: commonTitle },
  { image: patient8, title: commonTitle },
  { image: patient9, title: commonTitle },
  { image: patient10, title: commonTitle },
  { image: patient11, title: commonTitle },
];