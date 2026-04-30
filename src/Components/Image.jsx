import React, { useState } from 'react';
import jewelryData from '../Data/jewellery.json';

const FeatureSlider = () => {
    const [index, setIndex] = useState(0);
    const products = jewelryData.jewelryCollection;

    return (
        <section className="w-full bg-[#F9F6F3] py-8">
            <div className="max-w-6xl mx-auto px-4">
                
                {/* Centered Heading */}
                <div className="w-full flex justify-center mb-6">
                    <h2 className="text-xl md:text-2xl tracking-[0.3em] font-light uppercase text-gray-900 border-b border-gray-200 pb-2">
                        Featured Pieces
                    </h2>
                </div>

                {/* Main Content Container */}
                <div className="flex flex-col md:flex-row bg-white/30 backdrop-blur-sm shadow-sm rounded-sm overflow-hidden">
                    
                    {/* Left Side: Product Focus */}
                    <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-20 relative border-r border-gray-100">
                        <div className="w-full max-w-[400px] flex flex-col items-center text-center animate-fadeIn">
                            <img 
                                src={products[index].productImage} 
                                alt={products[index].name}
                                className="w-full h-auto object-contain mb-12 hover:scale-105 transition-transform duration-700"
                            />
                            <h3 className="text-sm tracking-[0.2em] font-light uppercase text-gray-800">
                                {products[index].name}
                            </h3>
                        </div>

                        {/* Navigation Dots */}
                        <div className="absolute bottom-12 flex space-x-4">
                            {products.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setIndex(i)}
                                    className={`h-[2px] transition-all duration-300 ${
                                        index === i ? 'w-8 bg-black' : 'w-4 bg-gray-200'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Lifestyle Video */}
                    <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
                        <div className="relative overflow-hidden w-[85%] h-[90%] shadow-lg rounded-sm bg-gray-100"> 
                            <video 
                                key={products[index].lifestyleVideo}
                                autoPlay 
                                muted 
                                loop 
                                playsInline
                                className="w-full h-full object-cover animate-fadeIn"
                            >
                                <source src={products[index].lifestyleVideo} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                            {/* Subtle Overlay to keep text readable if you ever add some over the video */}
                            <div className="absolute inset-0 bg-black/5"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureSlider;