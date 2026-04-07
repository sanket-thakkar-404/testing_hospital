import { Award, HeartHandshake, Stethoscope, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import FeaturesGrid from "./FeaturesGrid";
import SectionHeader from "../common/SectionHeader";

const features = [
  { icon: Award, title: "Accredited Excellence", desc: "Nationally recognized for quality and patient safety standards." },
  { icon: HeartHandshake, title: "Patient-First Care", desc: "Every decision centers on your comfort, dignity, and outcomes." },
  { icon: Stethoscope, title: "Expert Physicians", desc: "Board-certified specialists with decades of combined experience." },
  { icon: Building2, title: "Modern Facilities", desc: "State-of-the-art equipment and comfortable patient environments." },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-card py-16 md:py-24 border-y border-border">

   
      <div className="container">
        <SectionHeader label="Why Global Star" title="A Legacy of Healing" description="  For over three decades, MedCare Hospital has been a trusted healthcare institution, combining medical expertise with genuine compassion."/>
       <FeaturesGrid/>
      </div>
    </section>
  );
}
