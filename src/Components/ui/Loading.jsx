import React, { useState, useEffect } from "react";
// import {loadingSvg} from '/loadingSvg.svg'

const Loading = ({ isFinished }) => {
  const [shouldHide, setShouldHide] = useState(false);

  useEffect(() => {
    if (isFinished) {
      // Trigger fade-out logic [cite: 7, 10]
      const timer = setTimeout(() => setShouldHide(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isFinished]);

  return (
    <div
      className={`fixed inset-0 z-10000 flex flex-col items-center justify-center transition-all duration-700 ease-in-out
        ${shouldHide ? "opacity-0 invisible" : "opacity-100 visible"}
        [cite_start]bg-[#FDFBFA]`} // Brand-matched off-white/marble tone [cite: 8, 9]
    >
      <div className="flex flex-col items-center gap-6 animate-pulse">
        {/* Animated Pearl Icon [cite: 3, 5] */}
        // <loadingSvg />

        {/* Brand Typography  */}
        <div className="text-center space-y-2">
          <h2 className="text-[#3C3C3C] font-serif text-xl md:text-2xl tracking-[0.3em] uppercase">
            Aurélia
          </h2>
          <p className="text-[#DCC7A1] font-light italic text-sm md:text-base tracking-widest">
            Polishing your experience...
          </p>
        </div>
      </div>

      {/* Decorative detail to enhance the "girlish" fine jewellery feel [cite: 2] */}
      <div className="absolute bottom-10 w-24 h-[1px] bg-gradient-to-r from-transparent via-[#DCC7A1] to-transparent opacity-50" />
    </div>
  );
};

export default Loading;
