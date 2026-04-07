"use client";
import { getAllCategoryforFrontend } from "@/Redux/hook/categoryHook";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import { getProductVariantByIdForFrontend } from "@/modules/product/server/Hooks/varient-hook";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import {
    relatedProductsByCategory,
    singleProduct,
} from "@/Redux/hook/productHook";
import {
    ArrowRightLeftIcon,
    CarIcon,
    FileQuestionIcon,
    Heart,
    RefreshCcw,
    Share2Icon,
    ShoppingCartIcon,
    Star,
    StarHalf,
} from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShareModal } from "../components/share-modal";
import { Description } from "../components/description";
import { Review } from "../components/review";
import { QAA } from "../components/q&a";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { addToCart } from "@/Redux/hook/addToCartHook";
import { toast } from "sonner";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import Link from "next/link";
import ImageZoom from "react-image-zooom";
import {
    getCategoryTheme,
    getProductImage,
    getProductPrice,
    normalizeCategoryKey,
} from "@/modules/storefront/lib/demo-category-theme";
import {
    getProductLayout,
    ProductLayoutNew,
    ProductLayoutClothes,
    ProductLayoutShoes,
    ProductLayoutActivewear,
    ProductLayoutDefault,
} from "./product-layouts";

export const SinglePageView = () => {
    const router = useRouter();
    const { id } = useParams();
    const dispatch = useDispatch();
    const [index, setIndex] = useState(0);
    const { product, relatedProducts } = useSelector((state) => state.product);
    const { categories } = useSelector((state) => state.category);
    const { variants } = useSelector((state) => state.variant);
    const { sizes } = useSelector((state) => state.size);
    const { colors } = useSelector((state) => state.color);
    const [colorId, setColorId] = useState("");
    const [sizeId, setSizeId] = useState("");
    const [variantId, setVariantId] = useState("");
    const [qty, setQty] = useState(1);
    const [isOpen, setIsOpen] = useState(false);

    const increment = () => setQty(qty + 1);
    const decrement = () => qty > 1 && setQty(qty - 1);

    useEffect(() => {
        if (variants?.variants?.length > 0) {
            const first = variants.variants[0];
            setColorId(first.color_id);
            setSizeId(first.size_id);
            setVariantId(first.id);
            console.log("Initial variant set:", first);
        }
    }, [variants]);

    useEffect(() => {
        console.log(
            "Size selection - colorId:",
            colorId,
            "available sizes:",
            variants?.variants
                ?.filter((v) => Number(v.color_id) === Number(colorId))
                .map((v) => ({ size_id: v.size_id, size_name: v.size_name })),
        );
    }, [colorId, variants]);

    useEffect(() => {
        if (colorId && variants?.variants?.length > 0) {
            const availableSizes = variants.variants.filter(
                (v) => Number(v.color_id) === Number(colorId),
            );
            if (availableSizes.length > 0) {
                const currentSizeStillAvailable = availableSizes.some(
                    (s) => Number(s.size_id) === Number(sizeId),
                );
                if (!currentSizeStillAvailable) {
                    setSizeId(availableSizes[0].size_id);
                    setVariantId(availableSizes[0].id);
                }
            }
        }
    }, [colorId, variants]);

    useEffect(() => {
        dispatch(getAllCategoryforFrontend());
        dispatch(getAllSizeFrontend());
        dispatch(getAllColorForFrontend());
        dispatch(singleProduct(id));
        dispatch(getProductVariantByIdForFrontend(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (product?.data?.category_id) {
            dispatch(relatedProductsByCategory(product.data.category_id));
        }
    }, [dispatch, product?.data?.category_id]);

    const handelAddToCart = async () => {
        const token = localStorage.getItem("token");
        console.log("token value:", token, "type:", typeof token, "length:", token ? token.length : 0);

        if (!token || token === "null" || token === "undefined" || token === "") {
            alert("Please login first!");
            router.push(
                `/login?redirect=${encodeURIComponent(window.location.pathname)}`,
            );
            return;
        }

        const data = {
            product_id: Number(id),
            variant_id: Number(variantId),
            quantity: qty,
            size_id: Number(sizeId),
            color_id: Number(colorId),
        };

        const res = await dispatch(addToCart(data)).unwrap();

        if (res?.status) {
            toast.success(res?.message);
        }

        if (res?.status === false) {
            toast.error(res?.message);
        }
    };

    const handelAddWishlist = () => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            router.push(
                `/login?redirect=${encodeURIComponent(
                    window.location.pathname,
                )}`,
            );
            return;
        }

        dispatch(addWishlist({ product_id: product?.id }));
        toast.success("Added to wishlist!");
    };

    const handleBuyNow = () => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            router.push(
                `/login?redirect=${encodeURIComponent(
                    window.location.pathname,
                )}`,
            );
            return;
        }

        router.push(`/checkout`);
    };

    const categoryList = categories?.categories || [];
    const currentCategory = categoryList.find(
        (item) => Number(item?.id) === Number(product?.data?.category_id),
    );

    const categoryKey = normalizeCategoryKey(
        currentCategory?.slug || currentCategory?.name || "default",
    );
    const currentTheme = getCategoryTheme(currentCategory || "default");
    const currentCategoryName = currentCategory?.name || "Collection";

    const currentPrice =
        colorId && sizeId
            ? (variants?.variants?.find(
                  (item) =>
                      Number(item.size_id) === Number(sizeId) &&
                      Number(item.color_id) === Number(colorId),
              )?.selling_price ?? product?.data?.price)
            : product?.data?.price;

    const currentComparePrice =
        colorId && sizeId
            ? (variants?.variants?.find(
                  (item) =>
                      Number(item.size_id) === Number(sizeId) &&
                      Number(item.color_id) === Number(colorId),
              )?.cost_price ?? product?.data?.compare_price)
            : product?.data?.compare_price;

    const handleAddWishlist = () => {
        dispatch(addWishlist({ product_id: product?.id }));
        toast.success("Added to wishlist!");
    };

    const ProductLayoutComponent = getProductLayout(categoryKey);

    const commonProps = {
        product: product?.data,
        variants,
        colors,
        sizes,
        currentPrice,
        currentComparePrice,
        currentTheme,
        categoryName: currentCategoryName,
        onAddToCart: handelAddToCart,
        onAddWishlist: handelAddWishlist,
        onBuyNow: handleBuyNow,
        relatedProducts,
        colorId,
        setColorId,
        sizeId,
        setSizeId,
        variantId,
        setVariantId,
        qty,
        setQty,
    };

    return (
        <div>
            <ProductLayoutComponent {...commonProps} />
        </div>
    );
};
