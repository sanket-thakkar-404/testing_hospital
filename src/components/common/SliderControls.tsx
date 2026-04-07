import React from 'react'
import { ChevronLeft, ChevronRight } from "lucide-react";

const SliderControls = ({ onPrev, onNext }) => {
  return (
    <div className="absolute bottom-6 right-4 sm:right-8 flex items-center gap-2">
      <button onClick={onPrev} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/30 transition-colors" aria-label="Previous slide">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button onClick={onNext} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/30 transition-colors" aria-label="Next slide">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

export default SliderControls
