import React from "react";
import RingProductCard from "../Cards/ProductCard";
import RingsData from "../Data/Rings.json";


const CollectionPage = () => {
    return (
        <div className="pt-20 flex w-full items-center pb-20 flex-col bg-secondary min-h-screen">
        {/* Header Section */}
        <div className="px-6 py-12 border-b border-gray-100">
            <h1 className="text-4xl font-serif text-stone-900">Rings</h1>
            <p className="text-sm text-stone-500 uppercase tracking-widest mt-2">
            {RingsData.length} Results Found
            </p>
        </div>

        {/* Product Grid */}
        <div className="max-w-350 mx-auto px-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-30 gap-25">
            {RingsData.map((ring) => (
                <RingProductCard key={ring.id} ring={ring} />
            ))}
            </div>
        </div>
        </div>
    );
};

export default CollectionPage;
