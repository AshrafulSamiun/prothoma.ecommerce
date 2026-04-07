"use client";

import { getAllCategoryforFrontend } from "@/Redux/hook/categoryHook";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function MegaMenu() {
    const dispatch = useDispatch();
    const { categories } = useSelector((state) => state.category);
    const [openMobile, setOpenMobile] = useState(null); // 'feature' or null
    const rootRef = useRef(null);

    // close mobile menu if you click outside
    useEffect(() => {
        const onDocClick = (e) => {
            if (!rootRef.current) return;
            if (!rootRef.current.contains(e.target)) setOpenMobile(null);
        };
        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, []);

    useEffect(() => {
        dispatch(getAllCategoryforFrontend());
    }, [dispatch]);

    const topCategories =
        categories?.categories?.filter((item) => Number(item?.level) === 0) ||
        [];
    const childrenByParent = new Map();

    (categories?.categories || [])
        .filter((item) => Number(item?.level) === 1 && item?.parent_id)
        .forEach((item) => {
            const current = childrenByParent.get(item.parent_id) || [];
            current.push(item);
            childrenByParent.set(item.parent_id, current);
        });

    return (
        <>
            <div className="relative group" ref={rootRef}>
                {/* Use a button for mobile click and an anchor for semantics */}
                <button
                    type="button"
                    onClick={(e) => {
                        // stopPropagation not strictly necessary due to document handler,
                        // but keeps desktop hover unaffected
                        e.stopPropagation();
                        setOpenMobile((v) =>
                            v === "feature" ? null : "feature",
                        );
                    }}
                    className="flex items-center space-x-1 hover:text-orange-500 focus:outline-none"
                >
                    <span>Categories</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </button>

                {/* -------------------------
                Desktop: hover mega menu
                ------------------------- */}
                <div
                    className={
                        "hidden md:block absolute left-1/2 top-full bg-white shadow-lg transition-all duration-200 z-50 " +
                        "opacity-0 translate-y-3 -translate-x-1/2 pointer-events-none " +
                        "group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
                    }
                >
                    <div className="grid w-[980px] grid-cols-4 gap-8 rounded bg-white px-8 py-8">
                        {topCategories.map((item) => (
                            <div key={item.id}>
                                <Link
                                    href={`/collection/${item.slug}/${item.id}`}
                                    className="block"
                                >
                                    <div className="flex items-center gap-3">
                                        {item?.image_url ? (
                                            <Image
                                                src={item.image_url}
                                                width={42}
                                                height={42}
                                                alt={item.name || "Category"}
                                                className="rounded-full object-cover"
                                            />
                                        ) : null}
                                        <span className="text-sm font-semibold text-stone-800">
                                            {item?.name}
                                        </span>
                                    </div>
                                </Link>

                                <div className="mt-4 space-y-2">
                                    {(childrenByParent.get(item.id) || [])
                                        .slice(0, 6)
                                        .map((child) => (
                                            <Link
                                                key={child.id}
                                                href={`/collection/${child.slug}/${child.id}`}
                                                className="block text-sm text-stone-500 transition hover:text-orange-500"
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* -------------------------
                Mobile: click dropdown (below parent)
                ------------------------- */}
                <div
                    className={`md:hidden absolute left-0 top-full w-full bg-white shadow-lg transition-all duration-150 z-50 ${
                        openMobile === "feature"
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                >
                    <div className="px-4 py-4">
                        <div className="space-y-3 text-gray-700">
                            {topCategories.map((item) => (
                                <div key={item.id} className="pb-3">
                                    <Link
                                        href={`/collection/${item.slug}/${item.id}`}
                                        className="block font-semibold text-stone-800"
                                    >
                                        {item.name}
                                    </Link>
                                    <div className="mt-2 space-y-2 pl-3">
                                        {(childrenByParent.get(item.id) || [])
                                            .slice(0, 4)
                                            .map((child) => (
                                                <Link
                                                    key={child.id}
                                                    href={`/collection/${child.slug}/${child.id}`}
                                                    className="block text-sm text-stone-500"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* end of relative group */}
            </div>
        </>
    );
}
