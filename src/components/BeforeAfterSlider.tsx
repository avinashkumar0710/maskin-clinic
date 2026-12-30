import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  title: string;
  beforeImage: string;
  afterImage: string;
  beforeFilter?: string;
  afterFilter?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  title,
  beforeImage,
  afterImage,
  beforeFilter,
  afterFilter,
}) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full h-72 sm:h-80 md:h-96 overflow-hidden rounded-xl border border-stone-900/10 select-none cursor-ew-resize touch-none bg-[#f3efe9]"
      >
        <img
          src={afterImage}
          alt={`${title} after`}
          style={{ filter: afterFilter }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${title} before`}
            style={{ filter: beforeFilter }}
            className="w-full h-full object-cover"
          />
        </div>

        <span className="absolute top-3 left-3 bg-[#301638]/80 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-md pointer-events-none">
          Before
        </span>
        <span className="absolute top-3 right-3 brand-gradient text-white text-[11px] font-medium px-2.5 py-1 rounded-md pointer-events-none">
          After
        </span>

        <div
          className="absolute top-0 bottom-0 w-px bg-white/90 shadow-sm pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-purple-300 shadow-md flex items-center justify-center text-[#8b2c80]">
            <ChevronLeft className="w-3.5 h-3.5 -mr-0.5 stroke-[1.75]" />
            <ChevronRight className="w-3.5 h-3.5 -ml-0.5 stroke-[1.75]" />
          </div>
        </div>
      </div>

      <p className="text-xs text-[#8a817a] mt-2.5">
        Drag handle horizontally to compare clinical progression
      </p>
    </div>
  );
};
