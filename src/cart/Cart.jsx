import React, { useContext } from "react";
import { AuthContext } from "../Store/Index";
import { Trash2 } from "lucide-react";

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useContext(AuthContext);
    return (
        <div className="bg-[#FDFBFA] min-h-screen flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-3xl flex flex-col">
            {/* HEADER */}
            <div className="border-b border-[#DCC7A1]/30 pb-6 mb-10 text-center">
            <h1 className="text-4xl font-serif italic text-[#3C3C3C] tracking-wide">
                Your Shopping Bag
            </h1>
            </div>

            {/* 2. Check the global cart state */}
            {cart && cart.length > 0 ? (
            <div className="flex flex-col gap-6">
                {cart.map((item) => (
                <div
                    key={item.id}
                    className="bg-white/50 backdrop-blur-sm p-6 flex justify-between items-center border border-[#F6F3F0] rounded-sm shadow-sm hover:shadow-md transition-shadow duration-500"
                >
                    {/* PRODUCT INFO */}
                    <div className="flex items-center gap-4">
                    <img
                        src={item.mainImage}
                        alt={item.title}
                        className="h-24 w-24 rounded-xl object-cover"
                    />
                    <div className="flex flex-col">
                        <span className="font-serif text-xl text-[#3C3C3C]">
                        {item.title}
                        </span>
                        <span className="text-[#DCC7A1] text-sm tracking-[0.2em] uppercase mt-1">
                        {item.category}
                        </span>
                        <span className="mt-2 text-sm font-semibold text-[#3C3C3C]">
                        ${item.price}
                        </span>
                    </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-4">
                    <div className="flex items-center border border-[#DCC7A1]/40 rounded-full px-3 py-1 gap-3">
                        {/* 2. Decrease Button */}
                        <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-[#3C3C3C] text-sm hover:text-[#DCC7A1]"
                        >
                        -
                        </button>

                        <span className="text-sm text-[#3C3C3C]">
                        {item.quantity || 1}
                        </span>

                        {/* 3. Increase Button */}
                        <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-[#3C3C3C] text-sm hover:text-[#DCC7A1]"
                        >
                        +
                        </button>
                    </div>

                    <button onClick={() => removeFromCart(item.id)}
                    className="text-[#3C3C3C] border-b border-[#DCC7A1] pb-1 hover:text-[#DCC7A1] transition-colors duration-300"
                    aria-label="Remove item"
>
    <Trash2 size={18} strokeWidth={1.5} />
</button>
                    </div>
                </div>
                ))}

                {/* CHECKOUT */}
                <div className="mt-10 pt-6 border-t border-[#DCC7A1]/30 flex justify-end">
                <button className="bg-[#DCC7A1] text-white px-10 py-3 uppercase text-xs tracking-[0.3em] hover:bg-[#c5b18d] transition-all duration-500 shadow-lg">
                    Checkout
                </button>
                </div>
            </div>
            ) : (
            <div className="text-center py-10">
                <p className="font-serif italic text-2xl text-[#3C3C3C]/60">
                Your bag is currently empty.
                </p>
                <button className="mt-6 text-[#DCC7A1] uppercase text-xs tracking-widest border-b border-[#DCC7A1] hover:text-[#3C3C3C] hover:border-[#3C3C3C] transition-colors duration-300">
                Continue Browsing
                </button>
            </div>
            )}
        </div>
        </div>
    );
};

export default Cart;
