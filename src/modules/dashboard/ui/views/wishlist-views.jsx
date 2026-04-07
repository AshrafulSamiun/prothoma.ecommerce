"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { addToCart } from "@/Redux/hook/addToCartHook";
import { getAllWishlistByUser, removeWishlist } from "@/Redux/hook/wishlistHook";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { ShoppingCart, Trash2, Eye, ArrowRight, Heart } from "lucide-react";

export const WishlistViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [loadingAddToCart, setLoadingAddToCart] = useState(null);
    
    const { wishlist, wishlistDelete, wishlistAdd } = useSelector((state) => state.wishlist);

    useEffect(() => {
        dispatch(getAllWishlistByUser());
    }, [wishlistDelete, wishlistAdd]);

    useEffect(() => {
        if (wishlistDelete?.message) {
            toast.success(wishlistDelete?.message);
        }
    }, [wishlistDelete]);

    const handleRemoveFromWishlist = (id) => {
        dispatch(removeWishlist(id));
    };

    const handleAddToCart = (productId) => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push(`/login?redirect=/dashboard/wishlist`);
            return;
        }

        setLoadingAddToCart(productId);
        dispatch(addToCart(productId, 1))
            .then(() => {
                toast.success("Added to cart successfully!");
                dispatch(removeWishlist(productId));
            })
            .catch(() => {
                toast.error("Failed to add to cart");
            })
            .finally(() => {
                setLoadingAddToCart(null);
            });
    };

    const isOutOfStock = (product) => {
        return !product?.stock || Number(product?.stock) <= 0;
    };

    const isOnSale = (product) => {
        return product?.discount > 0;
    };

    const calculateDiscountedPrice = (product) => {
        if (!product?.price) return 0;
        const discount = product?.discount || 0;
        return product.price - (product.price * discount) / 100;
    };

    return (
        <div>
            <Breadcrumb
                firstValue="User Wishlist"
                mainValue="Home / Dashboard / Wishlist"
            />

            <div className="mt-5">
                {wishlist?.status && wishlist?.wishlist?.length > 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px]">
                                <thead className="bg-stone-900 text-white">
                                    <tr>
                                        <th className="py-4 px-6 text-left font-semibold text-sm uppercase tracking-wider">
                                            Product
                                        </th>
                                        <th className="py-4 px-6 text-center font-semibold text-sm uppercase tracking-wider">
                                            Price
                                        </th>
                                        <th className="py-4 px-6 text-center font-semibold text-sm uppercase tracking-wider">
                                            Stock Status
                                        </th>
                                        <th className="py-4 px-6 text-center font-semibold text-sm uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200">
                                    {wishlist?.wishlist?.map((product, i) => {
                                        if (!product) return null;
                                        
                                        const outOfStock = isOutOfStock(product);
                                        const onSale = isOnSale(product);
                                        const discountedPrice = calculateDiscountedPrice(product);
                                        const productImage = product?.product_images?.[0]?.product_image || product?.image_url;

                                        return (
                                            <tr
                                                key={i}
                                                className="hover:bg-stone-50 transition-colors"
                                            >
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                                                            {productImage ? (
                                                                <Image
                                                                    src={productImage}
                                                                    alt={product?.name || "Product"}
                                                                    fill
                                                                    className="object-cover hover:scale-110 transition-transform duration-300"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-stone-400">
                                                                    No Image
                                                                </div>
                                                            )}
                                                            {onSale && (
                                                                <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                                                                    {product?.discount}% OFF
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <Link
                                                                href={`/product/${product?.id}`}
                                                                className="text-lg font-bold text-stone-900 hover:text-orange-600 transition-colors line-clamp-2"
                                                            >
                                                                {product?.name || "Unknown Product"}
                                                            </Link>
                                                            <p className="text-sm text-stone-500 mt-1">
                                                                {product?.sku ? `SKU: ${product.sku}` : "No SKU"}
                                                            </p>
                                                            {product?.category_name && (
                                                                <p className="text-sm text-stone-500">
                                                                    Category: {product.category_name}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <div className="flex flex-col items-center">
                                                        {onSale ? (
                                                            <>
                                                                <span className="text-xl font-bold text-orange-600">
                                                                    ${discountedPrice?.toFixed(2)}
                                                                </span>
                                                                <span className="text-sm text-stone-400 line-through">
                                                                    ${product?.price}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-xl font-bold text-stone-900">
                                                                ${product?.price || "0.00"}
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    {outOfStock ? (
                                                        <span className="inline-flex items-center gap-1 px-4 py-2 bg-red-100 text-red-700 rounded-full font-medium text-sm">
                                                            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                                            Out of Stock
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium text-sm">
                                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                            In Stock ({product?.stock || 0})
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <Link
                                                            href={`/product/${product?.id}`}
                                                            className="p-2.5 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
                                                            title="View Product"
                                                        >
                                                            <Eye className="w-5 h-5 text-stone-600" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleAddToCart(product?.id)}
                                                            disabled={outOfStock || loadingAddToCart === product?.id}
                                                            className={`p-2.5 rounded-full transition-colors ${
                                                                outOfStock
                                                                    ? "bg-stone-100 cursor-not-allowed"
                                                                    : loadingAddToCart === product?.id
                                                                    ? "bg-orange-100 cursor-wait"
                                                                    : "bg-orange-100 hover:bg-orange-200"
                                                            }`}
                                                            title={outOfStock ? "Out of Stock" : "Add to Cart"}
                                                        >
                                                            {loadingAddToCart === product?.id ? (
                                                                <span className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
                                                            ) : (
                                                                <ShoppingCart className={`w-5 h-5 ${outOfStock ? "text-stone-400" : "text-orange-600"}`} />
                                                            )}
                                                        </button>
                                                        <button
                                                            onClick={() => handleRemoveFromWishlist(product?.id)}
                                                            className="p-2.5 bg-red-100 hover:bg-red-200 rounded-full transition-colors"
                                                            title="Remove from Wishlist"
                                                        >
                                                            <Trash2 className="w-5 h-5 text-red-600" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                        <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart className="w-12 h-12 text-orange-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-stone-900 mb-3">
                            Your Wishlist is Empty
                        </h3>
                        <p className="text-stone-600 mb-8 max-w-md mx-auto">
                            Looks like you haven't added any items to your wishlist yet. Start shopping to save your favorite products!
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300"
                        >
                            Start Shopping
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};