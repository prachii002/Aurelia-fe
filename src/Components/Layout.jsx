import React, { createContext, useContext } from 'react';
import AllCard from '../Cards/AllCard';
import categoryData from '../Data/Category.json';


export const CategoryContext = createContext();

const Layout = () => {
    return (
        <CategoryContext.Provider value={categoryData}>
        <section className="max-w-[1440px] mx-auto px-6 py-20 bg-[#F9F6F3]">
            <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-serif tracking-[0.3em] text-gray-800 uppercase mb-4">
                    Shop by Category
                </h2>
                <div className="w-12 h-[1px] bg-gray-400 mx-auto"></div>
            </div>
            
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {categoryData.map((item) => (
                    <AllCard key={item.id} data={item} />
                ))}
            </div>
        </section>
        </CategoryContext.Provider>
    );
};

export default Layout;