export const MAIN_CATEGORY_LINKS = [
    { id: 1, name: "New", slug: "new" },
    { id: 2, name: "Best Sellers", slug: "best-sellers" },
    { id: 3, name: "Clothes", slug: "clothes" },
    { id: 4, name: "Jeans", slug: "jeans" },
    { id: 5, name: "Activewear", slug: "activewear" },
    { id: 6, name: "Swim", slug: "swim" },
    { id: 7, name: "Intimates", slug: "intimates" },
    { id: 8, name: "Shoes", slug: "shoes" },
    { id: 9, name: "Accessories", slug: "accessories" },
    { id: 10, name: "Beauty + Wellness", slug: "beauty-wellness" },
    { id: 11, name: "Collections", slug: "collections" },
];

const CATEGORY_THEMES = {
    new: {
        label: "New",
        eyebrow: "Fresh Drop",
        headline: "Just-landed pieces with that first-look energy",
        description:
            "New arrivals, seasonal edits, and newly styled pieces across the brand.",
        badgeClass:
            "bg-rose-100 text-rose-700 border border-rose-200",
        panelClass:
            "border-rose-200 bg-gradient-to-br from-rose-50 via-white to-orange-50",
        accentClass: "text-rose-600",
        buttonClass: "bg-rose-600 hover:bg-rose-700 text-white",
        ringClass: "ring-rose-200",
    },
    "best-sellers": {
        label: "Best Sellers",
        eyebrow: "Most Loved",
        headline: "Customer favorites that define the brand",
        description:
            "The signature silhouettes and hero pieces shoppers keep coming back for.",
        badgeClass:
            "bg-amber-100 text-amber-700 border border-amber-200",
        panelClass:
            "border-amber-200 bg-gradient-to-br from-amber-50 via-white to-stone-50",
        accentClass: "text-amber-700",
        buttonClass: "bg-amber-600 hover:bg-amber-700 text-white",
        ringClass: "ring-amber-200",
    },
    clothes: {
        label: "Clothes",
        eyebrow: "Wardrobe Essentials",
        headline: "Dresses, tops, layers, and soft bohemian staples",
        description:
            "The heart of the brand with dresses, tops, sweaters, jackets, and relaxed silhouettes.",
        badgeClass:
            "bg-orange-100 text-orange-700 border border-orange-200",
        panelClass:
            "border-orange-200 bg-gradient-to-br from-orange-50 via-white to-rose-50",
        accentClass: "text-orange-600",
        buttonClass: "bg-orange-500 hover:bg-orange-600 text-white",
        ringClass: "ring-orange-200",
    },
    jeans: {
        label: "Jeans",
        eyebrow: "Denim Story",
        headline: "Easy denim fits from barrel to wide leg",
        description:
            "Washed, vintage-leaning denim with relaxed shapes and worn-in character.",
        badgeClass: "bg-sky-100 text-sky-700 border border-sky-200",
        panelClass:
            "border-sky-200 bg-gradient-to-br from-sky-50 via-white to-slate-100",
        accentClass: "text-sky-600",
        buttonClass: "bg-sky-600 hover:bg-sky-700 text-white",
        ringClass: "ring-sky-200",
    },
    activewear: {
        label: "Activewear",
        eyebrow: "Movement",
        headline: "Soft active layers with an off-duty feel",
        description:
            "Studio-friendly sets, leggings, bras, and movement pieces with lifestyle styling.",
        badgeClass:
            "bg-lime-100 text-lime-700 border border-lime-200",
        panelClass:
            "border-lime-200 bg-gradient-to-br from-lime-50 via-white to-emerald-50",
        accentClass: "text-lime-700",
        buttonClass: "bg-lime-600 hover:bg-lime-700 text-white",
        ringClass: "ring-lime-200",
    },
    swim: {
        label: "Swim",
        eyebrow: "Vacation Mood",
        headline: "Swim shapes and cover-ups for getaway styling",
        description:
            "Sun-washed swim pieces and throw-on layers with a soft resort feel.",
        badgeClass: "bg-cyan-100 text-cyan-700 border border-cyan-200",
        panelClass:
            "border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-blue-50",
        accentClass: "text-cyan-700",
        buttonClass: "bg-cyan-600 hover:bg-cyan-700 text-white",
        ringClass: "ring-cyan-200",
    },
    intimates: {
        label: "Intimates",
        eyebrow: "Soft Layers",
        headline: "Close-to-body pieces that still feel styled",
        description:
            "Bralettes, bodysuits, and sleep-ready essentials with a romantic edge.",
        badgeClass:
            "bg-fuchsia-100 text-fuchsia-700 border border-fuchsia-200",
        panelClass:
            "border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50",
        accentClass: "text-fuchsia-700",
        buttonClass: "bg-fuchsia-600 hover:bg-fuchsia-700 text-white",
        ringClass: "ring-fuchsia-200",
    },
    shoes: {
        label: "Shoes",
        eyebrow: "Finish The Look",
        headline: "Boots, sandals, and everyday statement pairs",
        description:
            "Footwear with personality, from grounded boots to light warm-weather sandals.",
        badgeClass: "bg-stone-100 text-stone-700 border border-stone-200",
        panelClass:
            "border-stone-200 bg-gradient-to-br from-stone-50 via-white to-zinc-50",
        accentClass: "text-stone-700",
        buttonClass: "bg-stone-700 hover:bg-stone-800 text-white",
        ringClass: "ring-stone-200",
    },
    accessories: {
        label: "Accessories",
        eyebrow: "Add-Ons",
        headline: "Bags, jewelry, hats, and styling details",
        description:
            "The final layer of texture and detail across the clothing brand.",
        badgeClass:
            "bg-violet-100 text-violet-700 border border-violet-200",
        panelClass:
            "border-violet-200 bg-gradient-to-br from-violet-50 via-white to-purple-50",
        accentClass: "text-violet-700",
        buttonClass: "bg-violet-600 hover:bg-violet-700 text-white",
        ringClass: "ring-violet-200",
    },
    "beauty-wellness": {
        label: "Beauty + Wellness",
        eyebrow: "Slow Rituals",
        headline: "Scent, skincare, and calm everyday self-care",
        description:
            "A softer wellness corner with scent, body care, and thoughtful daily rituals.",
        badgeClass:
            "bg-emerald-100 text-emerald-700 border border-emerald-200",
        panelClass:
            "border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50",
        accentClass: "text-emerald-700",
        buttonClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
        ringClass: "ring-emerald-200",
    },
    collections: {
        label: "Collections",
        eyebrow: "Editorial Edits",
        headline: "Curated capsules and styled seasonal stories",
        description:
            "Festival, weekend, vacation, and denim-driven edits grouped like styled stories.",
        badgeClass: "bg-indigo-100 text-indigo-700 border border-indigo-200",
        panelClass:
            "border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50",
        accentClass: "text-indigo-700",
        buttonClass: "bg-indigo-600 hover:bg-indigo-700 text-white",
        ringClass: "ring-indigo-200",
    },
    default: {
        label: "Category",
        eyebrow: "Brand Edit",
        headline: "Curated clothing stories and seasonal essentials",
        description: "A clothing-brand collection page with a soft editorial tone.",
        badgeClass: "bg-gray-100 text-gray-700 border border-gray-200",
        panelClass:
            "border-gray-200 bg-gradient-to-br from-gray-50 via-white to-slate-50",
        accentClass: "text-gray-700",
        buttonClass: "bg-gray-900 hover:bg-gray-800 text-white",
        ringClass: "ring-gray-200",
    },
};

