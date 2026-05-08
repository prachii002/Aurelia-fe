import React, { useContext } from "react";
import { AuthContext } from "../Store/Index";
import { Minus, Plus, Trash2 } from "lucide-react";

const WishlistPage = () => {

    const { wishlist, setWishlist ,cart , setCart} = useContext(AuthContext);

    // REMOVE ITEM
    const removeWishlist = (id) => {
        const updated = wishlist.filter(
            (item) => item.id !== id
        );
    setWishlist(updated);
    };

const addToCart = (product) => {
    const alreadyInCart = cart.find(
        (item) => item.id === product.id
    );
    if (!alreadyInCart) {
        setCart((prev) => [...prev, product]);
    }

};
    return (

        <div className="min-h-screen bg-[#F8F6F4] pt-32 px-4 md:px-10">

            {/* HEADING */}
            <div className="mb-12 flex items-center justify-between">

                <div>
                    <h1 className="text-3xl md:text-4xl font-serif tracking-[0.2em] text-stone-800">
                        Wishlist
                    </h1>

                    <p className="mt-2 text-xs uppercase tracking-[0.3em] text-stone-400">
                        Saved Luxury Pieces
                    </p>
                </div>

                <div className="text-sm tracking-[0.2em] text-stone-500 uppercase">
                    {wishlist.length} Items
                </div>

            </div>

            {/* EMPTY */}
            {
                wishlist.length === 0 ? (

                    <div className="flex h-[50vh] items-center justify-center rounded-3xl bg-white shadow-sm">

                        <div className="text-center">

                            <h2 className="font-serif text-2xl text-stone-700">
                                Your Wishlist is Empty
                            </h2>

                            <p className="mt-3 text-sm tracking-[0.2em] uppercase text-stone-400">
                                Save your favourite jewellery pieces
                            </p>

                        </div>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {wishlist.map((item) => (

                            <div
                                key={item.id}
                                className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                            >

                                {/* IMAGE */}
                                <div className="relative overflow-hidden">

                                    <img
                                        src={item.mainImage}
                                        alt={item.title}
                                        className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* REMOVE BUTTON */}
                                    <button
                                        onClick={() => removeWishlist(item.id)}
                                        className="absolute right-4 top-4 rounded-full bg-white/90 p-3 text-stone-500 backdrop-blur-md transition hover:bg-rose-500 hover:text-white"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                                {/* CONTENT */}
                                <div className="p-6">

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <h2 className="font-serif text-xl text-stone-800">
                                                {item.title}
                                            </h2>

                                            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-stone-400">
                                                {item.category}
                                            </p>

                                        </div>

                                        <p className="text-lg font-semibold text-stone-900">
                                            ${item.price}
                                        </p>

                                    </div>

                                    {/* ACTIONS */}
                                    <div className="mt-6 flex items-center justify-between">

                                        {/* ADD TO CART */}
                                        
                                        <button
    onClick={() => addToCart(item)}
    className="rounded-full bg-stone-900 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-stone-700"
>
    Add to Cart

</button>
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )
            }

        </div>

    );
};

export default WishlistPage;