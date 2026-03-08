import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
}

export function SlideNavigation({ currentSlide, totalSlides, onPrev, onNext }: SlideNavigationProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      <button
        onClick={onPrev}
        disabled={currentSlide === 0}
        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-red-600 transition-all disabled:opacity-30 disabled:hover:bg-white/10 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="flex gap-2">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-8 bg-red-600" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-red-600 transition-all disabled:opacity-30 disabled:hover:bg-white/10 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
