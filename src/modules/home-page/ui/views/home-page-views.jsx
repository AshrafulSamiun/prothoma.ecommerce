"use client";

import {
    latestProduct,
    bannerSlider,
    getCategories,
} from "@/Redux/hook/frontendHook";
import { getAllProductForFrontend } from "@/Redux/hook/productHook";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
    ChevronLeft,
    ChevronRight,
    Heart,
    ShoppingBag,
    Search,
    Calendar,
    Truck,
    RefreshCw,
    Tag,
    Headphones,
} from "lucide-react";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import { addToCart } from "@/Redux/hook/addToCartHook";
import { ProductModel } from "../components/product-model";
import { OurPartner } from "../components/our-partner";

const navPills = [
    {
        name: "Trend: City Dressing",
        href: "/collection/collections/11",
        image: "/g1.png",
        color: "bg-rose-100",
    },
    {
        name: "Need Now Spring",
        href: "/collection/new/1",
        image: "/g2.png",
        color: "bg-amber-100",
    },
    {
        name: "Statement Bottoms",
        href: "/collection/jeans/4",
        image: "/g3.png",
        color: "bg-sky-100",
    },
    {
        name: "New Drop Shop",
        href: "/collection/new/1",
        image: "/g4.png",
        color: "bg-emerald-100",
    },
    {
        name: "Free 2 Go",
        href: "/collection/new/1",
        image: "/g5.png",
        color: "bg-violet-100",
    },
    {
        name: "Denim Edit",
        href: "/collection/jeans/4",
        image: "/g6.png",
        color: "bg-indigo-100",
    },
    {
        name: "Swim Shop",
        href: "/collection/swim/6",
        image: "/g1.png",
        color: "bg-cyan-100",
    },
    {
        name: "Sale",
        href: "/collection/sale/12",
        image: "/g2.png",
        color: "bg-red-100",
    },
];

const heroSection = {
    title: "Free 2 Go: The free-est Drop",
    subtitle: "Soft, effortless pieces for every moment.",
    cta: "Shop The Collection",
    href: "/collection/new/1",
    image: "/home-banner01.png",
};

const shopTheLook = [
    {
        title: "free-est Sets",
        href: "/collection/clothes/3",
        image: "/home/g1.png",
    },
    {
        title: "Trending: Stripes",
        href: "/collection/clothes/3",
        image: "/home/g2.png",
    },
];

const justForYou = [
    { name: "Shorts", href: "/collection/jeans/4" },
    { name: "Vacation Dresses", href: "/collection/new/1" },
    { name: "Linen Shop", href: "/collection/clothes/3" },
];

const brandsWeLove = [
    {
        name: "We The Free",
        description: "Untraditionally classic wardrobe staples.",
        href: "/collection/jeans/4",
    },
    {
        name: "Intimately FP",
        description: "Our best-ever base layers.",
        href: "/collection/intimates/7",
    },
    {
        name: "FP Movement",
        description: "Activewear for every move you make.",
        href: "/collection/activewear/5",
    },
];

const categoryLinks = [
    { name: "What's New", href: "/collection/new/1" },
    { name: "Best Sellers", href: "/collection/best-sellers/2" },
    { name: "Clothes", href: "/collection/clothes/3" },
    { name: "Activewear", href: "/collection/activewear/5" },
    { name: "Swim", href: "/collection/swim/6" },
    { name: "Intimates", href: "/collection/intimates/7" },
    { name: "Shoes", href: "/collection/shoes/8" },
    { name: "Accessories", href: "/collection/accessories/9" },
    { name: "Beauty + Wellness", href: "/collection/beauty-wellness/10" },
    { name: "Sale", href: "/collection/sale/12" },
];

const collections = [
    { id: 1, title: "The March Catalog", href: "/collection/collections/11" },
    { id: 2, title: "City Dressing", href: "/collection/collections/11" },
    { id: 3, title: "A Love Letter To Spring", href: "/collection/new/1" },
    { id: 4, title: "The Wash Shop", href: "/collection/jeans/4" },
    { id: 5, title: "Free-est In The Sun", href: "/collection/new/1" },
];

