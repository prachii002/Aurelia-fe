import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Collection", path: "/collection" },
        { name: "Engagement", path: "/engagement" },
        { name: "New Arrivals", path: "/new-arrivals" },
        { name: "Gifting", path: "/gifting" },
        { name: "About Us", path: "/about-us" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
                {/* Dynamic Background */}
                <div className={`absolute inset-0 -z-10 h-full transition-all duration-500 ${
                    isScrolled ? "bg-white/10 backdrop-blur-sm shadow-sm" : "bg-gradient-to-b from-black/50 to-transparent"
                }`} />

                <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">
                    
                    {/* LEFT: Menu Toggle Icon */}
                    <div className="flex-1 flex items-center">
                        <button 
                            onClick={() => setIsMenuOpen(true)}
                            className={`text-2xl transition-colors duration-500 hover:text-secondary ${
                                isScrolled ? "text-black" : "text-white"
                            }`}
                        >
                            <FiMenu />
                        </button>
                        <span className={`hidden md:block text-[10px] tracking-[0.3em] uppercase ml-4 transition-colors ${
                            isScrolled ? "text-gray-500" : "text-white/80"
                        }`}></span>
                    </div>

                    {/* CENTER: Logo */}
                    <div className="text-center flex flex-col items-center">
                        <h1 className={`text-xl md:text-3xl font-serif tracking-[0.3em] transition-colors duration-500 ${
                            isScrolled ? "text-black" : "text-white"
                        }`}>
                            AURÉLIA
                        </h1>
                        <p className="text-[8px] md:text-[9px] tracking-[0.4em] text-secondary uppercase mt-0.5">Fine Jewellery</p>
                    </div>

                    {/* RIGHT: Social Icons */}
                    <div className={`flex-1 flex items-center justify-end space-x-6 text-lg md:text-xl transition-colors duration-500 ${
                        isScrolled ? "text-black" : "text-white"
                    }`}>
                        <Link to="/search" className="hover:text-secondary"><FiSearch /></Link>
                        <Link to="/profile" className="hover:text-secondary transition-colors">
        <FiUser />
    </Link>
                        <Link to="/wishlist" className="hover:text-secondary hidden md:block"><FiHeart /></Link>
                        <div className="relative cursor-pointer group">
                            <FiShoppingBag className="group-hover:text-secondary" />
                            <span className="absolute -top-2 -right-2 bg-secondary text-white font-bold text-[8px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* FULLSCREEN OVERLAY MENU */}
            <div className={`fixed inset-0 z-[60] transition-all duration-700 ease-in-out ${
                isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}>
                {/* Backdrop Blur */}
                <div 
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    onClick={() => setIsMenuOpen(false)}
                />
                
                {/* Sidebar Content */}
                <div className="relative w-full max-w-sm h-full bg-[#F9F6F3] p-10 flex flex-col">
                    <button 
                        onClick={() => setIsMenuOpen(false)}
                        className="text-2xl self-end text-gray-800 hover:text-black transition-colors"
                    >
                        <FiX />
                    </button>

                    <nav className="mt-16 flex flex-col space-y-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-sm tracking-[0.4em] font-serif uppercase text-gray-800 hover:text-black transition-all hover:translate-x-2"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Footer of Menu */}
                    <div className="mt-auto border-t border-gray-200 pt-8">
                        <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase">Customer Service</p>
                        <p className="text-[11px] tracking-[0.1em] text-gray-700 mt-2">contact@aurelia.com</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Header;