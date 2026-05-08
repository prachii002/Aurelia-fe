import React from 'react';
import GiftGuideData from '../Data/GiftGuide.json';

// Import Swiper React components and styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import FlipCard from '../Cards/FlipCard';

const Guide = () => {
    return (
        <section className="py-24 px-8 max-w-[1500px] mx-auto bg-[#F9F6F3]">
            {/* Header */}
            <div className="flex flex-col items-center mb-16">
                <span className="text-[10px] tracking-[0.3em] text-gray-400 uppercase mb-3">
                    Curated Selection
                </span>
                <h2 className="text-3xl font-serif text-slate-900 italic">The Gift Guide</h2>
                <div className="w-10 h-[1px] bg-black mt-4 opacity-10"></div>
            </div>

            {/* Swiper Slider */}
            <Swiper
                modules={[Autoplay, Pagination]}
                speed={2000}
                autoplay = { { delay: 2000, disableOnInteraction: false } }
                loop = {true}
                spaceBetween={50}
                slidesPerView={2} // Mobile default
                navigation
                breakpoints={{
                    100 : {
                        slidesPerView: 0.5,
                    },
                    // When window width is >= 768px (Tablet)
                    768: {
                        slidesPerView: 2.5,
                    },
                    // When window width is >= 1024px (Desktop)
                    1024: {
                        slidesPerView: 3.5,
                    },
                }}
                className="gift-swiper"
            >
                {GiftGuideData.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="pb-12"> {/* Space for pagination dots if needed */}
                            <FlipCard data={item} />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Styling for Swiper Arrows to keep it elegant */}
            <style jsx global>{`
                .gift-swiper .swiper-button-next,
                .gift-swiper .swiper-button-prev {
                    color: #000;
                    scale: 0.5;
                    opacity: 0.3;
                    transition: opacity 0.3s;
                }
                .gift-swiper .swiper-button-next:hover,
                .gift-swiper .swiper-button-prev:hover {
                    opacity: 1;
                }
            `}</style>
        </section>
    );
};

export default Guide;