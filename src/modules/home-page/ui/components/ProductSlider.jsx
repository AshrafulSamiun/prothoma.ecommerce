"use client";

import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const ProductSlider = ({ products, onAddToCart, onAddToWishlist }) => {
    const swiperRef = useRef(null);
    const [swiper, setSwiper] = useState(null);

    useEffect(() => {
        if (swiper) {
            swiper.navigation.init();
            swiper.navigation.update();
        }
    }, [swiper]);

    return (
        <div className="relative group/slider">
            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={16}
                onSwiper={(s) => setSwiper(s)}
                pagination={{
                    clickable: true,
                }}
                breakpoints={{
                    0: { slidesPerView: 2 },
                    640: { slidesPerView: 2.5 },
                    1024: { slidesPerView: 4 },
                    1280: { slidesPerView: 5 },
                }}
                loop={products.length > 4}
                className="!pb-10"
            >
                {products.slice(0, 10).map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="group bg-white rounded-[15px] shadow-lg p-4">
                            <Link href={`/product/${item.id}`}>
                                <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f0e8] rounded-[15px] mb-3">
                                    {item?.product_images?.[0]
                                        ?.product_image ? (
                                        <Image
                                            src={
                                                item?.product_images?.[0]
                                                    ?.product_image
                                            }
                                            alt={item?.name}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-stone-400">
                                            No Image
                                        </div>
                                    )}
                                    {item?.variants?.[0]?.discount
                                        ?.discount_percentage > 0 && (
                                        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                                            -
                                            {Math.round(
                                                item?.variants?.[0]?.discount
                                                    ?.discount_percentage,
                                            )}
                                            %
                                        </span>
                                    )}
                                </div>
                            </Link>
                            <Link href={`/product/${item.id}`}>
                                <h3 className="text-sm font-medium line-clamp-1 text-stone-800">
                                    {item?.name}
                                </h3>
                            </Link>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-stone-900 font-semibold">
                                    $
                                    {item?.variants?.[0]?.selling_price ||
                                        item?.variants?.[0]?.price ||
                                        0}
                                </span>
                                {item?.variants?.[0]?.price &&
                                    item?.variants?.[0]?.selling_price &&
                                    item?.variants?.[0]?.price >
                                        item?.variants?.[0]?.selling_price && (
                                        <span className="text-stone-500 text-sm line-through">
                                            ${item?.variants?.[0]?.price}
                                        </span>
                                    )}
                            </div>
                            <div className="flex gap-2 mt-3">
                                <button
                                    onClick={() => onAddToCart(item)}
                                    className="flex-1 bg-stone-900 text-white text-[11px] md:text-sm py-0 md:py-2 rounded-lg hover:bg-stone-800 transition"
                                >
                                    Add to Cart
                                </button>
                                <button
                                    onClick={() => onAddToWishlist(item)}
                                    className="w-10 h-10 bg-stone-100 rounded-lg flex items-center justify-center hover:bg-stone-200 transition"
                                >
                                    <Heart className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <button
                onClick={() => swiper?.slidePrev()}
                className="absolute top-1/3 left-0 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-stone-100 transition opacity-0 group-hover/slider:opacity-100 -ml-5"
            >
                <ChevronLeft className="w-5 h-5 text-stone-700" />
            </button>
            <button
                onClick={() => swiper?.slideNext()}
                className="absolute top-1/3 right-0 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-stone-100 transition opacity-0 group-hover/slider:opacity-100 -mr-5"
            >
                <ChevronRight className="w-5 h-5 text-stone-700" />
            </button>
        </div>
    );
};
