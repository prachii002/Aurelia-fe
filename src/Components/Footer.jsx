import React from 'react';

const Footer = () => {
    return (
        <footer className="text-gray-800 body-font bg-white border-t border-gray-100 uppercase">
    
        <div className="container px-5 py-7.5 mx-auto">
            <div className="flex flex-col items-center text-center">
            <h2 className="tracking-[0.2em] text-sm font-semibold mb-8 text-gray-900">
                SUBSCRIBE TO OUR NEWSLETTER
            </h2>
            <div className="flex w-full md:w-1/2 justify-center items-end border-b border-gray-300 pb-2">
                <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-none focus:ring-0 text-sm outline-none py-1 px-2 placeholder-gray-400 italic"
                />
                <button className="text-xs tracking-widest font-bold bg-gray-900 text-white px-8 py-3 hover:bg-gray-700 transition-colors">
                SUBSCRIBE
                </button>
            </div>
            </div>
        </div>

        {/* 2. MAIN LINKS SECTION */}
        <div className="container px-5 py-12 mx-auto border-t border-gray-100">
            <div className="flex flex-wrap md:text-left text-center">
            
            
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                <h2 className="font-bold text-gray-900 tracking-widest text-xs mb-6">CUSTOMER CARE</h2>
                <nav className="list-none mb-10 space-y-3">
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">CONTACT US</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">CALL NOW: +91 11 4678 8888</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">FAQ</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">SITEMAP</a></li>
                </nav>
            </div>

            
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="font-bold text-gray-900 tracking-widest text-xs mb-6">OUR COMPANY</h2>
            <nav className="list-none mb-10 space-y-3">
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">FIND A BOUTIQUE ↗</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">CAREERS ↗</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">SOCIAL RESPONSIBILITY</a></li>
                </nav>
            </div>

            
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                <h2 className="font-bold text-gray-900 tracking-widest text-xs mb-6">LEGAL AREA</h2>
                <nav className="list-none mb-10 space-y-3">
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">TERMS OF USE</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">PRIVACY POLICY</a></li>
                <li><a className="text-gray-600 hover:text-black text-xs transition-colors" href="/#">CREDITS</a></li>
                </nav>
            </div>

            
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                <h2 className="font-bold text-gray-900 tracking-widest text-xs mb-6">FOLLOW US</h2>
                <div className="flex justify-center md:justify-start space-x-6 text-gray-800">
            
                <a href="/#" className="hover:text-gray-500"><i className="fab fa-instagram"></i></a>
                <a href="/#" className="hover:text-gray-500"><i className="fab fa-facebook-f"></i></a>
                <a href="/#" className="hover:text-gray-500"><i className="fab fa-twitter"></i></a>
                <a href="/#" className="hover:text-gray-500"><i className="fab fa-youtube"></i></a>
                </div>
            </div>

            </div>
        </div>

        
        <div className="py-8 flex justify-center border-t border-gray-100">
            <p className="text-[10px] tracking-[0.3em] text-gray-400">AURÉLIA FINE JEWELLERY</p>
        </div>
        </footer>
    );
};

export default Footer;