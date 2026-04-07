"use client";

import { getAllCategoryforFrontend } from "@/Redux/hook/categoryHook";
import { getAllProductForFrontend } from "@/Redux/hook/productHook";
import { setCategory } from "@/Redux/sidebarSlice";
import {
    getCategoryTheme,
    groupProductsByCategory,
} from "@/modules/storefront/lib/demo-category-theme";
import {
    ChevronLeft,
    ChevronRight,
    Columns2Icon,
    Columns3Icon,
    Columns4Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ProductCard } from "../components/product-card";

export const ShopViews = () => {
    const [grid, setGrid] = useState(3);
    const [page, setPage] = useState(1);
    const [perPage, setPerPageLocal] = useState(12);
    const [sort, setSort] = useState("");
    const dispatch = useDispatch();
    const searchParams = useSearchParams();
    const { product, isLoading } = useSelector((state) => state.product);
    const { categories } = useSelector((state) => state.category);
    const { color, category_id, search, min_price, max_price, min_rating } =
        useSelector((state) => state.filter);

    useEffect(() => {
        dispatch(getAllCategoryforFrontend());
    }, [dispatch]);

    useEffect(() => {
        setPage(1);
    }, [category_id, color, min_price, max_price, min_rating]);

    useEffect(() => {
        const categoryFromUrl = searchParams.get("category_id");
        if (categoryFromUrl) {
            dispatch(setCategory(Number(categoryFromUrl)));
            setPage(1);
        }
    }, [dispatch, searchParams]);

    useEffect(() => {
        dispatch(
            getAllProductForFrontend({
                page,
                per_page: perPage,
                category_id,
                search,
                color,
                min_price,
                max_price,
                min_rating,
                sort,
            }),
        );
    }, [
        dispatch,
        page,
        perPage,
        category_id,
        color,
        search,
        min_price,
        max_price,
        min_rating,
        sort,
    ]);

    const categoryList = categories?.categories || [];
    const productList = product?.data || [];
    const groupedSections = groupProductsByCategory(productList, categoryList);
    const activeCategory = categoryList.find(
        (item) => Number(item?.id) === Number(category_id),
    );

    const shopTheme = useMemo(
        () => getCategoryTheme(activeCategory || "default"),
        [activeCategory],
    );

    return (
        <div className="pb-8">
            <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.18),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_20%),linear-gradient(135deg,#fff7ed_0%,#ffffff_45%,#f8fafc_100%)] p-5 md:p-8">
                <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
                            Demo Shop
                        </p>
                        <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-5xl">
                            Shop by business style, not by one mixed catalog.
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                            The storefront is now organized around three clear
                            demo sections: Clothing, Electronics, and Book
                            Store. Pick one directly or browse the full mixed
                            catalog below.
                        </p>
                    </div>
                    <div className="relative h-52 overflow-hidden rounded-[26px] border border-white/80 bg-white shadow-sm md:h-64">
                        <Image
                            src="/banner-left.png"
                            alt="Shop Banner"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
                {categoryList.slice(0, 3).map((category) => {
                    const theme = getCategoryTheme(category);
                    const count =
                        groupedSections.find(
                            (section) =>
                                Number(section.category.id) ===
                                Number(category.id),
                        )?.products.length || 0;

                    return (
                        <button
                            key={category.id}
                            onClick={() => {
                                dispatch(setCategory(category.id));
                                setPage(1);
                            }}
                            className={`rounded-[26px] border p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${theme.panelClass} ${
                                Number(category_id) === Number(category.id)
                                    ? "ring-4 ring-offset-2 " + theme.ringClass
                                    : ""
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeClass}`}
                                >
                                    {theme.label}
                                </span>
                                <span className="text-xs text-slate-500">
                                    {count} items
                                </span>
                            </div>
                            <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                                {theme.headline}
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                {theme.description}
                            </p>
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => {
                                dispatch(setCategory(null));
                                setPage(1);
                            }}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                !category_id
                                    ? "bg-slate-900 text-white"
                                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                            }`}
                        >
                            All Sections
                        </button>
                        {categoryList.slice(0, 3).map((category) => {
                            const theme = getCategoryTheme(category);
                            return (
                                <button
                                    key={category.id}
                                    onClick={() => {
                                        dispatch(setCategory(category.id));
                                        setPage(1);
                                    }}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${theme.badgeClass}`}
                                >
                                    {category.name}
                                </button>
                            );
                        })}
                    </div>

                    <div className="grid gap-3 md:grid-cols-[220px_180px_auto]">
                        <select
                            onChange={(e) => setSort(e.target.value)}
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                        >
                            <option value="">Sort Products</option>
                            <option value="price_asc">Price Ascending</option>
                            <option value="price_desc">Price Descending</option>
                            <option value="newest">Newest</option>
                        </select>

                        <select
                            onChange={(e) => {
                                setPerPageLocal(Number(e.target.value));
                                setPage(1);
                            }}
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                        >
                            <option value={12}>12 Products</option>
                            <option value={24}>24 Products</option>
                            <option value={36}>36 Products</option>
                        </select>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setGrid(2)}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition hover:bg-slate-100"
                            >
                                <Columns2Icon className="size-5" />
                            </button>
                            <button
                                onClick={() => setGrid(3)}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition hover:bg-slate-100"
                            >
                                <Columns3Icon className="size-5" />
                            </button>
                            <button
                                onClick={() => setGrid(4)}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition hover:bg-slate-100"
                            >
                                <Columns4Icon className="size-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                            {activeCategory
                                ? `${activeCategory.name} Collection`
                                : "All Demo Products"}
                        </h3>
                        <p className="text-sm text-slate-500">
                            {activeCategory
                                ? shopTheme.description
                                : "Browse the full seeded storefront catalog across all three demo sections."}
                        </p>
                    </div>
                    <div className="rounded-full bg-slate-50 px-4 py-2 text-sm text-slate-600">
                        {product?.pagination?.total || productList.length} total
                        products
                    </div>
                </div>
            </div>

            {!activeCategory && groupedSections.length > 0 && (
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {groupedSections.map(({ category, products: items }) => {
                        const theme = getCategoryTheme(category);
                        return (
                            <Link
                                key={category.id}
                                href={`/shop?category_id=${category.id}`}
                                className={`rounded-[24px] border p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${theme.panelClass}`}
                            >
                                <div className="flex items-center justify-between">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeClass}`}
                                    >
                                        {category.name}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                        {items.length} products
                                    </span>
                                </div>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {theme.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            )}

            {isLoading ? (
                <div className="mt-6 rounded-[28px] border border-slate-200 bg-white p-10 text-center text-slate-500">
                    Loading products...
                </div>
            ) : !productList.length ? (
                <div className="mt-6 rounded-[28px] border border-slate-200 bg-white p-10 text-center text-slate-500">
                    No products found for this section.
                </div>
            ) : activeCategory ? (
                <div
                    className={`mt-6 grid grid-cols-1 gap-4 ${
                        grid === 2
                            ? "md:grid-cols-2"
                            : grid === 3
                              ? "md:grid-cols-3"
                              : "md:grid-cols-4"
                    }`}
                >
                    {productList.map((item) => {
                        const categoryName =
                            categoryList.find(
                                (category) =>
                                    Number(category.id) ===
                                    Number(item.category_id),
                            )?.name || "Collection";

                        return (
                            <ProductCard
                                key={item.id}
                                product={item}
                                categoryName={categoryName}
                            />
                        );
                    })}
                </div>
            ) : (
                <div className="mt-6 space-y-4">
                    {groupedSections.map(({ category, products: items }, sectionIndex) => {
                        const categoryName = category.name;

                        return (
                            <div key={category.id}>
                                <div
                                    className={`grid grid-cols-1 gap-4 ${
                                        grid === 2
                                            ? "md:grid-cols-2"
                                            : grid === 3
                                              ? "md:grid-cols-3"
                                              : "md:grid-cols-4"
                                    }`}
                                >
                                    {items.map((item) => (
                                        <ProductCard
                                            key={item.id}
                                            product={item}
                                            categoryName={categoryName}
                                        />
                                    ))}
                                </div>
                                {(sectionIndex + 1) % 2 === 0 && sectionIndex !== groupedSections.length - 1 && (
                                    <div className="relative h-48 w-full overflow-hidden rounded-[20px] border border-slate-200 md:h-64">
                                        <Image
                                            src="/banner-promo.png"
                                            alt="Promotional Banner"
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                            <div className="text-center text-white">
                                                <h3 className="text-2xl font-bold md:text-3xl">
                                                    Special Offer
                                                </h3>
                                                <p className="mt-2 text-sm md:text-base">
                                                    Up to 50% off on selected items
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            <div className="mt-8 flex items-center justify-center gap-2">
                <button
                    onClick={() => page > 1 && setPage(page - 1)}
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50"
                >
                    <ChevronLeft className="size-5" />
                </button>

                {[...Array(product?.pagination?.last_page || 0).keys()].map(
                    (index) => (
                        <button
                            key={index}
                            onClick={() => setPage(index + 1)}
                            className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                                product?.pagination?.current_page === index + 1
                                    ? "bg-slate-900 text-white"
                                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                        >
                            {index + 1}
                        </button>
                    ),
                )}

                <button
                    onClick={() =>
                        page < (product?.pagination?.last_page || 1) &&
                        setPage(page + 1)
                    }
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50"
                >
                    <ChevronRight className="size-5" />
                </button>
            </div>
        </div>
    );
};