const trendColors = [
    { name: "Butter Yellow", color: "#f5e6a3", category: "Soft & Bright" },
    { name: "Sage Green", color: "#9caf88", category: "Nature" },
    { name: "Dusty Rose", color: "#d4a5a5", category: "Romantic" },
    { name: "Ocean Blue", color: "#7ea8be", category: "Calm" },
    { name: "Terracotta", color: "#c7826b", category: "Earthy" },
    { name: "Lavender", color: "#b8a9c9", category: "Soft" },
    { name: "Coral", color: "#f4a582", category: "Vibrant" },
    { name: "Charcoal", color: "#4a4a4a", category: "Neutral" },
];

export const HomePageViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const pathName = useParams();
    const nextRef = useRef(null);
    const prevRef = useRef(null);
    const [quickViewOpen, setQuickViewOpen] = useState(false);
    const [quickViewId, setQuickViewId] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const { products, banners, homeCategories, categoriesProducts } =
        useSelector((state) => state.frontend);
    const allProducts = useSelector((state) => state.product.product);
    const bannerSlides = Array.isArray(banners) ? banners : banners?.data || [];

    useEffect(() => {
        dispatch(latestProduct());
        dispatch(bannerSlider());
        dispatch(getCategories());
        dispatch(getAllProductForFrontend({ page: 1, per_page: 2000 }));
    }, [dispatch]);

    console.log("bannerSlides", bannerSlides);

    useEffect(() => {
        if (bannerSlides.length > 0) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) =>
                    prev === bannerSlides.length - 1 ? 0 : prev + 1,
                );
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [bannerSlides.length]);

    const handleAddToCart = async (item) => {
        const data = {
            product_id: item.id,
            variant_id: item?.variants?.[0]?.id
                ? Number(item?.variants?.[0]?.id)
                : null,
            quantity: 1,
            size_id: item?.variants?.[0]?.size_id
                ? Number(item?.variants?.[0]?.size_id)
                : null,
            color_id: item?.variants?.[0]?.color_id
                ? Number(item?.variants?.[0]?.color_id)
                : null,
        };
        const res = await dispatch(addToCart(data)).unwrap();
        if (res?.status) {
            toast.success(res?.message);
        }
        if (
            res?.status === false ||
            res?.status === null ||
            res?.status === undefined
        ) {
            router.push(`/login?redirect=${encodeURIComponent(pathName)}`);
        }
    };

    const handleWishlist = async (item) => {
        const res = await dispatch(addWishlist(item?.id)).unwrap();
        if (res?.message === "Added to wishlist") {
            toast.success(res.message);
        }
        if (
            res?.message === null ||
            res?.message === undefined ||
            res?.message === ""
        ) {
            router.push(`/login?redirect=${encodeURIComponent(pathName)}`);
        }
    };

    return (
        <div className="bg-white text-stone-900">
            <section className="relative h-[85vh] min-h-[600px]">
                <div className="container mx-auto px-4 h-full py-4">
                    <div className="flex flex-col lg:flex-row h-full gap-4">
                        <div className="lg:w-2/3 relative h-full rounded-2xl overflow-hidden">
                            {bannerSlides.length > 0 ? (
                                <div className="relative h-full">
                                    <Image
                                        src={
                                            bannerSlides[currentSlide]?.image ||
                                            "/placeholder.jpg"
                                        }
                                        alt="Slider"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-black/20" />
                                    <div className="absolute bottom-8 left-8 right-8">
                                        <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                                            {bannerSlides[currentSlide]
                                                ?.badge_text || ""}
                                        </span>
                                        <h2 className="text-white text-3xl md:text-4xl font-bold mb-2">
                                            {bannerSlides[currentSlide]
                                                ?.title || "Welcome"}
                                        </h2>
                                        <p className="text-white/80 text-lg mb-4">
                                            {bannerSlides[currentSlide]
                                                ?.description || ""}
                                        </p>
                                        {(bannerSlides[currentSlide]?.button
                                            ?.link ||
                                            bannerSlides[currentSlide]
                                                ?.link) && (
                                            <Link
                                                href={
                                                    bannerSlides[currentSlide]
                                                        ?.button?.link ||
                                                    bannerSlides[currentSlide]
                                                        ?.link
                                                }
                                                className="inline-block bg-orange-500 text-white px-6 py-2.5 rounded-full font-medium hover:bg-orange-600 transition"
                                            >
                                                {bannerSlides[currentSlide]
                                                    ?.button?.text ||
                                                    bannerSlides[currentSlide]
                                                        ?.text ||
                                                    "Shop Now"}
                                            </Link>
                                        )}
                                    </div>
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                        {bannerSlides.map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() =>
                                                    setCurrentSlide(index)
                                                }
                                                className={`w-3 h-3 rounded-full transition ${
                                                    currentSlide === index
                                                        ? "bg-orange-500"
                                                        : "bg-white/50"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    <button
                                        onClick={() =>
                                            setCurrentSlide((prev) =>
                                                prev === 0
                                                    ? bannerSlides.length - 1
                                                    : prev - 1,
                                            )
                                        }
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition"
                                    >
                                        &#8249;
                                    </button>
                                    <button
                                        onClick={() =>
                                            setCurrentSlide((prev) =>
                                                prev === bannerSlides.length - 1
                                                    ? 0
                                                    : prev + 1,
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition"
                                    >
                                        &#8250;
                                    </button>
                                </div>
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                    <p className="text-gray-500">
                                        No sliders available
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="lg:w-1/3 flex flex-col gap-4 h-full">
                            <div className="flex-1 relative rounded-2xl overflow-hidden group">
                                <Image
                                    src="/home-banner-side1.jpg"
                                    alt="Banner 1"
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
                                <div className="absolute bottom-6 left-6">
                                    <h3 className="text-white text-xl font-bold">
                                        New Arrivals
                                    </h3>
                                    <Link
                                        href="/collection/new/1"
                                        className="text-white/80 text-sm hover:text-white underline"
                                    >
                                        Shop Now
                                    </Link>
                                </div>
                            </div>
                            <div className="flex-1 relative rounded-2xl overflow-hidden group">
                                <Image
                                    src="/home-banner-side2.jpeg"
                                    alt="Banner 2"
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
                                <div className="absolute bottom-6 left-6">
                                    <h3 className="text-white text-xl font-bold">
                                        Best Sellers
                                    </h3>
                                    <Link
                                        href="/collection/best-sellers/2"
                                        className="text-white/80 text-sm hover:text-white underline"
                                    >
                                        Shop Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-8 px-4 bg-stone-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-1">
                        <div className="flex items-center justify-center gap-2 font-bold py-8  px-2 bg-white rounded-lg shadow-sm">
                            <Calendar className="w-8 h-8 text-orange-500" />
                            <span className="text-md font-medium text-stone-700">
                                36 months EMI
                            </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 font-bold py-8  px-2 bg-white rounded-lg shadow-sm">
                            <Truck className="w-8 h-8 text-orange-500" />
                            <span className="text-md font-medium text-stone-700">
                                Fastest Home Delivery
                            </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 font-bold py-8  px-2 bg-white rounded-lg shadow-sm">
                            <RefreshCw className="w-8 h-8 text-orange-500" />
                            <span className="text-md font-medium text-stone-700">
                                Exchange Facility
                            </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 font-bold py-8  px-2 bg-white rounded-lg shadow-sm">
                            <Tag className="w-8 h-8 text-orange-500" />
                            <span className="text-md font-medium text-stone-700">
                                Best Price Deals
                            </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 font-bold py-8  px-2 bg-white rounded-lg shadow-sm">
                            <Headphones className="w-8 h-8 text-orange-500" />
                            <span className="text-md font-medium text-stone-700">
                                After Sale Service
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {homeCategories && homeCategories.length > 0 ? (
                <div className="space-y-0">
                    {homeCategories
                        .slice(0, 6)
                        .map((category, categoryIndex) => {
                            const categoryProducts =
                                allProducts && allProducts.data
                                    ? allProducts.data.filter(
                                          (item) =>
                                              item?.category_id === category.id,
                                      )
                                    : [];

                            if (categoryProducts.length === 0) {
                                return null;
                            }

                            return (
                                <React.Fragment key={categoryIndex}>
                                    <section
                                        key={category.id}
                                        className="py-12 px-4 bg-stone-100"
                                    >
                                        <div className="max-w-7xl mx-auto">
                                            <div className="flex items-center justify-between mb-6">
                                                <div>
                                                    <h2 className="font-black  text-2xl md:text-5xl text-red-600 ">
                                                        {category.name}
                                                    </h2>
                                                    <div className="flex items-center mt-2 space-x-2">
                                                        <div className="flex space-x-1">
                                                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                                                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                                                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                                                        </div>
                                                        <div className="h-[2px] w-24 bg-red-600"></div>
                                                    </div>
                                                    <p className="text-stone-600 text-lg mt-1 font-semibold">
                                                        {category.description ||
                                                            "Explore our latest collection"}
                                                    </p>
                                                </div>
                                                <h2
                                                    className="text-5xl font-black text-transparent 
        [-webkit-text-stroke:2px_#9ca3af] tracking-wide"
                                                >
                                                    Cloud State
                                                </h2>

                                                <Link
                                                    href={`/collection/${category.slug || category.id}`}
                                                    className="text-orange-500 text-sm font-medium hover:text-orange-600 transition"
                                                >
                                                    View All
                                                </Link>
                                            </div>

                                            <div className="relative">
                                                <Swiper
                                                    modules={[
                                                        Navigation,
                                                        Pagination,
                                                    ]}
                                                    spaceBetween={16}
                                                    navigation={{
                                                        nextEl: nextRef.current,
                                                        prevEl: prevRef.current,
                                                    }}
                                                    onBeforeInit={(swiper) => {
                                                        swiper.params.navigation.nextEl =
                                                            nextRef.current;
                                                        swiper.params.navigation.prevEl =
                                                            prevRef.current;
                                                    }}
                                                    pagination={{
                                                        clickable: true,
                                                    }}
                                                    breakpoints={{
                                                        0: {
                                                            slidesPerView: 1.5,
                                                        },
                                                        640: {
                                                            slidesPerView: 2.5,
                                                        },
                                                        1024: {
                                                            slidesPerView: 4,
                                                        },
                                                        1280: {
                                                            slidesPerView: 5,
                                                        },
                                                    }}
                                                    loop
                                                >
                                                    {categoryProducts
                                                        .slice(0, 10)
                                                        .map((item) => (
                                                            <SwiperSlide
                                                                key={item.id}
                                                            >
                                                                <div className="group bg-white rounded-[15px] shadow-lg p-4">
                                                                    <Link
                                                                        href={`/product/${item.id}`}
                                                                    >
                                                                        <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f0e8] rounded-[15px] mb-3">
                                                                            {item
                                                                                ?.product_images?.[0]
                                                                                ?.product_image ? (
                                                                                <Image
                                                                                    src={
                                                                                        item
                                                                                            ?.product_images?.[0]
                                                                                            ?.product_image
                                                                                    }
                                                                                    alt={
                                                                                        item?.name
                                                                                    }
                                                                                    fill
                                                                                    className="object-cover"
                                                                                />
                                                                            ) : (
                                                                                <div className="flex items-center justify-center h-full text-stone-400">
                                                                                    No
                                                                                    Image
                                                                                </div>
                                                                            )}
                                                                            {item
                                                                                ?.variants?.[0]
                                                                                ?.discount
                                                                                ?.discount_percentage >
                                                                                0 && (
                                                                                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                                                                                    -
                                                                                    {Math.round(
                                                                                        item
                                                                                            ?.variants?.[0]
                                                                                            ?.discount
                                                                                            ?.discount_percentage,
                                                                                    )}

                                                                                    %
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    </Link>
                                                                    <Link
                                                                        href={`/product/${item.id}`}
                                                                    >
                                                                        <h3 className="text-sm font-medium line-clamp-1 text-stone-800">
                                                                            {
                                                                                item?.name
                                                                            }
                                                                        </h3>
                                                                    </Link>
                                                                    <div className="flex items-center gap-2 mt-1">
                                                                        <span className="text-stone-900 font-semibold">
                                                                            $
                                                                            {item
                                                                                ?.variants?.[0]
                                                                                ?.selling_price ||
                                                                                item
                                                                                    ?.variants?.[0]
                                                                                    ?.price ||
                                                                                0}
                                                                        </span>
                                                                        {item
                                                                            ?.variants?.[0]
                                                                            ?.price &&
                                                                            item
                                                                                ?.variants?.[0]
                                                                                ?.selling_price &&
                                                                            item
                                                                                ?.variants?.[0]
                                                                                ?.price >
                                                                                item
                                                                                    ?.variants?.[0]
                                                                                    ?.selling_price && (
                                                                                <span className="text-stone-500 text-sm line-through">
                                                                                    $
                                                                                    {
                                                                                        item
                                                                                            ?.variants?.[0]
                                                                                            ?.price
                                                                                    }
                                                                                </span>
                                                                            )}
                                                                    </div>
                                                                    <div className="flex gap-2 mt-3">
                                                                        <button
                                                                            onClick={() =>
                                                                                handleAddToCart(
                                                                                    item,
                                                                                )
                                                                            }
                                                                            className="flex-1 bg-stone-900 text-white text-sm py-2 rounded-lg hover:bg-stone-800 transition"
                                                                        >
                                                                            Add
                                                                            to
                                                                            Cart
                                                                        </button>
                                                                        <button
                                                                            onClick={() =>
                                                                                handleWishlist(
                                                                                    item,
                                                                                )
                                                                            }
                                                                            className="w-10 h-10 bg-stone-100 rounded-lg flex items-center justify-center hover:bg-stone-200 transition"
                                                                        >
                                                                            <Heart className="w-4 h-4" />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </SwiperSlide>
                                                        ))}
                                                </Swiper>

                                                <div
                                                    ref={prevRef}
                                                    className="swiper-button-prev absolute top-1/2 left-0 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-stone-100 transition -ml-5"
                                                >
                                                    <ChevronLeft className="w-5 h-5 text-stone-700" />
                                                </div>
                                                <div
                                                    ref={nextRef}
                                                    className="swiper-button-next absolute top-1/2 right-0 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-stone-100 transition -mr-5"
                                                >
                                                    <ChevronRight className="w-5 h-5 text-stone-700" />
                                                </div>
                                            </div>

                                            <div className="text-center mt-8">
                                                <Link
                                                    href={`/collection/${category.slug || category.id}`}
                                                    className="inline-block bg-stone-900 text-white px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-stone-800 transition"
                                                >
                                                    Shop Now
                                                </Link>
                                            </div>
                                        </div>
                                    </section>
                                    {(categoryIndex + 1) % 2 === 0 &&
                                        categoryIndex !==
                                            Math.min(
                                                homeCategories.length - 1,
                                                5,
                                            ) && (
                                            <section className="py-6 px-4">
                                                <div className="max-w-7xl mx-auto">
                                                    <div className="relative h-88 md:h-164 w-full overflow-hidden rounded-[20px]">
                                                        <Image
                                                            src={`/categories/${categoryIndex + 1}.png`}
                                                            alt="Promotional Banner"
                                                            fill
                                                            className="object-cover"
                                                        />
                                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                                            <div className="text-center text-white">
                                                                <h3 className="text-2xl md:text-3xl font-bold">
                                                                    Special
                                                                    Offer
                                                                </h3>
                                                                <p className="mt-2 text-sm md:text-base">
                                                                    Up to 50%
                                                                    off on
                                                                    selected
                                                                    items
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </section>
                                        )}
                                </React.Fragment>
                            );
                        })}
                </div>
            ) : (
                <section className="py-12 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center text-stone-500">
                            Loading categories...
                        </div>
                    </div>
                </section>
            )}

            <section className="py-12 px-4 bg-[#f8f6f2]">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="font-bold  text-3xl mb-6">
                        About Cloud State
                    </h2>
                    <p className="text-stone-600 leading-relaxed justify-center">
                        Welcome to Cloud State, your trusted partner in
                        innovative software solutions. Established with a vision
                        to empower businesses with cutting-edge technology, we
                        specialize in developing comprehensive Enterprise
                        Resource Planning (ERP) systems tailored to meet the
                        unique needs of your organization. Our expertise spans
                        across various domains, including Accounting Management
                        Systems, Inventory Management Systems, E-commerce Web
                        Applications, and Building Management Systems.
                    </p>
                </div>
            </section>

            <OurPartner />

            {quickViewOpen && (
                <ProductModel
                    open={quickViewOpen}
                    onClose={() => setQuickViewOpen(false)}
                    id={quickViewId}
                />
            )}
        </div>
    );
};
