function AboutUs() {
  return (
    <main className="flex flex-col w-full pt-20 md:pt-24">
    <section className="w-full h-[900px] flex flex-col md:flex-row bg-[#F9F8F6] overflow-hidden">

      <div className="w-full md:w-1/2 relative h-full overflow-hidden">
        
        <div className="absolute top-8 left-8 z-10">
          <h2 className="text-white tracking-[0.3em] text-xl font-light uppercase">
            Aurélia
          </h2>
        </div>

        <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#F9F8F6]">
  <video 
    autoPlay 
    muted 
    loop 
    playsInline
    className="w-full h-full object-contain"
    poster="/fallback-crafting.jpg"
  >
    <source src="/page.m4v" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F9F8F6] pointer-events-none"></div>
</div>


        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col items-center px-8 pt-32 md:px-20 text-center">
        <span className="text-[#B59410] tracking-[0.5em] text-[10px] mb-6 uppercase font-medium">
          Our Legacy
        </span>
        
        <h1 className="text-3xl md:text-5xl font-serif text-[#1a1a1a] mb-8 leading-tight">
          Timeless Artistry: <br /> Our Story
        </h1>
        
        <div className="max-w-md space-y-6 text-gray-600 leading-relaxed font-light">
          <p>
            At Aurélia, we believe in the quiet power of exceptional craftsmanship. 
            Our journey began not with a design, but with a philosophy: to create 
            jewelry that tells a story and is built to last a lifetime.
          </p>
        </div>

        <div className="mt-12 pt-12 border-t border-gray-200">
          <p className="italic text-lg text-gray-700 font-serif max-w-sm">
            "I believe a piece of fine jewelry should be a whisper of elegance, 
            not just a statement of trend. That quiet perfection lives in every 
            Aurélia creation."
          </p>
          <p className="mt-4 text-sm tracking-widest uppercase text-gray-500">
            — Sarah Croft, Founder
          </p>
        </div>

      </div>
    </section>

<section className="w-full bg-[#F9F8F6] py-24 px-8 md:px-20">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-8 tracking-tight">
            The Craft Behind Every Piece
          </h2>
          <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base italic">
            From the initial sketch to the final polish, our process is a labor of love. 
            We honor ancient goldsmithing traditions while embracing modern precision.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="relative h-[400px] md:h-[500px] overflow-hidden group bg-gray-200">
            <img 
              src="detail.jpg" 
            
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="relative h-[400px] md:h-[500px] overflow-hidden group bg-gray-200">
            <img 
              src="style.jpg" 
            
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

{/* SECTION 3: MOMENTS THAT MATTER (Video on Right, Text on Left) */}
<section className="w-full h-[600px] flex flex-col md:flex-row-reverse bg-[#F9F8F6] overflow-hidden">
  
  {/* Right Side: Video */}
  <div className="w-full md:w-1/2 relative h-full overflow-hidden">
    <video 
      autoPlay 
      muted 
      loop 
      playsInline
      className="w-full h-full object-cover"
    >
      {/* You can use a lifestyle video here (e.g., someone wearing a ring or a gift opening) */}
      <source src="/moments.mp4" type="video/mp4" />
    </video>
    {/* Subtle dark overlay to keep it cinematic */}
    <div className="absolute inset-0 bg-black/5"></div>
  </div>

  {/* Left Side: Text Content */}
  <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 md:px-20 text-center">
    <span className="text-[#B59410] tracking-[0.5em] text-[10px] mb-6 uppercase font-medium">
      Philosophy
    </span>
    
    <h2 className="text-3xl md:text-5xl font-serif text-[#1a1a1a] mb-8 leading-tight">
      For the Moments <br /> That Matter
    </h2>
    
    <div className="max-w-md space-y-6 text-gray-600 leading-relaxed font-light text-sm md:text-base">
      <p>
        Jewelry is more than just an accessory; it is a vessel for memory. 
        Whether it is a quiet promise to yourself or a celebrated milestone, 
        we create pieces that honor the depth of your story.
      </p>
      <p className="pt-4 text-[#B59410] font-serif italic">
        Made to be worn, meant to be remembered.
      </p>
    </div>
  </div>
</section>
    </main>
  );
};

export default AboutUs;
