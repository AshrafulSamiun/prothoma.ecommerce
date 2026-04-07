"use client";
import { addToCart } from "@/Redux/hook/addToCartHook";
import {
    productByCategoryForFrontend,
    specialCategories,
} from "@/Redux/hook/frontendHook";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const EverydayCasual = () => {
    const [category, setCategory] = useState();
    const [categoryId, setCategoryId] = useState();
    const dispatch = useDispatch();
    const { categories, categoriesProducts } = useSelector(
        (state) => state.frontend,
    );

    useEffect(() => {
        dispatch(specialCategories());
    }, []);

    useEffect(() => {
        if (categories?.categories?.length > 0 && !category) {
            setCategory(categories.categories[0].name);
            setCategoryId(categories.categories[0].id);
        }
    }, [categories, category]);

    useEffect(() => {
        dispatch(productByCategoryForFrontend(categoryId));
    }, [categoryId]);

    return (
        <section className="bg-white py-12 sm:py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto">
                    <p className="font-semibold text-orange-600">
                        Exclusive Products
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 tracking-wide">
                        EVERYDAY CASUAL
                    </h2>
                    <div className="mt-4 h-1 w-20 bg-orange-500 mx-auto rounded"></div>
                </div>

                <div className="mt-8 flex justify-center items-center space-x-6 sm:space-x-10 text-sm sm:text-base font-medium tracking-wider">
                    {categories?.categories?.map((item, i) => (
                        <button
                            onClick={() => {
                                setCategory(item.name);
                                setCategoryId(item.id);
                            }}
                            key={i}
                            className={`pb-1 transition text-[16px] ${
                                item.name === category
                                    ? "text-orange-500 border-b-2 border-orange-500"
                                    : "text-gray-500 hover:text-orange-500"
                            }`}
                        >
                            {item.name}
                        </button>
                    ))}
                </div>

                {categoriesProducts?.status === false ? (
                    <p className="text-center text-gray-500 mt-10">
                        No product found
                    </p>
                ) : (
                    <div className="mt-12 grid grid-cols-1 lg:grid-cols-4 gap-x-6 gap-y-10">
                        {categoriesProducts?.data?.map((item, i) => (
                            <div
                                key={i}
                                className="group relative bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="relative w-full h-96 aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
                                    {item?.product_images?.[0]
                                        ?.product_image && (
                                        <Link href={`/product/${item?.id}`}>
                                            <Image
                                                src={
                                                    item?.product_images?.[0]
                                                        ?.product_image
                                                }
                                                alt="Purple Mini Dress"
                                                fill
                                            />
                                        </Link>
                                    )}

                                    <button
                                        onClick={async () => {
                                            const res = await dispatch(
                                                addWishlist(item?.id),
                                            ).unwrap();

                                            if (
                                                res?.message ===
                                                "Added to wishlist"
                                            ) {
                                                toast.success(res.message);
                                            }

                                            if (
                                                res?.message === null ||
                                                res?.message === undefined ||
                                                res?.message === ""
                                            ) {
                                                router.push(
                                                    `/login?redirect=${encodeURIComponent(
                                                        pathName,
                                                    )}`,
                                                );
                                            }
                                        }}
                                        className="absolute top-3 right-3 bg-white/80 rounded-full p-2 text-gray-600 hover:bg-white hover:text-red-500 transition"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                                            />
                                        </svg>
                                    </button>

                                    {/* action buttons */}
                                    <div className="absolute bottom-3 right-3 flex flex-col space-y-2 z-10">
                                        <button
                                            onClick={async () => {
                                                const data = {
                                                    product_id: item.id,
                                                    variant_id: item
                                                        ?.variants?.[0]?.id
                                                        ? Number(
                                                              item
                                                                  ?.variants?.[0]
                                                                  ?.id,
                                                          )
                                                        : null,
                                                    quantity: 1,
                                                    size_id: item?.variants?.[0]
                                                        ?.size_id
                                                        ? Number(
                                                              item
                                                                  ?.variants?.[0]
                                                                  ?.size_id,
                                                          )
                                                        : null,
                                                    color_id: item
                                                        ?.variants?.[0]
                                                        ?.color_id
                                                        ? Number(
                                                              item
                                                                  ?.variants?.[0]
                                                                  ?.color_id,
                                                          )
                                                        : null,
                                                };

                                                const res = await dispatch(
                                                    addToCart(data),
                                                ).unwrap();

                                                if (res?.status) {
                                                    toast.success(res?.message);
                                                }

                                                if (
                                                    res?.status === false ||
                                                    res?.status === null ||
                                                    res?.status === undefined
                                                ) {
                                                    router.push(
                                                        `/login?redirect=${encodeURIComponent(
                                                            pathName,
                                                        )}`,
                                                    );
                                                }
                                            }}
                                            className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-2 shadow transition"
                                            title="Add to Cart"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                                />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* rating */}
                                    <div className="absolute bottom-3 left-3 bg-white/90 rounded-full px-2 py-1 text-xs font-semibold flex items-center space-x-1">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 text-yellow-400"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>4.5</span>
                                    </div>
                                </div>

                                <div className="p-4">
                                    <div className="flex justify-between items-center">
                                        <Link href={`/product/${item.id}`}>
                                            <h3 className="text-md font-bold text-gray-800">
                                                {item?.name}
                                            </h3>
                                        </Link>
                                        <div className="flex items-center space-x-1">
                                            <span className="block w-4 h-4 rounded-full bg-orange-200 border border-gray-300"></span>
                                            <span className="block w-4 h-4 rounded-full bg-yellow-200 border border-gray-300"></span>
                                            <span className="text-xs text-gray-500">
                                                +2
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {item?.description
                                            ?.split(/\s+/)
                                            .slice(0, 200)
                                            .join(" ")}
                                        {item?.description?.split(/\s+/)
                                            .length > 200 && "..."}
                                    </p>
                                    <div className="flex items-baseline space-x-2 mt-3">
                                        <p className="text-lg font-bold text-gray-900">
                                            ${item?.price}
                                        </p>
                                        <p className="text-sm text-gray-400 line-through">
                                            $5.00
                                        </p>
                                        <p className="text-sm font-semibold text-red-500">
                                            5% Off
                                        </p>
                                    </div>
                                </div>
                                <div className="border-t border-gray-200 px-4 py-3">
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        <span>Limited Time Offer: 5% off</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {/* repeat product cards here */}
            </div>
        </section>
    );
};
