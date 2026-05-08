import React, { useContext } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AuthContext } from '../Store/Index';
import Wishlist from '../cart/Wishlist';
import { Link } from 'react-router-dom';

const RingProductCard = ({ ring }) => {
const { addToCart,setWishlist } = useContext(AuthContext);

    const addCart = (e, data) => {
        e.preventDefault();   
        e.stopPropagation();  
        addToCart(data); 
    };
  // Safety check: if data didn't load, don't break the page
    if (!ring) return null;

    return (
        <div className="group relative w-full overflow-hidden rounded-2xl bg-[#FDFBFA] shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1">

        {/* Wishlist Button */}
        
        <Wishlist product={ring} />

        <Link to={`/product/${ring.id}`} className="block"> 
                
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F6F3F0]">
                    <img
                        src={ring.mainImage} 
                        alt={ring.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=Ring+Image"; }}
                    />
            
            <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                        <button 
                onClick={(e) => addCart(e, ring)} 
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-sm font-medium text-white hover:bg-stone-800"
            >
                <ShoppingBag size={16} />
                Quick Add
            </button>
                    </div>
        </div>

        {/* Product Details */}
        <div className="p-5 text-center">
            <h3 className="font-serif text-lg tracking-wide text-stone-800">
            {ring.title}
            </h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-stone-400">
            {ring.category}
            </p>
            <div className="mt-3">
            <span className="text-sm font-semibold text-stone-900">${ring.price}</span>
            </div>
        </div>
        </Link>
        </div>
    );
};

export default RingProductCard;



