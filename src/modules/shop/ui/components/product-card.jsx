"use client";
import {
    getCategoryTheme,
    getProductImage,
    getProductPrice,
    getProductComparePrice,
} from "@/modules/storefront/lib/demo-category-theme";
import { ShoppingCartIcon, Star, StarHalf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/Redux/hook/addToCartHook";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import { toast } from "react-hot-toast";
import { Heart } from "lucide-react";

export const ProductCard = ({ product, categoryName = "Collection" }) => {
    const theme = getCategoryTheme(categoryName);
    const averageRating = Number(product?.average_rating || 4.5);
    const dispatch = useDispatch();
    const { wishlist } = useSelector((state) => state.wishlist);
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const productImages = product?.product_images || [];
    const hasMultipleImages = productImages.length > 1;

    const currentImage =
        hasMultipleImages && isHovered
            ? productImages[1]?.product_image || getProductImage(product)
            : getProductImage(product);

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const token = localStorage.getItem("token");

        if (
            !token ||
            token === "null" ||
            token === "undefined" ||
            token === ""
        ) {
            alert("Please login first!");
            window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
            return;
        }

        dispatch(addWishlist(product.id));
        setIsWishlisted(!isWishlisted);
    };

    return (
        <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative">
                <Link href={`/product/${product.id}`}>
                    <div
                        className="relative aspect-[4/5] overflow-hidden bg-slate-100"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <Image
                            src={currentImage}
                            fill
                            className="object-cover transition duration-500 hover:scale-105"
                            alt={product?.name}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    </div>
                </Link>

                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeClass}`}
                    >
                        {categoryName}
                    </span>
                </div>

                <button
                    onClick={handleWishlist}
                    className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-110 ${
                        isWishlisted
                            ? "bg-red-500 text-white"
                            : "bg-white/90 text-slate-600 hover:bg-white hover:text-red-500"
                    }`}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill={isWishlisted ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                </button>

                {product?.is_new && (
                    <span className="absolute left-3 bottom-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                        New
                    </span>
                )}
            </div>

            <div className="p-4">
                <Link href={`/product/${product.id}`}>
                    <h2
                        className="mb-2 line-clamp-2 text-lg font-semibold text-slate-900"
                        title={product?.name}
                    >
                        {product?.name}
                    </h2>
                </Link>

                <p className="text-sm text-slate-500">{theme.eyebrow}</p>

                <div className="mt-3 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((i) => {
                            if (i <= Math.floor(averageRating)) {
                                return (
                                    <Star
                                        key={i}
                                        className="h-4 w-4 fill-amber-400 text-amber-400"
                                    />
                                );
                            }

                            if (
                                i === Math.ceil(averageRating) &&
                                averageRating % 1 !== 0
                            ) {
                                return (
                                    <StarHalf
                                        key={i}
                                        className="h-4 w-4 fill-amber-400 text-amber-400"
                                    />
                                );
                            }

                            return (
                                <Star
                                    key={i}
                                    className="h-4 w-4 text-amber-400"
                                />
                            );
                        })}
                    </div>

                    <p className="text-xs text-slate-500">
                        {averageRating.toFixed(1)} rating
                    </p>
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <p className={`text-xl font-bold ${theme.accentClass}`}>
                        ${getProductPrice(product)}
                    </p>
                    {getProductComparePrice(product) && (
                        <p className="text-sm text-slate-400 line-through">
                            ${getProductComparePrice(product)}
                        </p>
                    )}
                </div>

                {hasMultipleImages && (
                    <div className="mt-3 flex items-center gap-1">
                        {productImages.slice(0, 5).map((img, index) => (
                            <span
                                key={index}
                                className={`h-3 w-3 rounded-full border-2 transition-all ${
                                    (isHovered ? index === 1 : index === 0)
                                        ? "border-slate-900"
                                        : "border-transparent"
                                }`}
                                style={{
                                    backgroundColor:
                                        img.color_code || "#e7e2d9",
                                }}
                            />
                        ))}
                    </div>
                )}

                <div className="mt-4 flex gap-2">
                    <button className="rounded-2xl border border-slate-300 px-4 py-3 text-slate-700 transition hover:bg-slate-50">
                        <ShoppingCartIcon className="h-5 w-5" />
                    </button>
                    <Link
                        href={`/product/${product.id}`}
                        className={`flex-1 rounded-2xl px-3 py-3 text-center text-sm font-bold transition ${theme.buttonClass}`}
                    >
                        View Product
                    </Link>
                </div>
            </div>
        </div>
    );
};
