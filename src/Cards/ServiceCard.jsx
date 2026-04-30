import React from 'react';
import { MessageSquare, Calendar, Bell, Gift } from 'lucide-react';
import ServiceCardData from '../Data/Servicess.json';

const iconMap = {
    MessageSquare: MessageSquare,
    Calendar: Calendar,
    Bell: Bell,
    Gift: Gift
};

const Services = () => {
    return (
        <section className="w-full bg-secondary py-20 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-lg md:text-xl tracking-[0.2em] font-light text-gray-800 uppercase">
                        Aurélia Services
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {ServiceCardData.map((service) => {
                        const IconComponent = iconMap[service.icon];
                        return (
                            <div 
                                key={service.id} 
                                className="flex flex-col items-center text-center group cursor-pointer"
                            >
                                {/* Icon Container */}
                                <div className="mb-6 text-gray-700 group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent strokeWidth={1} size={32} />
                                </div>

                                {/* Text Content */}
                                <h3 className="text-[11px] tracking-[0.15em] font-bold uppercase mb-3 text-gray-900">
                                    {service.title}
                                </h3>
                                <p className="text-[11px] leading-relaxed text-gray-500 max-w-50">
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;