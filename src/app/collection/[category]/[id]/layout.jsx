"use client";
import { CenterLoader } from "@/app/components/Common/center-loader";
import { TimedLoader } from "@/app/components/Common/time-loader";
import { baseURL } from "@/Redux/hook/authHook";
import { getAllProductForFrontend } from "@/Redux/hook/productHook";
import { ShopHeader } from "@/modules/shop/ui/components/shop-header";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const COLLECTION_THEMES = {
    new: {
        eyebrow: "Just Dropped",
        title: "New In",
        description:
            "Fresh silhouettes, soft tailoring, and easy statement pieces for the latest chapter of the season.",
        accent: "Fresh arrivals updated weekly",
        note: "Styled with texture, movement, and a lived-in bohemian finish.",
    },
    "best-sellers": {
        eyebrow: "Most Wanted",
        title: "Best Sellers",
        description:
            "The pieces everyone keeps coming back for, from effortless tops to lived-in denim and standout accessories.",
        accent: "The forever favorites",
        note: "A best-of edit built around the strongest silhouettes in the store.",
    },
    clothes: {
        eyebrow: "Wardrobe Core",
        title: "Clothing",
        description:
            "From dresses and soft knits to washed denim and tailoring, this is the everyday clothing edit.",
        accent: "Main category collection",
        note: "Built to feel like a strong category wall with a cleaner fashion-first rhythm.",
    },
};

const defaultTheme = {
    eyebrow: "Collection",
    title: "Shop The Edit",
    description:
        "A curated mix of standout pieces shaped around this category.",
    accent: "Editorial collection",
    note: "Built from the latest seeded catalog.",
};

const getProductImage = (product, index = 0, fallback = "/banner-left.png") =>
    product?.product_images?.[index]?.product_image ||
    product?.product_images?.[0]?.product_image ||
    product?.variants?.[0]?.variant_images?.[0]?.variant_image ||
    fallback;

const Loyout = ({ children }) => {
    const { category, id } = useParams();
    const dispatch = useDispatch();
    const { product } = useSelector((state) => state.product);
    const [categoryData, setCategoryData] = useState(null);

    const isBestSellers = category === "best-sellers";
    const isClothes = category === "clothes";

    const theme = COLLECTION_THEMES[category] || defaultTheme;
    const title = categoryData?.name || theme.title;
    const products = product?.data || [];
    const heroImage =
        categoryData?.image_url ||
        getProductImage(products[0], 0, "/banner-left.png");

    useEffect(() => {
        dispatch(
            getAllProductForFrontend({
                page: 1,
                per_page: 10,
                category_id: id,
            }),
        );
    }, [dispatch, id]);

    useEffect(() => {
        let mounted = true;
        const loadCategory = async () => {
            try {
                const res = await fetch(`${baseURL}/categories/${id}`);
                const json = await res.json();
                if (mounted) {
                    setCategoryData(json?.category || null);
                }
            } catch (error) {
                if (mounted) setCategoryData(null);
            }
        };
        if (id) loadCategory();
        return () => {
            mounted = false;
        };
    }, [id]);

    return (
        <div>
            <section
                className={`overflow-hidden border border-stone-200 bg-[linear-gradient(135deg,#faf7f1_0%,#f5efe7_50%,#ffffff_100%)] rounded-[2rem]"
                }`}
            >
                <div className="grid gap-0 lg:grid-cols-[3fr_7fr]">
                    <div className="flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-12">
                        <div className="space-y-5">
                            <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
                                {theme?.eyebrow || "Collection"}
                            </p>
                            <div className="space-y-3">
                                <h1 className="max-w-xl font-serif text-4xl leading-none text-stone-900 sm:text-5xl">
                                    {title}
                                </h1>
                                <p className="max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
                                    {categoryData?.description ||
                                        theme?.description ||
                                        "A curated mix of standout pieces shaped around this category."}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-6">
                            <div>
                                <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                                    {theme?.accent || "Editorial collection"}
                                </p>
                                <p className="mt-2 max-w-md text-sm text-stone-600">
                                    {theme?.note ||
                                        "Built from the latest seeded catalog."}
                                </p>
                            </div>
                            <a
                                href="#collection-grid"
                                className="rounded-full bg-stone-900 px-6 py-3 text-[11px] uppercase tracking-[0.28em] text-white transition hover:bg-stone-700"
                            >
                                Shop The Drop
                            </a>
                        </div>
                    </div>

                    <div className="relative min-h-[340px] bg-stone-200">
                        <Image
                            src={`/categories/${id}.png`}
                            alt={title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            onError={(e) =>
                                (e.currentTarget.src = "/banner-left.png")
                            }
                        />
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-1 gap-1 container mx-auto py-10 px-6 md:grid-cols-4 md:px-0">
                <ShopHeader />

                <main className="col-span-3">
                    <Suspense fallback={<CenterLoader />}>
                        <TimedLoader>{children}</TimedLoader>
                    </Suspense>
                </main>
            </div>
        </div>
    );
};

export default Loyout;
