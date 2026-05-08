import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AllCard = ({ data }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    // Get images from gallery, fallback to mainImage if gallery is empty
    const images = data.galleryImages && data.galleryImages.length > 0 
        ? data.galleryImages
        : [data.mainImage];

    const nextSlide = (e) => {
        e.stopPropagation(); // Prevents card click trigger
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = (e) => {
        e.stopPropagation(); // Prevents card click trigger
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <div className="group cursor-pointer flex flex-col items-center">
            {/* Image Container */}
            <div className="relative w-full aspect-4/5 overflow-hidden bg-white mb-6">
                
                {/* Images */}
                {images.map((img, index) => (
                    <img 
                        key={index}
                        src={img || 'https://via.placeholder.com/400x500'} 
                        alt={data.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                            index === currentIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                        }`}
                    />
                ))}

                {/* Side Navigation Arrows - Only visible on hover */}
                {images.length > 1 && (
                    <>
                        <button 
                            onClick={prevSlide}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                            aria-label="Previous Slide"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>
                        
                        <button 
                            onClick={nextSlide}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                            aria-label="Next Slide"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                    </>
                )}

                {/* Subtle light overlay */}
                <div className="absolute inset-0 bg-black/5 pointer-events-none" />
            </div>

            {/* Text Content Area */}
            <div className="w-full flex flex-col items-center text-center px-4">
                <h3 className="text-sm tracking-[0.25em] font-serif text-gray-900 uppercase">
                    {data.title}
                </h3>
                
                <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-700 ease-in-out group-hover:max-h-40 group-hover:opacity-100 group-hover:mt-3">
                    <p className="text-[11px] text-gray-500 font-light leading-relaxed mb-5 uppercase tracking-wider">
                        {data.description}
                    </p>
                    <Link 
                        to="/collections/rings" 
                        className="border border-gray-900 text-gray-900 px-8 py-2.5 text-[10px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300 inline-block"
                    >
                        Explore Collection
                    </Link>
                </div>

                <div className="w-8 h-[1px] bg-gray-300 mt-4 transition-all duration-500 group-hover:w-0" />
            </div>
        </div>
    );
};

export default AllCard;