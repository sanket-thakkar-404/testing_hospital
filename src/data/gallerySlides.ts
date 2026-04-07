import gallery1 from "@/assets/Gallery/gallery1.jpg";
import gallery2 from "@/assets/Gallery/gallery2.jpg";
import gallery3 from "@/assets/Gallery/gallery3.jpg";
import gallery4 from "@/assets/Gallery/gallery4.jpg";
import gallery5 from "@/assets/Gallery/gallery5.jpg";
import gallery6 from "@/assets/Gallery/gallery6.jpg";
import gallery7 from "@/assets/Gallery/gallery7.jpg";
import gallery8 from "@/assets/Gallery/gallery8.jpg";
import gallery9 from "@/assets/Gallery/gallery9.jpg";

export interface HeroSlide {
  image: string;
  title: string;
}

const commonTitle = "Our Team";

export const gallerySlides: HeroSlide[] = [
  { image: gallery1, title: commonTitle },
  { image: gallery2, title: commonTitle },
  { image: gallery3, title: commonTitle },
  { image: gallery4, title: commonTitle },
  { image: gallery5, title: commonTitle },
  { image: gallery6, title: commonTitle },
  { image: gallery7, title: commonTitle },
  { image: gallery8, title: commonTitle },
  { image: gallery9, title: commonTitle },
];