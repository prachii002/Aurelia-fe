import React, { useState } from 'react';

const FlipCard = ({ data }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const images = data.galleryImages && data.galleryImages.length > 0 
        ? data.galleryImages
        : [data.mainImage];

    const handleFlip = (e) => {
        e.stopPropagation();
        setIsFlipped(!isFlipped);
    };

    return (
        <div className="group w-full lg:min-w-[350px] max-w-sm h-[500px] [perspective:1000px] font-serif">
            {/* Inner Container: Handles the 3D rotation */}
            <div className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : 'md:group-hover:[transform:rotateY(180deg)]'}`}>
                
                {/* FRONT SIDE: The Image Gallery */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] shadow-sm border border-gray-100 bg-white">
                    <div className="relative h-full w-full overflow-hidden">
                        {images.map((img, index) => (
                            <img 
                                key={index}
                                src={img || 'https://via.placeholder.com/400x500'} 
                                alt={data.title}
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                                    index === currentIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            />
                        ))}
                        
                        {/* Title Overlay (Front) */}
                        <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm p-4 text-center">
                            <h3 className="text-xs tracking-[0.3em] text-gray-900 uppercase">{data.title}</h3>
                            {/* Mobile-only trigger button */}
                            <button 
                                onClick={handleFlip}
                                className="md:hidden mt-2 text-[10px] tracking-widest uppercase border-b border-gray-400 pb-1"
                            >
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

                {/* BACK SIDE: The Details */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#FDFBFA] border border-[#DCC7A1]/30 p-8 flex flex-col justify-center items-center text-center shadow-lg">
                    {/* Decorative Element */}
                    <div className="w-12 h-12 mb-6 border border-[#DCC7A1] rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#DCC7A1] rounded-full animate-pulse" />
                    </div>

                    <h3 className="text-lg tracking-[0.2em] text-gray-900 uppercase mb-4">
                        {data.title}
                    </h3>
                    
                    <p className="text-xs leading-relaxed text-gray-600 uppercase tracking-wider mb-8">
                        {data.description}
                    </p>

                    <button className="border border-gray-900 text-gray-900 px-10 py-3 text-[10px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300">
                        {data.buttonText || "Discover Piece"}
                    </button>

                    {/* Mobile-only flip back button */}
                    <button 
                        onClick={handleFlip}
                        className="md:hidden mt-8 text-[10px] text-gray-400 tracking-widest uppercase"
                    >
                        Back to Image
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FlipCard;