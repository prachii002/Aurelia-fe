import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ShoppingBag, ChevronRight, Truck, ShieldCheck } from "lucide-react";
import { AuthContext } from "../Store/Index";
import Wishlist from "../cart/Wishlist";

const ProductDetails = ({ products }) => {
    const { id } = useParams();
    const { addToCart } = useContext(AuthContext);
    const ring = products?.find((item) => String(item.id) === String(id));
    const addCart = (e, data) => {
        e.preventDefault(); // Prevents link navigation
        e.stopPropagation(); // Prevents event bubbling
        setCart((prev) => [data, ...prev]);
    };
    if (!ring) return <div className="py-20 text-center">Product not found.</div>;
    return (
        <div className="min-h-screen bg-[#FDFBFA] pt-20">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
            {/* Breadcrumbs */}
            <nav className="mb-8 flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-400">
            <span>Home</span> <ChevronRight size={12} />
            <span>{ring.category}</span> <ChevronRight size={12} />
            <span className="text-stone-900">{ring.title}</span>
            </nav>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left: Image Section */}
            <div className="relative overflow-hidden rounded-3xl bg-[#F6F3F0]">
                <div className="absolute top-6 right-6 z-10 scale-125">
                <Wishlist product={ring} />
                </div>
                <img
                src={ring.mainImage}
                alt={ring.title}
                className="h-full w-full object-cover"
                />
            </div>

            {/* Right: Details Section */}
            <div className="flex flex-col justify-center py-4">
                <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                {ring.category}
                </p>
                <h1 className="mt-4 font-serif text-4xl tracking-wide text-stone-900">
                {ring.title}
                </h1>
                <p className="mt-6 text-2xl font-light text-stone-800">
                ${ring.price}
                </p>

                <div className="mt-8 border-t border-stone-200 pt-8">
                <p className="leading-relaxed text-stone-600">
                    {ring.description ||
                    "A masterpiece of minimalist design, crafted to bring a touch of elegance to your everyday ensemble."}
                </p>
                </div>

                {/* Action Buttons */}
                <button
                onClick={() => addToCart(ring)}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-stone-900 py-4 text-white"
                >
                <ShoppingBag size={18} />
                Add to Bag
                </button>

                {/* Trust Badges */}
                <div className="mt-12 grid grid-cols-2 gap-4 border-t border-stone-100 pt-8">
                <div className="flex items-center gap-3">
                    <Truck size={20} className="text-stone-400" />
                    <span className="text-xs text-stone-500">
                    Free Express Delivery
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <ShieldCheck size={20} className="text-stone-400" />
                    <span className="text-xs text-stone-500">2 Year Warranty</span>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default ProductDetails;
