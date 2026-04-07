"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import ImageZoom from "react-image-zooom";
import { getProductPrice } from "@/modules/storefront/lib/demo-category-theme";
import {
    Heart,
    ShoppingCartIcon,
    Star,
    StarHalf,
    Share2Icon,
    Truck,
    ArrowRightLeftIcon,
    FileQuestionIcon,
} from "lucide-react";

const DEFAULT_IMAGE = "/banner-left.png";

const getImageSrc = (src) => src && src.trim() !== "" ? src : DEFAULT_IMAGE;

export const ProductLayoutNew = ({ product, variants, colors, sizes, currentPrice, currentComparePrice, currentTheme, categoryName, onAddToCart, onAddWishlist, onBuyNow, relatedProducts, colorId, setColorId, sizeId, setSizeId, variantId, setVariantId, qty, setQty }) => {
    const [index, setIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();

    const increment = () => setQty(qty + 1);
    const decrement = () => qty > 1 && setQty(qty - 1);

    const handleWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        onAddWishlist?.();
    };

    const currentVariant = variants?.variants?.find(
        (item) => Number(item.size_id) === Number(sizeId) && Number(item.color_id) === Number(colorId)
    );

    const averageRating = product?.reviews?.average_rating || 4.5;

    return (
        <div className="bg-gradient-to-br from-rose-50 via-white to-orange-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl">
                            <ImageZoom
                                src={getImageSrc(product?.product_images?.[index]?.product_image)}
                                className="w-full h-[500px] object-cover"
                                zoom={300}
                            />
                            <div className="absolute top-4 right-4">
                                <button
                                    onClick={handleWishlist}
                                    className="rounded-full bg-white/90 p-3 shadow-lg hover:bg-white hover:scale-110 transition"
                                >
                                    <Heart className="h-6 w-6 text-rose-500" />
                                </button>
                            </div>
                        </div>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {product?.product_images?.map((image, i) => (
                                <button
                                    key={i}
                                    onClick={() => setIndex(i)}
                                    className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden transition-all ${index === i ? "ring-4 ring-rose-500" : "opacity-70 hover:opacity-100"}`}
                                >
                                    <Image
                                        src={getImageSrc(image.product_image)}
                                        alt={product?.name}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="inline-flex rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-200">
                            ✨ New Arrival
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900">{product?.name}</h1>
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className={`h-5 w-5 ${i <= Math.floor(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                                ))}
                            </div>
                            <span className="text-gray-500">({product?.reviews?.total_reviews} reviews)</span>
                        </div>
                        <div className="flex items-baseline gap-4">
                            <span className="text-3xl font-bold text-rose-600">${currentPrice}</span>
                            {currentComparePrice && (
                                <span className="text-xl text-gray-400 line-through">${Number(currentComparePrice).toFixed(2)}</span>
                            )}
                            {currentComparePrice && currentPrice < currentComparePrice && (
                                <span className="bg-rose-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {Math.round((1 - currentPrice / currentComparePrice) * 100)}% OFF
                                </span>
                            )}
                        </div>
                        <p className="text-gray-600 leading-relaxed">{product?.description?.slice(0, 200)}...</p>

                        <div className="space-y-4 bg-white rounded-2xl p-6 shadow-lg">
                            <div>
                                <label className="font-semibold text-gray-700 mb-2 block">Color:</label>
                                <div className="flex gap-3">
                                    {[...new Set(variants?.variants?.map((v) => v?.color_id))].map((colorIdValue, idx) => {
                                        const color = colors?.colors?.find((c) => Number(c?.id) === Number(colorIdValue));
                                        return (
                                            <button
                                                key={colorIdValue || idx}
                                                onClick={() => {
                                                    const firstVariantWithColor = variants?.variants?.find(v => Number(v.color_id) === Number(colorIdValue));
                                                    setColorId(colorIdValue);
                                                    if (firstVariantWithColor) {
                                                        setSizeId(firstVariantWithColor.size_id);
                                                        setVariantId(firstVariantWithColor.id);
                                                    }
                                                }}
                                                className={`w-10 h-10 rounded-full border-4 transition-all ${colorId === colorIdValue ? "ring-4 ring-rose-500 ring-offset-2" : "border-gray-200"}`}
                                                style={{ backgroundColor: color?.code }}
                                                title={color?.name || colorIdValue}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div>
                                <label className="font-semibold text-gray-700 mb-2 block">Size:</label>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(variants?.variants?.filter((v) => Number(v?.color_id) === Number(colorId)).map((v) => v?.size_id))].map((usizeId, idx) => {
                                        const size = sizes?.sizes?.find((s) => Number(s?.id) === Number(usizeId));
                                        const sizeLabel = size?.code || size?.name || usizeId;
                                        return (
                                            <button
                                                key={usizeId || idx}
                                                onClick={() => {
                                                    setSizeId(usizeId);
                                                    const variant = variants?.variants?.find((v) => Number(v?.size_id) === Number(usizeId) && Number(v?.color_id) === Number(colorId));
                                                    setVariantId(variant?.id);
                                                }}
                                                className={`px-4 py-2 rounded-xl font-semibold transition-all ${Number(sizeId) === Number(usizeId) ? "bg-rose-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                                            >
                                                {sizeLabel}
                                                {size?.code}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="font-semibold text-gray-700">Quantity:</label>
                                <div className="flex items-center border rounded-xl">
                                    <button onClick={decrement} className="px-4 py-2 text-xl font-bold hover:bg-gray-100">-</button>
                                    <span className="px-4 py-2 font-semibold">{qty}</span>
                                    <button onClick={increment} className="px-4 py-2 text-xl font-bold hover:bg-gray-100">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={onAddToCart} className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition">
                                <ShoppingCartIcon className="h-6 w-6" /> Add to Cart
                            </button>
                            <button onClick={onBuyNow} className="bg-gray-900 hover:bg-gray-800 text-white py-4 px-6 rounded-2xl font-bold text-lg transition">
                                Buy Now
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Truck className="h-5 w-5 text-rose-500" /> Free Shipping
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <ArrowRightLeftIcon className="h-5 w-5 text-rose-500" /> 30-Day Returns
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <TabsLayout product={product} currentTheme={currentTheme} relatedProducts={relatedProducts} currentTheme={currentTheme} />
                </div>
            </div>
        </div>
    );
};

export const ProductLayoutClothes = ({ product, variants, colors, sizes, currentPrice, currentComparePrice, currentTheme, categoryName, onAddToCart, onAddWishlist, onBuyNow, relatedProducts, colorId, setColorId, sizeId, setSizeId, variantId, setVariantId, qty, setQty }) => {
    const [index, setIndex] = useState(0);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(0);

    const handleWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        onAddWishlist?.();
    };

    const averageRating = product?.reviews?.average_rating || 4.5;

    return (
        <div className="bg-stone-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-7">
                        <div className="sticky top-8">
                            <div className="relative aspect-[4/5] bg-white rounded-2xl overflow-hidden shadow-xl">
                                <ImageZoom
                                    src={getImageSrc(product?.product_images?.[selectedImage]?.product_image)}
                                    className="w-full h-full object-cover cursor-zoom-in"
                                    zoom={200}
                                />
                                <button
                                    onClick={handleWishlist}
                                    className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:scale-110 transition"
                                >
                                    <Heart className="h-6 w-6 text-orange-500" />
                                </button>
                            </div>
                            <div className="grid grid-cols-4 gap-3 mt-4">
                                {product?.product_images?.map((image, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`relative aspect-square rounded-xl overflow-hidden transition-all ${selectedImage === i ? "ring-4 ring-orange-500" : "opacity-70 hover:opacity-100"}`}
                                    >
                                        <Image src={getImageSrc(image.product_image)} alt={product?.name} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-5 space-y-6">
                        <div className="flex items-center gap-2">
                            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">{categoryName}</span>
                            <span className="bg-stone-200 text-stone-700 px-3 py-1 rounded-full text-sm font-semibold">Premium</span>
                        </div>
                        <h1 className="text-4xl font-serif text-stone-900">{product?.name}</h1>
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className={`h-5 w-5 ${i <= Math.floor(averageRating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
                                ))}
                            </div>
                            <a href="#reviews" className="text-orange-600 underline">{product?.reviews?.total_reviews} reviews</a>
                        </div>
                        <div className="border-l-4 border-orange-500 pl-4">
                            <span className="text-4xl font-bold text-stone-900">${currentPrice}</span>
                            {currentComparePrice && (
                                <span className="text-xl text-stone-400 line-through ml-3">${Number(currentComparePrice).toFixed(2)}</span>
                            )}
                        </div>
                        <p className="text-stone-600 leading-relaxed">{product?.description}</p>

                        <div className="bg-white rounded-2xl p-6 shadow-lg space-y-5">
                            <div>
                                <span className="font-semibold text-stone-700 block mb-3">Select Color</span>
                                <div className="flex gap-3">
                                    {[...new Set(variants?.variants?.map((v) => v?.color_id))].map((colorIdValue, idx) => {
                                        const color = colors?.colors?.find((c) => Number(c?.id) === Number(colorIdValue));
                                        return (
                                            <button
                                                key={color?.id || colorIdValue || idx}
                                                onClick={() => setColorId(color?.id)}
                                                className={`w-12 h-12 rounded-full border-4 transition-all ${colorId === color?.id ? "ring-4 ring-orange-500 ring-offset-2" : "border-stone-200"}`}
                                                style={{ backgroundColor: color?.code }}
                                                title={color?.name}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div>
                                <span className="font-semibold text-stone-700 block mb-3">Select Size</span>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(variants?.variants?.filter((v) => Number(v?.color_id) === Number(colorId)).map((v) => v?.size_id))].map((usizeId, idx) => {
                                        const size = sizes?.sizes?.find((s) => Number(s?.id) === Number(usizeId));
                                        return (
                                            <button
                                                key={usizeId || idx}
                                                onClick={() => {
                                                    setSizeId(size?.id);
                                                    const variant = variants?.variants?.find((v) => Number(v?.size_id) === Number(size?.id) && Number(v?.color_id) === Number(colorId));
                                                    setVariantId(variant?.id);
                                                }}
                                                className={`min-w-[50px] px-4 py-3 rounded-xl font-semibold transition-all ${sizeId === size?.id ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}
                                            >
                                                {size?.code}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-semibold text-stone-700">Qty</span>
                                <div className="flex items-center border-2 border-stone-300 rounded-xl">
                                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-xl font-bold hover:bg-stone-100">-</button>
                                    <span className="px-6 py-2 font-bold">{qty}</span>
                                    <button onClick={() => setQty(qty + 1)} className="px-4 py-2 text-xl font-bold hover:bg-stone-100">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button onClick={onAddToCart} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2">
                                <ShoppingCartIcon className="h-6 w-6" /> Add to Cart
                            </button>
                            <button className="w-full bg-stone-900 hover:bg-stone-800 text-white py-4 rounded-2xl font-bold text-lg">
                                Buy Now
                            </button>
                        </div>

                        <div className="flex justify-between text-sm text-stone-500 pt-4 border-t">
                            <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Express Delivery</span>
                            <span className="flex items-center gap-2"><ArrowRightLeftIcon className="h-4 w-4" /> Easy Returns</span>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <TabsLayout product={product} currentTheme={currentTheme} relatedProducts={relatedProducts} currentTheme={currentTheme} />
                </div>
            </div>
        </div>
    );
};

export const ProductLayoutShoes = ({ product, variants, colors, sizes, currentPrice, currentComparePrice, currentTheme, categoryName, onAddToCart, onAddWishlist, onBuyNow, relatedProducts, colorId, setColorId, sizeId, setSizeId, variantId, setVariantId, qty, setQty }) => {
    const [index, setIndex] = useState(0);
    const [showZoom, setShowZoom] = useState(false);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(0);

    const handleWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        onAddWishlist?.();
    };

    const averageRating = product?.reviews?.average_rating || 4.5;

    return (
        <div className="bg-zinc-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="lg:w-3/5">
                        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl group">
                            <div className={`relative aspect-square ${showZoom ? 'cursor-zoom-in' : ''}`}
                                onMouseEnter={() => setShowZoom(true)}
                                onMouseLeave={() => setShowZoom(false)}
                            >
                                {showZoom ? (
                                    <ImageZoom
                                        src={getImageSrc(product?.product_images?.[selectedImage]?.product_image)}
                                        className="w-full h-full object-cover"
                                        zoom={250}
                                    />
                                ) : (
                                    <Image
                                        src={getImageSrc(product?.product_images?.[selectedImage]?.product_image)}
                                        alt={product?.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                )}
                            </div>
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                <button onClick={handleWishlist} className="bg-white rounded-full p-3 shadow-lg hover:scale-110 transition">
                                    <Heart className="h-6 w-6 text-zinc-600" />
                                </button>
                                <button className="bg-white rounded-full p-3 shadow-lg hover:scale-110 transition">
                                    <Share2Icon className="h-6 w-6 text-zinc-600" />
                                </button>
                            </div>
                            <div className="absolute bottom-4 left-4 bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                Free Shipping
                            </div>
                        </div>
                        <div className="grid grid-cols-5 gap-3 mt-4">
                            {product?.product_images?.map((image, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className={`relative aspect-square rounded-xl overflow-hidden transition-all ${selectedImage === i ? "ring-4 ring-zinc-600" : "opacity-60 hover:opacity-100"}`}
                                >
                                    <Image src={getImageSrc(image.product_image)} alt={product?.name} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-2/5 space-y-6">
                        <div className="flex items-center gap-3">
                            <span className="bg-zinc-200 text-zinc-700 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">{categoryName}</span>
                            <span className="text-zinc-500 text-sm">SKU: {product?.sku || 'N/A'}</span>
                        </div>
                        <h1 className="text-5xl font-bold text-zinc-900">{product?.name}</h1>
                        <div className="flex items-center gap-3">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className={`h-6 w-6 ${i <= Math.floor(averageRating) ? "fill-zinc-800 text-zinc-800" : "text-gray-300"}`} />
                                ))}
                            </div>
                            <span className="text-zinc-500">({product?.reviews?.total_reviews} reviews)</span>
                        </div>
                        <div className="flex items-baseline gap-4 border-b-2 border-zinc-200 pb-4">
                            <span className="text-5xl font-black text-zinc-900">${currentPrice}</span>
                            {currentComparePrice && (
                                <span className="text-2xl text-zinc-400 line-through">${Number(currentComparePrice).toFixed(2)}</span>
                            )}
                        </div>

                        <div className="space-y-5 bg-white rounded-2xl p-6 shadow-lg">
                            <div>
                                <label className="font-bold text-zinc-700 mb-3 block">Color Option</label>
                                <div className="flex gap-3">
                                    {[...new Set(variants?.variants?.map((v) => v?.color_id))].map((colorIdValue, idx) => {
                                        const color = colors?.colors?.find((c) => Number(c?.id) === Number(colorIdValue));
                                        return (
                                            <button
                                                key={color?.id || colorIdValue || idx}
                                                onClick={() => setColorId(color?.id)}
                                                className={`w-14 h-14 rounded-full border-4 transition-all hover:scale-110 ${colorId === color?.id ? "ring-4 ring-zinc-600 ring-offset-2" : "border-zinc-200"}`}
                                                style={{ backgroundColor: color?.code }}
                                                title={color?.name}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div>
                                <label className="font-bold text-zinc-700 mb-3 block">Size Guide</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {[...new Set(variants?.variants?.filter((v) => Number(v?.color_id) === Number(colorId)).map((v) => v?.size_id))].map((usizeId, idx) => {
                                        const size = sizes?.sizes?.find((s) => Number(s?.id) === Number(usizeId));
                                        return (
                                            <button
                                                key={usizeId || idx}
                                                onClick={() => {
                                                    setSizeId(size?.id);
                                                    const variant = variants?.variants?.find((v) => Number(v?.size_id) === Number(size?.id) && Number(v?.color_id) === Number(colorId));
                                                    setVariantId(variant?.id);
                                                }}
                                                className={`py-3 rounded-xl font-bold transition-all ${sizeId === size?.id ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"}`}
                                            >
                                                {size?.code}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="font-bold text-zinc-700">Quantity</label>
                                <div className="flex items-center border-2 border-zinc-300 rounded-xl overflow-hidden">
                                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-5 py-3 text-xl font-bold hover:bg-zinc-100">-</button>
                                    <span className="px-8 py-3 font-bold text-lg">{qty}</span>
                                    <button onClick={() => setQty(qty + 1)} className="px-5 py-3 text-xl font-bold hover:bg-zinc-100">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={onAddToCart} className="bg-zinc-900 hover:bg-zinc-800 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition">
                                <ShoppingCartIcon className="h-6 w-6" /> Add to Bag
                            </button>
                            <button className="bg-white border-2 border-zinc-900 text-zinc-900 py-5 rounded-2xl font-bold text-lg hover:bg-zinc-50 transition">
                                Try in Store
                            </button>
                        </div>

                        <div className="bg-zinc-100 rounded-xl p-4 space-y-2 text-sm text-zinc-600">
                            <p className="flex items-center gap-2"><Truck className="h-4 w-4" /> Free delivery on orders over $100</p>
                            <p className="flex items-center gap-2"><ArrowRightLeftIcon className="h-4 w-4" /> 60-day hassle-free returns</p>
                            <p className="flex items-center gap-2"><FileQuestionIcon className="h-4 w-4" /> Size guide available</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <TabsLayout product={product} currentTheme={currentTheme} relatedProducts={relatedProducts} currentTheme={currentTheme} />
                </div>
            </div>
        </div>
    );
};

export const ProductLayoutActivewear = ({ product, variants, colors, sizes, currentPrice, currentComparePrice, currentTheme, categoryName, onAddToCart, onAddWishlist, onBuyNow, relatedProducts, colorId, setColorId, sizeId, setSizeId, variantId, setVariantId, qty, setQty }) => {
    const [index, setIndex] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(0);

    const handleWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        setIsLiked(!isLiked);
        onAddWishlist?.();
    };

    const averageRating = product?.reviews?.average_rating || 4.5;

    return (
        <div className="bg-gradient-to-br from-lime-50 via-white to-emerald-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl">
                            <Image
                                src={getImageSrc(product?.product_images?.[selectedImage]?.product_image)}
                                alt={product?.name}
                                width={600}
                                height={750}
                                className="w-full h-[600px] object-cover"
                            />
                            <button
                                onClick={handleWishlist}
                                className={`absolute top-5 right-5 rounded-full p-4 shadow-lg transition-all hover:scale-110 ${isLiked ? "bg-lime-500 text-white" : "bg-white text-gray-600"}`}
                            >
                                <Heart className={`h-7 w-7 ${isLiked ? "fill-white" : ""}`} />
                            </button>
                            <div className="absolute bottom-5 left-5 bg-lime-600 text-white px-4 py-2 rounded-full font-bold">
                                🏃 Move Ready
                            </div>
                        </div>
                        <div className="flex gap-3 overflow-x-auto py-2">
                            {product?.product_images?.map((image, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden transition-all ${selectedImage === i ? "ring-4 ring-lime-500" : "opacity-60 hover:opacity-100"}`}
                                >
                                    <Image src={getImageSrc(image.product_image)} alt={product?.name} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 bg-lime-100 text-lime-700 px-4 py-2 rounded-full text-sm font-semibold">
                            <span className="w-2 h-2 bg-lime-500 rounded-full animate-pulse"></span>
                            In Stock - Ships Today
                        </div>
                        <h1 className="text-4xl font-black text-gray-900">{product?.name}</h1>
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className={`h-5 w-5 ${i <= Math.floor(averageRating) ? "fill-lime-600 text-lime-600" : "text-gray-300"}`} />
                                ))}
                            </div>
                            <span className="text-gray-500">({product?.reviews?.total_reviews} reviews)</span>
                        </div>
                        <div className="flex items-baseline gap-3">
                            <span className="text-4xl font-black text-lime-700">${currentPrice}</span>
                            {currentComparePrice && (
                                <span className="text-xl text-gray-400 line-through">${Number(currentComparePrice).toFixed(2)}</span>
                            )}
                            <span className="bg-lime-500 text-white px-3 py-1 rounded-full text-sm font-bold">SAVE 25%</span>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-xl space-y-5">
                            <div>
                                <span className="font-bold text-gray-700 block mb-3">Select Color</span>
                                <div className="flex gap-3">
                                    {[...new Set(variants?.variants?.map((v) => v?.color_id))].map((colorIdValue, idx) => {
                                        const color = colors?.colors?.find((c) => Number(c?.id) === Number(colorIdValue));
                                        return (
                                            <button
                                                key={color?.id || colorIdValue || idx}
                                                onClick={() => setColorId(color?.id)}
                                                className={`w-12 h-12 rounded-full border-4 transition-all hover:scale-110 ${colorId === color?.id ? "ring-4 ring-lime-500 ring-offset-2" : "border-gray-200"}`}
                                                style={{ backgroundColor: color?.code }}
                                                title={color?.name}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="font-bold text-gray-700">Select Size</span>
                                    <button className="text-lime-600 text-sm font-semibold underline">Size Guide</button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(variants?.variants?.filter((v) => Number(v?.color_id) === Number(colorId)).map((v) => v?.size_id))].map((usizeId, idx) => {
                                        const size = sizes?.sizes?.find((s) => Number(s?.id) === Number(usizeId));
                                        return (
                                            <button
                                                key={usizeId || idx}
                                                onClick={() => {
                                                    setSizeId(size?.id);
                                                    const variant = variants?.variants?.find((v) => Number(v?.size_id) === Number(size?.id) && Number(v?.color_id) === Number(colorId));
                                                    setVariantId(variant?.id);
                                                }}
                                                className={`min-w-[60px] px-5 py-3 rounded-xl font-bold transition-all ${sizeId === size?.id ? "bg-lime-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                                            >
                                                {size?.code}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-bold text-gray-700">Quantity</span>
                                <div className="flex items-center border-2 border-lime-500 rounded-xl">
                                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-xl font-bold hover:bg-lime-50">-</button>
                                    <span className="px-6 py-2 font-bold">{qty}</span>
                                    <button onClick={() => setQty(qty + 1)} className="px-4 py-2 text-xl font-bold hover:bg-lime-50">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button onClick={onAddToCart} className="w-full bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-600 hover:to-lime-700 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition">
                                <ShoppingCartIcon className="h-6 w-6" /> Add to Cart
                            </button>
                            <button className="w-full bg-white border-2 border-lime-500 text-lime-700 py-4 rounded-2xl font-bold text-lg hover:bg-lime-50 transition">
                                Buy with GPay
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center text-sm">
                            <div className="bg-lime-100 rounded-xl p-3">
                                <p className="font-bold text-lime-700">4-Way Stretch</p>
                                <p className="text-lime-600">Maximum flexibility</p>
                            </div>
                            <div className="bg-lime-100 rounded-xl p-3">
                                <p className="font-bold text-lime-700">Moisture Wicking</p>
                                <p className="text-lime-600">Stay dry</p>
                            </div>
                            <div className="bg-lime-100 rounded-xl p-3">
                                <p className="font-bold text-lime-700">Breathable</p>
                                <p className="text-lime-600">Keep cool</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <TabsLayout product={product} currentTheme={currentTheme} relatedProducts={relatedProducts} currentTheme={currentTheme} />
                </div>
            </div>
        </div>
    );
};

export const ProductLayoutDefault = ({ product, variants, colors, sizes, currentPrice, currentComparePrice, currentTheme, categoryName, onAddToCart, onAddWishlist, onBuyNow, relatedProducts, colorId, setColorId, sizeId, setSizeId, variantId, setVariantId, qty, setQty }) => {
    const [index, setIndex] = useState(0);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(0);

    const handleWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        onAddWishlist?.();
    };

    const averageRating = product?.reviews?.average_rating || 4.5;

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
                            <Image
                                src={getImageSrc(product?.product_images?.[selectedImage]?.product_image)}
                                alt={product?.name || "Product"}
                                width={600}
                                height={600}
                                className="w-full h-[500px] object-cover"
                            />
                            <button onClick={handleWishlist} className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:scale-110 transition">
                                <Heart className="h-6 w-6 text-gray-600" />
                            </button>
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {product?.product_images?.map((image, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className={`relative aspect-square rounded-lg overflow-hidden transition-all ${selectedImage === i ? "ring-4 ring-gray-900" : "opacity-60 hover:opacity-100"}`}
                                >
                                    <Image src={getImageSrc(image?.product_image)} alt={product?.name || "Product"} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">{categoryName}</span>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900">{product?.name}</h1>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className={`h-5 w-5 ${i <= Math.floor(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                            ))}
                            <span className="text-gray-500">({product?.reviews?.total_reviews} reviews)</span>
                        </div>
                        <div className="flex items-baseline gap-3">
                            <span className="text-3xl font-bold text-gray-900">${currentPrice}</span>
                            {currentComparePrice && (
                                <span className="text-lg text-gray-400 line-through">${Number(currentComparePrice).toFixed(2)}</span>
                            )}
                        </div>
                        <p className="text-gray-600">{product?.description}</p>

                        <div className="bg-white rounded-xl p-5 space-y-4">
                            <div>
                                <label className="font-semibold text-gray-700 mb-2 block">Color</label>
                                <div className="flex gap-2">
                                    {[...new Set(variants?.variants?.map((v) => v?.color_id))].map((colorIdValue, idx) => {
                                        const color = colors?.colors?.find((c) => Number(c?.id) === Number(colorIdValue));
                                        return (
                                            <button
                                                key={color?.id || colorIdValue || idx}
                                                onClick={() => setColorId(color?.id)}
                                                className={`w-10 h-10 rounded-full border-3 transition-all ${colorId === color?.id ? "ring-4 ring-gray-900 ring-offset-2" : "border-gray-200"}`}
                                                style={{ backgroundColor: color?.code }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div>
                                <label className="font-semibold text-gray-700 mb-2 block">Size</label>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(variants?.variants?.filter((v) => Number(v?.color_id) === Number(colorId)).map((v) => v?.size_id))].map((usizeId, idx) => {
                                        const size = sizes?.sizes?.find((s) => Number(s?.id) === Number(usizeId));
                                        return (
                                            <button
                                                key={usizeId || idx}
                                                onClick={() => {
                                                    setSizeId(size?.id);
                                                    const variant = variants?.variants?.find((v) => Number(v?.size_id) === Number(size?.id) && Number(v?.color_id) === Number(colorId));
                                                    setVariantId(variant?.id);
                                                }}
                                                className={`px-4 py-2 rounded-lg font-semibold transition-all ${sizeId === size?.id ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                                            >
                                                {size?.code}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="font-semibold text-gray-700">Qty</label>
                                <div className="flex items-center border rounded-lg">
                                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1 text-xl font-bold">-</button>
                                    <span className="px-4 py-1 font-semibold">{qty}</span>
                                    <button onClick={() => setQty(qty + 1)} className="px-3 py-1 text-xl font-bold">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={onAddToCart} className="flex-1 bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                                <ShoppingCartIcon className="h-5 w-5" /> Add to Cart
                            </button>
                            <button className="flex-1 bg-gray-200 text-gray-900 py-4 rounded-xl font-bold">
                                Buy Now
                            </button>
                        </div>

                        <div className="flex gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><Truck className="h-4 w-4" /> Free shipping</span>
                            <span className="flex items-center gap-1"><ArrowRightLeftIcon className="h-4 w-4" /> Easy returns</span>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <TabsLayout product={product} currentTheme={currentTheme} relatedProducts={relatedProducts} currentTheme={currentTheme} />
                </div>
            </div>
        </div>
    );
};

const TabsLayout = ({ product, currentTheme, relatedProducts }) => {
    const [activeTab, setActiveTab] = useState("description");

    return (
        <div>
            <div className="flex border-b border-gray-200 mb-8">
                {["description", "reviews", "q&a"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-8 py-4 font-semibold text-lg transition-all border-b-4 ${
                            activeTab === tab
                                ? "border-gray-900 text-gray-900"
                                : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        {tab === "description" && "Description"}
                        {tab === "reviews" && `Reviews (${product?.reviews?.total_reviews || 0})`}
                        {tab === "q&a" && "Q&A"}
                    </button>
                ))}
            </div>

            <div className="mb-16">
                {activeTab === "description" && (
                    <div className="prose max-w-none">
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-4">Product Description</h3>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{product?.description || "No description available."}</p>
                            {product?.specifications && (
                                <div className="mt-8">
                                    <h4 className="font-bold mb-4">Specifications</h4>
                                    <table className="w-full">
                                        <tbody>
                                            {Object.entries(product.specifications).map(([key, value]) => (
                                                <tr key={key} className="border-b">
                                                    <td className="py-3 font-semibold text-gray-700">{key}</td>
                                                    <td className="py-3 text-gray-600">{value}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === "reviews" && (
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                        <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
                        {product?.reviews?.reviews?.length > 0 ? (
                            <div className="space-y-6">
                                {product.reviews.reviews.map((review, i) => (
                                    <div key={i} className="border-b pb-6">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="flex">
                                                {[...Array(5)].map((_, j) => (
                                                    <Star key={j} className={`h-4 w-4 ${j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                                                ))}
                                            </div>
                                            <span className="font-semibold">{review.user_name}</span>
                                            <span className="text-gray-400 text-sm">{review.date}</span>
                                        </div>
                                        <p className="text-gray-600">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                        )}
                    </div>
                )}

                {activeTab === "q&a" && (
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                        <h3 className="text-2xl font-bold mb-6">Questions & Answers</h3>
                        {product?.questions?.length > 0 ? (
                            <div className="space-y-6">
                                {product.questions.map((qa, i) => (
                                    <div key={i} className="border-b pb-6">
                                        <p className="font-semibold mb-2">Q: {qa.question}</p>
                                        <p className="text-gray-600">A: {qa.answer}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">No questions yet. Ask us anything!</p>
                        )}
                        <button className="mt-6 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition">
                            Ask a Question
                        </button>
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-3xl font-bold mb-8">Related Products</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {relatedProducts?.data?.slice(0, 4).map((item) => (
                        <Link key={item.id} href={`/product/${item.id}`} className="group">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                <div className="relative aspect-[4/5] bg-gray-100">
                                    <Image
                                        src={getImageSrc(item?.product_images?.[0]?.product_image)}
                                        alt={item?.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4">
                                    <h4 className="font-semibold text-gray-900 mb-1 line-clamp-1">{item?.name}</h4>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-gray-900">${getProductPrice(item)}</span>
                                        <div className="flex">
                                            {[1, 2, 3, 4, 5].map((i) => (
                                                <Star key={i} className={`h-4 w-4 ${i <= 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const getProductLayout = (categoryKey) => {
    const layouts = {
        new: ProductLayoutNew,
        "best-sellers": ProductLayoutClothes,
        clothes: ProductLayoutClothes,
        shoes: ProductLayoutShoes,
        activewear: ProductLayoutActivewear,
        jeans: ProductLayoutClothes,
        swim: ProductLayoutClothes,
        intimates: ProductLayoutClothes,
        accessories: ProductLayoutShoes,
        "beauty-wellness": ProductLayoutNew,
        collections: ProductLayoutDefault,
    };
    return layouts[categoryKey] || ProductLayoutDefault;
};