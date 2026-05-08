import React, { useContext } from "react";
import { AuthContext } from "../Store/Index";
import { Heart } from "lucide-react";

const Wishlist = ({ product }) => {
    const { wishlist, setWishlist } = useContext(AuthContext);
    if (!product) return null;

    // CHECK IF PRODUCT EXISTS
    const isWishlisted = wishlist.find(
        (item) => item && item.id === product.id
    );

    // ADD PRODUCT
    const addWishlist = () => {

        const alreadyExists = wishlist.find(
            (item) => item && item.id === product.id
        );

        if (!alreadyExists) {

            setWishlist((prev) => [...prev, product]);

        }
    };
    // REMOVE PRODUCT
    const removeWishlist = () => {

        const updatedWishlist = wishlist.filter(
            (item) => item.id !== product.id
        );

        setWishlist(updatedWishlist);
    };

    // TOGGLE
    const toggleWishlist = () => {

        if (isWishlisted) {

            removeWishlist();

        } else {

            addWishlist();

        }
    };

    return (

        <button
            onClick={toggleWishlist}
            className={`
                absolute right-4 top-4 z-10 
                rounded-full p-2 backdrop-blur-md
                transition-all duration-300

                ${
                    isWishlisted
                    ? "bg-rose-500 text-white shadow-lg scale-110"
                    : "bg-white/80 text-stone-400 hover:text-rose-400"
                }
            `}
        >

            <Heart
                size={18}
                fill={isWishlisted ? "currentColor" : "none"}
            />

        </button>
    );
};

export default Wishlist;