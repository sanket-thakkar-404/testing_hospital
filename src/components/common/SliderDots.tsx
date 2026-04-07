import { heroSlides } from "@/data/heroSlides";

export default function SliderDots({ current, setCurrent }) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
      {heroSlides.map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrent(i)}
          className={`h-2 rounded-full transition-all ${
            i === current
              ? "w-8 bg-primary-foreground"
              : "w-2 bg-primary-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}