import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import { AuthContext } from "../Store/Index";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { user, logout ,cart, wishlist} = useContext(AuthContext);
    

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Collection", path: "/collection" },
        { name: "Engagement", path: "/engagement" },
        { name: "New Arrivals", path: "/new-arrivals" },
        { name: "Gifting", path: "/gifting" },
        { name: "About Us", path: "/about-us" },
    ];

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const textColor = isScrolled ? "text-black" : "text-white";

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 h-20 md:h-24 flex items-center px-6 md:px-10 transition-all duration-300">
                {/* Background Layer */}
                <div className={`absolute inset-0 -z-10 transition-all duration-500 ${
                    isScrolled ? "bg-white shadow-md" : "bg-linear-to-b from-black/50 to-transparent"
                }`} />

                {/* Left: Menu Toggle */}
                <div className="flex-1">
                    <button onClick={() => setIsMenuOpen(true)} className={`text-2xl hover:text-secondary transition-colors ${textColor}`}>
                        <FiMenu />
                    </button>
                </div>

                {/* Center: Brand Logo */}
                <div className="text-center">
                    <h1 className={`text-xl md:text-3xl font-serif tracking-[0.3em] transition-colors duration-500 ${textColor}`}>
                        AURÉLIA
                    </h1>
                    <p className="text-[8px] tracking-[0.4em] text-secondary uppercase mt-0.5">Fine Jewellery</p>
                </div>

                {/* Right: Action Icons */}
                <div className={`flex-1 flex justify-end items-center space-x-6 text-xl transition-colors duration-500 ${textColor}`}>
                    <FiSearch className="cursor-pointer hover:text-secondary" />

                    
                    <Link to="/wishlist" className="relative cursor-pointer group hidden md:block">
    <FiHeart className="group-hover:text-secondary" />

    {wishlist?.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-rose-500 text-white font-bold text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
            {wishlist.length}
        </span>
    )}

</Link>
                    
                    {user ? (
                        <div className="flex items-center space-x-4">
                            <span className="text-[10px] tracking-[0.2em] uppercase opacity-70">
                                {user.email}
                            </span>
                            <span className="h-3 w-[1px] bg-gray-400"></span>
                            <button 
                                onClick={logout} 
                                className="text-[10px] tracking-[0.2em] uppercase font-bold hover:text-secondary transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/log-in" className="hover:text-secondary">
                            <FiUser />
                        </Link>
                    )}

                    <Link to="/cart" className="relative cursor-pointer group">
                        <FiShoppingBag className="group-hover:text-secondary" />
                        {cart?.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white font-bold text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
                                {cart.length}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* FULLSCREEN OVERLAY MENU */}
            <div className={`fixed inset-0 z-60 transition-all duration-700 ease-in-out ${
                isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}>
                <div 
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    onClick={() => setIsMenuOpen(false)}
                />
                
                <div className="relative w-full max-w-sm h-full bg-secondary p-10 flex flex-col">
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