export const normalizeCategoryKey = (value) =>
    String(value || "")
        .trim()
        .toLowerCase()
        .replace(/\+/g, "plus")
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export const getCategoryTheme = (category) => {
    const key = normalizeCategoryKey(category?.slug || category?.name || category);
    return CATEGORY_THEMES[key] || CATEGORY_THEMES.default;
};

export const getProductPrice = (product) => {
    const variants = product?.variants || product?.product_variants || [];
    
    if (variants && variants.length > 0) {
        const prices = variants
            .map(v => v?.price || v?.selling_price)
            .filter(p => p != null && !isNaN(p));
        
        if (prices.length > 0) {
            return Math.min(...prices).toFixed(2);
        }
    }
    
    return product?.price ?? product?.selling_price ?? 0;
};

export const getProductComparePrice = (product) => {
    const variants = product?.variants || product?.product_variants || [];
    
    if (variants && variants.length > 0) {
        const prices = variants
            .map(v => v?.compare_price)
            .filter(p => p != null && !isNaN(p));
        
        if (prices.length > 0) {
            return Math.min(...prices).toFixed(2);
        }
    }
    
    return product?.compare_price || null;
};

export const getProductImage = (product) =>
    product?.product_images?.[0]?.product_image || "/banner-left.png";

export const groupProductsByCategory = (products = [], categories = []) =>
    categories
        .map((category) => ({
            category,
            products: products.filter(
                (product) =>
                    Number(product?.category_id) === Number(category?.id),
            ),
        }))
        .filter((section) => section.products.length > 0);
