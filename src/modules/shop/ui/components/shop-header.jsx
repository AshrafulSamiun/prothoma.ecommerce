"use client";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import {
    setCategory,
    setColor,
    setMaxPrice,
    setMinPrice,
    setRating,
} from "@/Redux/sidebarSlice";
import { getAllCategoryforFrontend } from "@/Redux/hook/categoryHook";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

const FilterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CategoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
    </svg>
);

const ColorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
);

const PriceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const RatingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export const ShopHeader = () => {
    const [open, setOpen] = useState(false);
    const [selectedPriceId, setSelectedPriceId] = useState(null);
    const dispatch = useDispatch();
    const { categories } = useSelector((state) => state.category);
    const { colors } = useSelector((state) => state.color);
    const { color, category_id, min_rating, min_price, max_price } = useSelector((state) => state.filter);

    useEffect(() => {
        dispatch(getAllCategoryforFrontend());
        dispatch(getAllColorForFrontend());
    }, [dispatch]);

    const handleColorChange = (id) => {
        dispatch(setColor(color === id ? null : id));
    };

    const handleCategoryChange = (id) => {
        dispatch(setCategory(category_id === id ? null : id));
    };

    const handlePriceRange = (range) => {
        let minPriceVal = 0;
        let maxPriceVal = null;

        if (range.value.includes("-")) {
            const [min, max] = range.value.split("-").map(Number);
            minPriceVal = min;
            maxPriceVal = max;
        } else {
            minPriceVal = Number(range.value.replace("+", ""));
            maxPriceVal = null;
        }

        if (selectedPriceId === range.id) {
            dispatch(setMinPrice(null));
            dispatch(setMaxPrice(null));
            setSelectedPriceId(null);
        } else {
            dispatch(setMinPrice(minPriceVal));
            dispatch(setMaxPrice(maxPriceVal));
            setSelectedPriceId(range.id);
        }
    };

    const handleRating = (rating) => {
        dispatch(setRating(min_rating === rating ? null : rating));
    };

    const handleClearAll = () => {
        dispatch(setCategory(null));
        dispatch(setColor(null));
        dispatch(setMaxPrice(null));
        dispatch(setMinPrice(null));
        dispatch(setRating(null));
        setSelectedPriceId(null);
    };

    const hasActiveFilters = color || category_id || min_rating || min_price || max_price;

    const priceRanges = [
        { id: 1, label: "$0 - $50", value: "0-50" },
        { id: 2, label: "$51 - $100", value: "51-100" },
        { id: 3, label: "$101 - $200", value: "101-200" },
        { id: 4, label: "$201 - $500", value: "201-500" },
        { id: 5, label: "$500+", value: "500+" },
    ];

    const isPriceActive = (rangeId) => {
        if (rangeId === 1 && min_price === 0 && max_price === 50) return true;
        if (rangeId === 2 && min_price === 51 && max_price === 100) return true;
        if (rangeId === 3 && min_price === 101 && max_price === 200) return true;
        if (rangeId === 4 && min_price === 201 && max_price === 500) return true;
        if (rangeId === 5 && min_price >= 500 && max_price === null) return true;
        return false;
    };

    const CustomCheckbox = ({ checked, onClick, activeClass = "bg-orange-500 border-orange-500" }) => (
        <div 
            onClick={onClick}
            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center cursor-pointer transition-all ${checked ? activeClass : "border-gray-300 hover:border-orange-400"}`}
        >
            {checked && <CheckIcon />}
        </div>
    );

    const FilterSection = ({ icon, title, iconBg, children, sectionClass = "" }) => (
        <div className={`bg-gradient-to-r ${sectionClass} rounded-xl p-4 border`}>
            <div className="flex items-center gap-2 mb-3">
                <span className={`w-8 h-8 ${iconBg} rounded-lg flex items-center justify-center`}>
                    {icon}
                </span>
                <h3 className="text-lg font-bold text-gray-800">{title}</h3>
            </div>
            <div className="pl-10">
                {children}
            </div>
        </div>
    );

    return (
        <div>
            <button
                onClick={() => setOpen(true)}
                className="max-[779px]:hidden mb-4 flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
                <FilterIcon />
                Filters
                {hasActiveFilters && (
                    <span className="bg-white text-orange-600 text-xs px-2 py-0.5 rounded-full font-bold">
                        Active
                    </span>
                )}
            </button>

            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 max-[779px]:hidden"
                />
            )}

            <aside
                className={`fixed max-[779px]:hidden lg:static top-0 right-0 h-full w-80 max-w-[90vw] bg-white rounded-l-2xl shadow-2xl p-6 space-y-5 transform transition-transform z-50 overflow-y-auto
                ${open ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}
            >
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <span className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                            <FilterIcon />
                        </span>
                        Filters
                    </h2>
                    <button
                        onClick={() => setOpen(false)}
                        className="max-[779px]:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {hasActiveFilters && (
                    <button
                        onClick={handleClearAll}
                        className="w-full py-2.5 px-4 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border border-red-100"
                    >
                        <TrashIcon />
                        Clear All Filters
                    </button>
                )}

                <FilterSection 
                    icon={<CategoryIcon />} 
                    title="Categories" 
                    iconBg="bg-orange-500"
                    sectionClass="from-orange-50 to-amber-50 border-orange-100"
                >
                    <div className="space-y-2">
                        {categories?.categories?.map((cat, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => handleCategoryChange(cat?.id)}
                            >
                                <CustomCheckbox checked={category_id === cat?.id} />
                                <span className={`text-gray-600 group-hover:text-gray-900 transition-colors ${category_id === cat?.id ? "font-semibold text-orange-600" : ""}`}>
                                    {cat?.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </FilterSection>

                <FilterSection 
                    icon={<ColorIcon />} 
                    title="Color" 
                    iconBg="bg-gradient-to-r from-purple-500 to-pink-500"
                    sectionClass="from-purple-50 to-pink-50 border-purple-100"
                >
                    <div className="flex flex-wrap gap-3">
                        {colors?.colors?.slice(0, 8).map((col, i) => (
                            <button
                                key={i}
                                onClick={() => handleColorChange(col?.id)}
                                className={`w-10 h-10 rounded-full border-3 border-white shadow-md transition-all hover:scale-110 ${color === col?.id ? "ring-4 ring-orange-400 ring-offset-2" : ""}`}
                                style={{ backgroundColor: col?.code }}
                                title={col?.name}
                            />
                        ))}
                    </div>
                </FilterSection>

                <FilterSection 
                    icon={<PriceIcon />} 
                    title="Price Range" 
                    iconBg="bg-gradient-to-r from-blue-500 to-cyan-500"
                    sectionClass="from-blue-50 to-cyan-50 border-blue-100"
                >
                    <div className="space-y-2">
                        {priceRanges.map((range, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => handlePriceRange(range)}
                            >
                                <CustomCheckbox checked={isPriceActive(range.id)} activeClass="bg-blue-500 border-blue-500" />
                                <span className={`text-gray-600 group-hover:text-gray-900 transition-colors ${isPriceActive(range.id) ? "font-semibold text-blue-600" : ""}`}>
                                    {range.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </FilterSection>

                <FilterSection 
                    icon={<RatingIcon />} 
                    title="Rating" 
                    iconBg="bg-gradient-to-r from-yellow-400 to-amber-500"
                    sectionClass="from-yellow-50 to-amber-50 border-yellow-100"
                >
                    <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((r) => (
                            <div
                                key={r}
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => handleRating(r)}
                            >
                                <CustomCheckbox checked={min_rating === r} activeClass="bg-yellow-400 border-yellow-400" />
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={i < r ? "text-yellow-400" : "text-gray-300"}>★</span>
                                    ))}
                                    <span className={`ml-1 text-sm ${min_rating === r ? "font-semibold text-yellow-600" : "text-gray-500"}`}>
                                        & Up
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </FilterSection>
            </aside>
        </div>
    );
};