"use client";

import { baseURL } from "@/Redux/hook/authHook";
import { getAllProductForFrontend } from "@/Redux/hook/productHook";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import {
    ChevronLeft,
    ChevronRight,
    Columns2Icon,
    Columns3Icon,
    Columns4Icon,
    SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const COLLECTION_THEMES = {
    new: {
        eyebrow: "Just Dropped",
        title: "New In",
        description:
            "Fresh silhouettes, soft tailoring, and easy statement pieces for the latest chapter of the season.",
        accent: "Fresh arrivals updated weekly",
        note: "Styled with texture, movement, and a lived-in bohemian finish.",
        promoTitle: "The New Mood",
        promoText:
            "Easy dresses, washed denim, soft knits, and new accessories made for day-to-night dressing.",
    },
    "best-sellers": {
        eyebrow: "Most Wanted",
        title: "Best Sellers",
        description:
            "The pieces everyone keeps coming back for, from effortless tops to lived-in denim and standout accessories.",
        accent: "The forever favorites",
        note: "A best-of edit built around the strongest silhouettes in the store.",
        promoTitle: "The Icons",
        promoText:
            "These styles are the most reached-for pieces in the wardrobe: polished, relaxed, and easy to repeat.",
    },
    clothes: {
        eyebrow: "Wardrobe Core",
        title: "Clothing",
        description:
            "From dresses and soft knits to washed denim and tailoring, this is the everyday clothing edit.",
        accent: "Main category collection",
        note: "Built to feel like a strong category wall with a cleaner fashion-first rhythm.",
        promoTitle: "Shop Clothing",
        promoText:
            "A broad edit of dresses, tops, sweaters, pants, jackets, and denim-shaped essentials.",
    },
};

const defaultTheme = {
    eyebrow: "Collection",
    title: "Shop The Edit",
    description:
        "A curated mix of standout pieces shaped around this category.",
    accent: "Editorial collection",
    note: "Built from the latest seeded catalog.",
    promoTitle: "Curated For Now",
    promoText:
        "A focused assortment of wardrobe pieces with softer palettes and lived-in styling.",
};

const formatPrice = (price) => {
    const value = Number(price || 0);
    return `$${value.toFixed(2)}`;
};

const getProductImage = (product, index = 0, fallback = "/banner-left.png") =>
    product?.product_images?.[index]?.product_image ||
    product?.product_images?.[0]?.product_image ||
    product?.variants?.[0]?.variant_images?.[0]?.variant_image ||
    fallback;

const getProductPrice = (product) =>
    product?.display_price ||
    product?.variants?.[0]?.price ||
    product?.variants?.[0]?.selling_price ||
    product?.price ||
    0;

const getVariantLabel = (product) => {
    const variant = product?.variants?.[0];
    const pieces = [variant?.color_name, variant?.size_name].filter(Boolean);
    return pieces.join(" / ");
};

export const CollectionViews = () => {
    const { id, category } = useParams();
    const dispatch = useDispatch();
    const { product, isLoading } = useSelector((state) => state.product);
    const { search } = useSelector((state) => state.filter);
    const [hoveredProduct, setHoveredProduct] = useState(null);

    const [grid, setGrid] = useState(4);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(24);
    const [sort, setSort] = useState("newest");
    const [categoryData, setCategoryData] = useState(null);
    const [childCategories, setChildCategories] = useState([]);
    const [allCategories, setAllCategories] = useState([]);

    const handleWishlist = (e, productId) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(addWishlist({ product_id: productId }));
    };

    const getHoverImage = (item) => {
        const images = item?.product_images || [];
        if (images.length > 1 && hoveredProduct === item.id) {
            return (
                images[1]?.product_image || getProductImage(item, 0, heroImage)
            );
        }
        return getProductImage(item, 0, heroImage);
    };

    const theme = COLLECTION_THEMES[category] || defaultTheme;
    const isBestSellers = category === "best-sellers";
    const isClothes = category === "clothes";

    useEffect(() => {
        dispatch(
            getAllProductForFrontend({
                page,
                per_page: perPage,
                category_id: id,
                sort,
                search,
            }),
        );
    }, [dispatch, page, perPage, sort, id, search]);

    useEffect(() => {
        let mounted = true;

        const loadCategoryContext = async () => {
            try {
                const [categoryRes, categoriesRes] = await Promise.all([
                    fetch(`${baseURL}/categories/${id}`),
                    fetch(`${baseURL}/product-categories`),
                ]);

                const categoryJson = await categoryRes.json();
                const categoriesJson = await categoriesRes.json();

                if (!mounted) {
                    return;
                }

                setCategoryData(categoryJson?.category || null);
                setAllCategories(categoriesJson?.categories || []);
                setChildCategories(
                    (categoriesJson?.categories || []).filter(
                        (item) => String(item?.parent_id) === String(id),
                    ),
                );
            } catch (error) {
                if (mounted) {
                    setCategoryData(null);
                    setChildCategories([]);
                    setAllCategories([]);
                }
            }
        };

        loadCategoryContext();

        return () => {
            mounted = false;
        };
    }, [id]);

    const products = product?.data || [];
    const pagination = product?.pagination || {};
    const title = categoryData?.name || theme.title;
    const heroImage =
        categoryData?.image_url ||
        getProductImage(products[0], 0, "/banner-left.png");

    const featureCards = useMemo(
        () => [
            {
                title: childCategories[0]?.name || "New Dresses",
                image:
                    childCategories[0]?.image_url ||
                    getProductImage(products[0], 0, heroImage),
                href: childCategories[0]
                    ? `/collection/${childCategories[0].slug}/${childCategories[0].id}`
                    : `/collection/${category}/${id}`,
            },
            {
                title: childCategories[1]?.name || "New Denim",
                image:
                    childCategories[1]?.image_url ||
                    getProductImage(products[1], 0, heroImage),
                href: childCategories[1]
                    ? `/collection/${childCategories[1].slug}/${childCategories[1].id}`
                    : `/collection/${category}/${id}`,
            },
            {
                title: childCategories[2]?.name || "Editor Picks",
                image: getProductImage(products[2], 0, heroImage),
                href: products[2]
                    ? `/product/${products[2].id}`
                    : `/collection/${category}/${id}`,
            },
        ],
        [childCategories, products, heroImage, category, id],
    );

    const clothesTiles = useMemo(() => {
        const findCategory = (name) =>
            allCategories.find((item) => item?.name === name);

        const tileConfig = [
            {
                name: "Tops",
                image:
                    findCategory("Tops")?.image_url ||
                    getProductImage(products[0], 0, heroImage),
                target: findCategory("Tops"),
            },
            {
                name: "Sweaters",
                image:
                    findCategory("Sweaters")?.image_url ||
                    getProductImage(products[1], 0, heroImage),
                target: findCategory("Sweaters"),
            },
            {
                name: "Jeans",
                image:
                    findCategory("Jeans")?.image_url ||
                    getProductImage(products[2], 0, heroImage),
                target: findCategory("Jeans"),
            },
            {
                name: "Pants",
                image:
                    findCategory("Pants")?.image_url ||
                    getProductImage(products[3], 0, heroImage),
                target: findCategory("Pants"),
            },
            {
                name: "Jackets",
                image:
                    findCategory("Jackets")?.image_url ||
                    getProductImage(products[4], 0, heroImage),
                target: findCategory("Jackets"),
            },
            {
                name: "Dresses",
                image:
                    findCategory("Dresses")?.image_url ||
                    getProductImage(products[5], 0, heroImage),
                target: findCategory("Dresses"),
            },
        ];

        return tileConfig.map((item) => ({
            ...item,
            href: item.target
                ? `/collection/${item.target.slug}/${item.target.id}`
                : `/collection/${category}/${id}`,
        }));
    }, [allCategories, products, heroImage, category, id]);

    const gridClass =
        grid === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : grid === 3
              ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";

    const sectionShellClass = isBestSellers
        ? "rounded-[1.25rem] border border-stone-200 bg-white px-4 py-5 shadow-[0_18px_70px_rgba(26,26,26,0.05)] sm:px-5"
        : isClothes
          ? "rounded-none border-0 bg-white px-0 py-0 shadow-none"
          : "rounded-[1.75rem] border border-stone-200 bg-white px-5 py-5 shadow-[0_18px_70px_rgba(26,26,26,0.05)] sm:px-6";

    const cardImageClass = isBestSellers
        ? "relative aspect-[3/4] overflow-hidden rounded-[0.9rem] bg-stone-100"
        : isClothes
          ? "relative aspect-[4/5] overflow-hidden rounded-none bg-stone-100"
          : "relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-stone-100";

    const goToPage = (nextPage) => {
        if (
            nextPage >= 1 &&
            nextPage <= (pagination?.last_page || 1) &&
            nextPage !== page
        ) {
            setPage(nextPage);
        }
    };

    return (
        <div className={`pb-10 ${isClothes ? "space-y-6" : "space-y-8"}`}>
            <section className={sectionShellClass}>
                <div className="flex flex-col gap-3 md:gap-4 border-b border-stone-100 pb-4 md:pb-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-stone-500">
                            {theme.promoTitle}
                        </p>
                        <h3 className="mt-1 md:mt-2 font-serif text-xl md:text-3xl text-stone-900">
                            {products.length} pieces in this edit
                        </h3>
                        <p className="mt-1 md:mt-2 max-w-2xl text-xs md:text-sm leading-5 md:leading-7 text-stone-600">
                            {theme.promoText}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <select
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value);
                                setPage(1);
                            }}
                            className="rounded-full border border-stone-300 px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-stone-700 outline-none"
                        >
                            <option value="newest">Newest First</option>
                            <option value="price_asc">
                                Price: Low to High
                            </option>
                            <option value="price_desc">
                                Price: High to Low
                            </option>
                        </select>

                        <select
                            value={perPage}
                            onChange={(e) => {
                                setPerPage(Number(e.target.value));
                                setPage(1);
                            }}
                            className="rounded-full border border-stone-300 px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-stone-700 outline-none"
                        >
                            <option value={12}>12</option>
                            <option value={24}>24</option>
                            <option value={36}>36</option>
                        </select>

                        <div className="hidden md:flex items-center gap-2 rounded-full border border-stone-300 p-1">
                            <button
                                onClick={() => setGrid(2)}
                                className={`rounded-full p-2 ${grid === 2 ? "bg-stone-900 text-white" : "text-stone-500"}`}
                                aria-label="Two column grid"
                            >
                                <Columns2Icon className="size-4" />
                            </button>
                            <button
                                onClick={() => setGrid(3)}
                                className={`rounded-full p-2 ${grid === 3 ? "bg-stone-900 text-white" : "text-stone-500"}`}
                                aria-label="Three column grid"
                            >
                                <Columns3Icon className="size-4" />
                            </button>
                            <button
                                onClick={() => setGrid(4)}
                                className={`rounded-full p-2 ${grid === 4 ? "bg-stone-900 text-white" : "text-stone-500"}`}
                                aria-label="Four column grid"
                            >
                                <Columns4Icon className="size-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    id="collection-grid"
                    className={`mt-4 md:mt-6 grid gap-x-3 md:gap-x-4 gap-y-6 md:gap-y-8 ${
                        isClothes
                            ? "grid-cols-2 md:grid-cols-2 xl:grid-cols-3"
                            : isBestSellers
                              ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                              : gridClass
                    }`}
                >
                    {isLoading && !products.length
                        ? Array.from({ length: 8 }).map((_, index) => (
                              <div key={index} className="space-y-3">
                                  <div
                                      className={`animate-pulse bg-stone-100 ${
                                          isBestSellers
                                              ? "aspect-[3/4] rounded-[0.9rem]"
                                              : "aspect-[4/5] rounded-[1.5rem]"
                                      }`}
                                  />
                                  <div className="h-3 w-24 animate-pulse rounded bg-stone-100" />
                                  <div className="h-4 w-40 animate-pulse rounded bg-stone-100" />
                                  <div className="h-3 w-20 animate-pulse rounded bg-stone-100" />
                              </div>
                          ))
                        : products.map((item, index) => {
                              const image = getProductImage(item, 0, heroImage);
                              const price = getProductPrice(item);
                              const variantLabel = getVariantLabel(item);

                              return (
                                  <div key={item.id} className="space-y-3">
                                      {category === "new" && index === 5 && (
                                          <div className="mb-8 overflow-hidden rounded-[1.5rem] border border-stone-200 bg-[#f6efe7] p-6">
                                              <p className="text-[10px] uppercase tracking-[0.32em] text-stone-500">
                                                  Editorial Note
                                              </p>
                                              <h3 className="mt-3 font-serif text-3xl text-stone-900">
                                                  New textures, softer
                                                  tailoring, and ready-to-layer
                                                  pieces.
                                              </h3>
                                              <p className="mt-3 text-sm leading-7 text-stone-600">
                                                  This edit leans into the
                                                  reference mood with warm
                                                  neutrals, washed denim, and
                                                  statement pieces that still
                                                  feel easy.
                                              </p>
                                          </div>
                                      )}

                                      {isBestSellers && index === 7 && (
                                          <div className="mb-8 overflow-hidden rounded-[1rem] border border-stone-200 bg-[#f4ede5] p-5">
                                              <p className="text-[10px] uppercase tracking-[0.32em] text-stone-500">
                                                  Our Signature Story
                                              </p>
                                              <h3 className="mt-3 font-serif text-2xl text-stone-900">
                                                  The pieces our customers keep
                                                  on repeat.
                                              </h3>
                                              <p className="mt-3 text-sm leading-7 text-stone-600">
                                                  Relaxed tailoring, textured
                                                  layers, washed neutrals, and
                                                  the accessories that finish
                                                  the whole mood.
                                              </p>
                                          </div>
                                      )}

                                      {isClothes && index === 3 && (
                                          <div className="md:col-span-2 xl:col-span-3 mb-4 overflow-hidden">
                                              <div className="grid grid-cols-1 md:grid-cols-3">
                                                  {products
                                                      .slice(0, 3)
                                                      .map((promo) => (
                                                          <div
                                                              key={`promo-${promo.id}`}
                                                              className="relative aspect-[4/5]"
                                                          >
                                                              <Image
                                                                  src={getProductImage(
                                                                      promo,
                                                                      0,
                                                                      heroImage,
                                                                  )}
                                                                  alt={
                                                                      promo.name
                                                                  }
                                                                  fill
                                                                  className="object-cover"
                                                                  sizes="(max-width: 768px) 100vw, 33vw"
                                                              />
                                                          </div>
                                                      ))}
                                              </div>
                                              <div className="flex items-center justify-center bg-[#507d72] px-4 py-4 text-center text-xs uppercase tracking-[0.2em] text-white">
                                                  Free Express Shipping +
                                                  Returns
                                              </div>
                                          </div>
                                      )}

                                      <Link
                                          href={`/product/${item.id}`}
                                          className="group block"
                                      >
                                          <div
                                              className={`${cardImageClass} relative`}
                                              onMouseEnter={() =>
                                                  setHoveredProduct(item.id)
                                              }
                                              onMouseLeave={() =>
                                                  setHoveredProduct(null)
                                              }
                                          >
                                              <Image
                                                  src={getHoverImage(item)}
                                                  alt={item.name}
                                                  fill
                                                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                                                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                                              />
                                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                                                  <span className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-stone-800">
                                                      Shop Now
                                                  </span>
                                              </div>
                                              <button
                                                  onClick={(e) =>
                                                      handleWishlist(e, item.id)
                                                  }
                                                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-stone-600 transition hover:scale-110 hover:bg-white hover:text-red-500"
                                              >
                                                  <svg
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      className="h-5 w-5"
                                                      fill="none"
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
                                          </div>
                                      </Link>

<div className="space-y-2 px-0 md:px-1">
                                           <Link href={`/product/${item.id}`}>
                                               <h3 className="text-[13px] md:text-[15px] text-stone-900 transition hover:text-stone-600">
                                                   {item.name}
                                               </h3>
                                           </Link>
                                           <div className="flex items-center justify-between gap-3">
                                               <p className="text-xs md:text-sm font-medium text-stone-900">
                                                   {formatPrice(price)}
                                               </p>
                                               <p className="text-[10px] md:text-xs uppercase tracking-[0.22em] text-stone-400">
                                                   {category === "new"
                                                       ? "New"
                                                       : isBestSellers
                                                         ? "Best"
                                                         : "In Stock"}
                                               </p>
                                           </div>
                                           <div className="hidden md:flex items-center gap-2">
                                              {item?.variants
                                                  ?.slice(0, isClothes ? 6 : 3)
                                                  .map((variant) => (
                                                      <span
                                                          key={variant.id}
                                                          className="inline-block h-4 w-4 rounded-full border border-stone-300"
                                                          style={{
                                                              backgroundColor:
                                                                  variant?.color_code ||
                                                                  "#e7e2d9",
                                                          }}
                                                          title={
                                                              variant?.color_name ||
                                                              variantLabel
                                                          }
                                                      />
                                                  ))}
                                          </div>
                                          {isClothes && variantLabel && (
                                              <p className="text-xs tracking-[0.04em] text-stone-500">
                                                  {variantLabel}
                                              </p>
                                          )}
                                      </div>
                                  </div>
                              );
                          })}
                </div>

                {!isLoading && !products.length && (
                    <div className="py-10 md:py-16 text-center">
                        <p className="text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-stone-400">
                            Nothing here yet
                        </p>
                        <h3 className="mt-2 md:mt-3 font-serif text-xl md:text-3xl text-stone-900">
                            This collection is waiting for new pieces.
                        </h3>
                    </div>
                )}

                {!isClothes && (
                    <div className="mt-6 md:mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-stone-100 pt-4 md:pt-6">
                        <button
                            onClick={() => goToPage(page - 1)}
                            disabled={page <= 1}
                            className="inline-flex items-center rounded-full border border-stone-300 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-stone-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft className="mr-1 size-3 md:size-4" />
                            Prev
                        </button>

                        {Array.from(
                            { length: pagination?.last_page || 1 },
                            (_, index) => index + 1,
                        ).map((pageNumber) => (
                            <button
                                key={pageNumber}
                                onClick={() => goToPage(pageNumber)}
                                className={`h-8 md:h-10 w-8 md:w-10 rounded-full text-xs md:text-sm ${
                                    pageNumber ===
                                    (pagination?.current_page || 1)
                                        ? "bg-stone-900 text-white"
                                        : "border border-stone-300 text-stone-700"
                                }`}
                            >
                                {pageNumber}
                            </button>
                        ))}

                        <button
                            onClick={() => goToPage(page + 1)}
                            disabled={page >= (pagination?.last_page || 1)}
                            className="inline-flex items-center rounded-full border border-stone-300 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-stone-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight className="ml-1 size-3 md:size-4" />
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};
