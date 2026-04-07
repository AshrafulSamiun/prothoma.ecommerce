"use client";
import { getAllProductVariant } from "@/modules/product/server/Hooks/varient-hook";
import { setPerPage } from "@/Redux/sidebarSlice";
import { getAllProductForFrontend } from "@/Redux/hook/productHook";
import {
    ChevronLeft,
    ChevronRight,
    Columns2Icon,
    Columns3Icon,
    Columns4Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const TempleteViews = () => {
    const [grid, setGrid] = useState(3);
    const [page, setPage] = useState(1);
    const [per_page, set_par_page] = useState(10);
    const [sort, setSort] = useState("");
    const dispatch = useDispatch();
    const { product } = useSelector((state) => state.product);
    const { variants } = useSelector((state) => state.variant);
    const { color, category_id, search, min_price, max_price, min_rating } =
        useSelector((state) => state.filter);

    useEffect(() => {
        dispatch(
            getAllProductForFrontend({
                page,
                per_page,
                category_id,
                search,
                color,
                min_price,
                max_price,
                min_rating,
                sort,
            })
        );
        dispatch(getAllProductVariant());
    }, [
        page,
        per_page,
        category_id,
        color,
        search,
        min_price,
        max_price,
        min_rating,
        sort,
    ]);

    return (
        <div>
            <div>
                <Image
                    src="/banner-left.png"
                    width={1000}
                    className="rounded-2xl"
                    height={300}
                    alt="Shop Banner"
                />
            </div>

            <div className="p-3 bg-gray-100 w-full rounded-2xl mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-white">
                        <select
                            name="name"
                            onChange={(e) => setSort(e.target.value)}
                            className="w-full rounded p-3"
                        >
                            <option value="">Select Ascending Order</option>
                            {[
                                {
                                    id: 1,
                                    name: "Price Ascending",
                                    value: "price_asc",
                                },
                                {
                                    id: 2,
                                    name: "Price Descending",
                                    value: "price_desc",
                                },
                                {
                                    id: 3,
                                    name: "Newest",
                                    value: "newest",
                                },
                            ]?.map((option, i) => (
                                <option key={i} value={option?.value}>
                                    {option?.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-white">
                        <select
                            name="name"
                            onChange={(e) => set_par_page(e.target.value)}
                            className="w-full rounded p-3"
                        >
                            {[
                                {
                                    id: 1,
                                    name: "10 Products",
                                    value: 10,
                                },
                                {
                                    id: 2,
                                    name: "25 Products",
                                    value: 25,
                                },
                                {
                                    id: 3,
                                    name: "50 Products",
                                    value: 50,
                                },
                                {
                                    id: 4,
                                    name: "100 Products",
                                    value: 100,
                                },
                            ]?.map((option, i) => (
                                <option key={i} value={option?.value}>
                                    {option?.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setGrid(2)}
                        className="p-2 bg-white rounded"
                    >
                        <Columns2Icon className="text-orange-600" />
                    </button>
                    <button
                        onClick={() => setGrid(3)}
                        className="p-2 bg-white rounded"
                    >
                        <Columns3Icon className="text-orange-600" />
                    </button>
                    <button
                        onClick={() => setGrid(4)}
                        className="p-2 bg-white rounded"
                    >
                        <Columns4Icon className="text-orange-600" />
                    </button>
                </div>
            </div>

            {grid === 2 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                    {Array.isArray(product?.data) &&
                        product?.data?.map((product, i) => {
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
                                >
                                    <div className="relative w-full h-96 aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
                                        <Link href={`/product/${product.id}`}>
                                            <Image
                                                src={
                                                    product?.product_images?.[0]
                                                        ?.product_image
                                                }
                                                alt={product?.name}
                                                fill
                                            />
                                        </Link>

                                        <button className="absolute top-3 right-3 bg-white/80 rounded-full p-2 text-gray-600 hover:bg-white hover:text-red-500 transition">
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
                                            <Link
                                                href={`/product/${product.id}`}
                                            >
                                                <h3 className="text-md font-bold text-gray-800">
                                                    {product?.name}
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

                                        <div className="flex items-baseline space-x-2 mt-3">
                                            <p className="text-lg font-bold text-gray-900">
                                                ${product?.price}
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
                                            <span>
                                                Limited Time Offer: 5% off
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>
            ) : grid === 3 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                    {Array.isArray(product?.data) &&
                        product?.data?.map((product, i) => {
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
                                >
                                    <div className="relative w-full h-96 aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
                                        <Link href={`/product/${product.id}`}>
                                            <Image
                                                src={
                                                    product?.product_images?.[0]
                                                        ?.product_image
                                                }
                                                alt={product?.name}
                                                fill
                                            />
                                        </Link>

                                        <button className="absolute top-3 right-3 bg-white/80 rounded-full p-2 text-gray-600 hover:bg-white hover:text-red-500 transition">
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
                                            <Link
                                                href={`/product/${product.id}`}
                                            >
                                                <h3 className="text-md font-bold text-gray-800">
                                                    {product?.name}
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

                                        <div className="flex items-baseline space-x-2 mt-3">
                                            <p className="text-lg font-bold text-gray-900">
                                                ${product?.price}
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
                                            <span>
                                                Limited Time Offer: 5% off
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5">
                    {Array.isArray(product?.data) &&
                        product?.data?.map((product, i) => {
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
                                >
                                    <div className="relative w-full h-96 aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
                                        <Link href={`/product/${product.id}`}>
                                            <Image
                                                src={
                                                    product?.product_images?.[0]
                                                        ?.product_image
                                                }
                                                alt={product?.name}
                                                fill
                                            />
                                        </Link>

                                        <button className="absolute top-3 right-3 bg-white/80 rounded-full p-2 text-gray-600 hover:bg-white hover:text-red-500 transition">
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
                                            <Link
                                                href={`/product/${product.id}`}
                                            >
                                                <h3 className="text-md font-bold text-gray-800">
                                                    {product?.name}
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

                                        <div className="flex items-baseline space-x-2 mt-3">
                                            <p className="text-lg font-bold text-gray-900">
                                                ${product?.price}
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
                                            <span>
                                                Limited Time Offer: 5% off
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>
            )}

            <div className="flex items-center justify-center mt-5">
                <button
                    onClick={() => {
                        if (product?.pagination?.last_page <= page) {
                            setPage(product?.pagination?.current_page - 1);
                        }
                    }}
                >
                    <ChevronLeft className="size-8 text-orange-600" />
                </button>
                {[...Array(product?.pagination?.last_page).keys()].map((i) => (
                    <button
                        key={i}
                        className={`ml-1 rounded-2xl w-7 h-7 ${
                            product?.pagination?.current_page === i + 1 &&
                            "bg-orange-500 text-white"
                        }`}
                    >
                        {i + 1}
                    </button>
                ))}
                <button
                    onClick={() => {
                        if (product?.pagination?.last_page >= page) {
                            setPage(product?.pagination?.current_page + 1);
                        }
                    }}
                >
                    <ChevronRight className="size-8 text-orange-600" />
                </button>
            </div>
        </div>
    );
};
