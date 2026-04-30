import React, { useState, useEffect } from "react";
import WorldOfAData from '../Data/WorldOfA.json';

const World = () => {
    const [content, setContent] = useState(null);
    
    useEffect(() => {
        setContent(WorldOfAData);
    }, []);

    // 1. Loader/Safety Check
    if (!content || !content.sections) return <div className="h-screen bg-[#F9F6F3]"></div>;
    
    const { title, sections } = content;

    return (
        <section className="w-full bg-[#F9F6F3] py-24">
        <div className="max-w-[1440px] mx-auto px-8"></div>
            {/* Centered Header */}
            <header className="mb-20 text-center">
                    <h2 className="text-3xl font-light tracking-[0.4em] uppercase text-slate-900">{title}</h2>
                    <div className="w-12 h-[1px] bg-black mx-auto mt-4 opacity-20"></div>
                </header>
            {/* Asymmetric Editorial Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* LEFT SIDE: Large Feature */}
                {sections[0] && (
                    <div className="lg:col-span-6 group cursor-pointer">
                        <div className="relative overflow-hidden h-[400px] lg:h-[700px] bg-gray-50">
                            <img 
                                src={sections[0].image} 
                                alt={sections[0].tag} 
                                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                            />
                        </div>
                        <div className="mt-8">
                            <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase mb-2">{sections[0].tag}</p>
                            <h3 className="text-4xl font-serif text-slate-900 mb-4 italic">{sections[0].title}</h3>
                            <p className="text-gray-600 leading-relaxed max-w-xl text-lg mb-6">{sections[0].description}</p>
                            <button className="border-b border-black pb-1 text-xs uppercase tracking-widest hover:opacity-50 transition-all">
                                {sections[0].cta}
                            </button>
                        </div>
                    </div>
                )}

                {/* RIGHT SIDE */}
                <div className="lg:col-span-5 flex flex-col gap-12">
                    {[1, 2,3].map((index) => (
                        sections[index] && (
                            <div key={index} className={`group cursor-pointer flex gap-6 items-start ${index === 2 ? 'pt-10 border-t border-gray-100' : ''}`}>
                                {/* Image */}
                                <div className="relative overflow-hidden w-64 h-64 flex-shrink-0 bg-gray-50 aspect-square">
                                    <img 
                                        src={sections[index].image} 
                                        alt={sections[index].tag} 
                                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                                    />
                                </div>
                                
                                {/* Content Side */}
                                <div className="flex-1">
                                    <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase">{sections[index].tag}</p>
                                    <h3 className="text-xl font-serif mt-1 mb-2">{sections[index].title}</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm mb-4 line-clamp-3">
                                        {sections[index].description}
                                    </p>
                                    <button className="text-[10px] font-medium uppercase tracking-widest underline underline-offset-4 hover:opacity-60 transition-opacity">
                                        {sections[index].cta}
                                    </button>
                                </div>
                            </div>
                        )
                    ))}
                </div>
            </div>
        </section>
    );
};

export default World;