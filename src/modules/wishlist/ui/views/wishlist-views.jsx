"use client";
import { addToCart } from "@/Redux/hook/addToCartHook";
import { getAllWishlist, removeWishlist } from "@/Redux/hook/wishlistHook";
import { ShoppingCart, X, Trash2, Heart, Eye, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const WishlistViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [loadingAddToCart, setLoadingAddToCart] = useState(null);

    const { wishlist, wishlistDelete, wishlistAdd } = useSelector((state) => state.wishlist);

    useEffect(() => {
        dispatch(getAllWishlist());
    }, [wishlistDelete, wishlistAdd]);

    useEffect(() => {
        if (wishlistDelete?.message) {
            toast.success(wishlistDelete?.message);
        }
    }, [wishlistDelete]);

    const handelAddRemoveFromWishlist = (id) => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push(`/login?redirect=/wishlist`);
            return;
        }
        dispatch(removeWishlist(id));
    };

    const handleAddToCart = (productId, product) => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push(`/login?redirect=/wishlist`);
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
        <div className="min-h-screen bg-stone-50">
            <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 py-12 text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">My Wishlist</h2>
                <p className="text-white/70 font-medium">
                    Home <span className="mx-2">/</span> Wishlist
                </p>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-10">
                {wishlist?.wishlist?.length === 0 ? (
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
                ) : (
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
                                    {wishlist?.wishlist?.map((item, i) => {
                                        const product = item?.product;
                                        const outOfStock = isOutOfStock(product);
                                        const onSale = isOnSale(product);
                                        const discountedPrice = calculateDiscountedPrice(product);

                                        return (
                                            <tr
                                                key={i}
                                                className="hover:bg-stone-50 transition-colors"
                                            >
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                                                            {product?.image_url ? (
                                                                <Image
                                                                    src={product.image_url}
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
                                                            {product?.category?.name && (
                                                                <p className="text-sm text-stone-500">
                                                                    Category: {product.category.name}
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
                                                            onClick={() => handleAddToCart(item?.product_id, product)}
                                                            disabled={outOfStock || loadingAddToCart === item?.product_id}
                                                            className={`p-2.5 rounded-full transition-colors ${
                                                                outOfStock
                                                                    ? "bg-stone-100 cursor-not-allowed"
                                                                    : loadingAddToCart === item?.product_id
                                                                    ? "bg-orange-100 cursor-wait"
                                                                    : "bg-orange-100 hover:bg-orange-200"
                                                            }`}
                                                            title={outOfStock ? "Out of Stock" : "Add to Cart"}
                                                        >
                                                            {loadingAddToCart === item?.product_id ? (
                                                                <span className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
                                                            ) : (
                                                                <ShoppingCart className={`w-5 h-5 ${outOfStock ? "text-stone-400" : "text-orange-600"}`} />
                                                            )}
                                                        </button>
                                                        <button
                                                            onClick={() => handelAddRemoveFromWishlist(item?.product_id)}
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
                )}

                {wishlist?.wishlist?.length > 0 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-stone-300 hover:border-stone-400 text-stone-700 font-semibold rounded-lg transition-all duration-300"
                        >
                            <ArrowRight className="w-5 h-5 rotate-180" />
                            Continue Shopping
                        </Link>
                        <button
                            onClick={() => router.push("/checkout")}
                            className="inline-flex items-center gap-2 px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
                        >
                            Proceed to Checkout
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};