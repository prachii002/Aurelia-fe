import React, { useState, useEffect } from "react";
import Layout from "../Components/Layout";
import Image from "../Components/Image";
import World from "../Components/World";
import Guide from "../Components/Giftss";
import Services from "../Cards/ServiceCard";

function Home() {
  // Start with 0
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="w-full">
      {/* HERO SLIDER CONTAINER */}
      <div className="relative h-[110vh] w-full overflow-hidden">
        {/* SLIDE 0: IMAGE  */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === 0 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: "url('/Home.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/30 flex items-center">
            <div className="w-full max-w-7xl mx-auto px-10 md:px-20">
              <h1 className="text-3xl md:text-4xl font-serif tracking-[0.4em] text-white uppercase">
                AURÉLIA
              </h1>
              <p className="mt-4 text-secondary tracking-[0.5em] text-xs uppercase font-medium">
                Timeless Fine Jewellery
              </p>
              <button className="mt-10 px-10 py-4 border border-secondary text-secondary uppercase text-[10px] tracking-[0.4em] bg-black/20 backdrop-blur-sm hover:bg-secondary hover:text-black transition-all">
                Explore Collection
              </button>
            </div>
          </div>
        </div>

        {/* SLIDE 1: VIDEO ) */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === 1 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="moments.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40 flex items-center">
            <div className="w-full max-w-7xl mx-auto px-10 md:px-20 text-right">
              {" "}
              {/* Switched to right for variety */}
              <h1 className="text-3xl md:text-4xl font-serif tracking-[0.4em] text-white uppercase">
                AURÉLIA
              </h1>
              <p className="mt-4 text-secondary tracking-[0.5em] text-xs uppercase font-medium">
                The Art of Brilliance
              </p>
            </div>
          </div>
        </div>

        {/* SLIDER DOTS (Indicators) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          <button
            onClick={() => setCurrentSlide(0)}
            className={`w-2 h-2 rounded-full transition-all ${currentSlide === 0 ? "bg-secondary w-8" : "bg-white/50"}`}
          ></button>
          <button
            onClick={() => setCurrentSlide(1)}
            className={`w-2 h-2 rounded-full transition-all ${currentSlide === 1 ? "bg-secondary w-8" : "bg-white/50"}`}
          ></button>
        </div>
      </div>
      {/* MASTERS OF LIGHT SECTION  */}
      <section className="bg-[#F8F5F0] py-16 px-6 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1a1a1a] tracking-[0.2em] uppercase">
            Masters of Light Since 1895
          </h2>
          <div className="w-12 h-[1px] bg-secondary mx-auto mt-4 mb-4"></div>
          <p className="text-gray-600 text-sm md:text-base leading-loose font-light tracking-wide max-w-2xl mx-auto">
            Since our founding, Aurélia’s passion for innovation and design has
            defined us as a leading boutique jewellery brand.
          </p>
        </div>
      </section>
      <Layout />
      <Image />
      <Guide />
      <World />
      <Services />
    </div>
  );
}

export default Home;
