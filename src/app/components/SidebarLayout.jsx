// app/components/SidebarLayout.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Heart,
    KeyRound,
    LogIn,
    LogOutIcon,
    Search,
    ShoppingCart,
    UserRound,
    X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCart } from "@/Redux/hook/addToCartHook";
import { setSearch } from "@/Redux/sidebarSlice";
import { getAllCategoryforFrontend } from "@/Redux/hook/categoryHook";
import { logoutUser } from "@/Redux/hook/authHook";
import Image from "next/image";

export default function SidebarLayout({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [value, setValue] = useState("");
    const [count, setCount] = useState();
    const [hoveredCategory, setHoveredCategory] = useState(null);
    const { carts } = useSelector((state) => state.cart);
    const { categories } = useSelector((state) => state.category);
    const dispatch = useDispatch();
    const [token, setToken] = useState();
    const { user, isLoading, error } = useSelector((state) => state.auth);
    const dropdowns = [
        {
            icon: <UserRound size={20} className="text-white" />,
            route: "/dashboard",
            text: "Dashboard",
        },
    ];

    const nonUsers = [
        {
            icon: <LogIn size={20} className="text-white" />,
            route: "/login",
            text: "Login",
        },
        {
            icon: <KeyRound size={20} className="text-white" />,
            route: "/register",
            text: "Register",
        },
    ];

    const categoryList = categories?.categories || categories || [];

    const topCategories = Array.isArray(categoryList)
        ? categoryList.filter((item) => Number(item?.level) === 0)
        : [];

    const childrenByParent = new Map();

    if (Array.isArray(categoryList)) {
        categoryList
            .filter((item) => Number(item?.level) === 1 && item?.parent_id)
            .forEach((item) => {
                const current = childrenByParent.get(item.parent_id) || [];
                current.push(item);
                childrenByParent.set(item.parent_id, current);
            });
    }

    const logout = () => {
        dispatch(logoutUser());
    };

    const toggleDropdown = (id) => {
        const mobileMenu = document.getElementById(id + "Mobile");
        if (mobileMenu) {
            mobileMenu.classList.toggle("dropdown-open");
            mobileMenu.classList.toggle("hidden");
        }
    };

    useEffect(() => {
        dispatch(getAllCart());
        dispatch(getAllCategoryforFrontend());
    }, [dispatch]);

    useEffect(() => {
        setCount(carts?.cart?.items.length ? carts?.cart?.items.length : 0);
    }, [carts]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            dispatch(setSearch(value));
        }
    };

    const handelSearch = () => {
        dispatch(setSearch(value));
    };

    return (
        <>
            {/* Top Bar */}
            <div className="bg-black text-white text-xs py-2">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="hidden md:block uppercase ml-10">
                        <span className=" font-bold">FREE SHIPPING!</span>{" "}
                        <span>On orders ৳4999+</span>
                    </div>
                    <div className="flex items-center text-sm font-bold space-x-6 ml-auto">
                        <Link
                            href="/about"
                            className="hover:text-orange-400 transition"
                        >
                            About Us
                        </Link>
                        <Link
                            href="/contact"
                            className="hover:text-orange-400 transition"
                        >
                            Contact Us
                        </Link>
                        <div className="flex items-center space-x-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 flex items-center justify-center bg-blue-600 rounded-full text-white hover:bg-blue-700 transition"
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
                                </svg>
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 flex items-center justify-center bg-red-600 rounded-full text-white hover:bg-red-700 transition"
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M19.615,3.184c-3.604-.246-11.631-.245-15.23,0C.816,3.673,0,4.414,0,5.155v14.69c0,1.104,1.432,2.024,2.806,1.99,1.168-.029,2.357-.463,3.261-.992,1.15-.679,2.108-1.606,2.846-2.795,1.236-1.984,1.783-4.186,1.575-6.467.059-.41.089-.823.089-1.234,0-2.243-.001-4.485-.002-6.627,0-1.107.443-1.967,1.196-2.473,1.003-.679,2.294-.685,3.373-.685,1.078,0,2.368,0,3.445.01,1.107-.003,1.845-.218,2.534-.787.692-.57,1.043-1.395,1.043-2.461,0-.74-.001-1.477-.002-2.216,0-1.656-1.167-2.79-2.663-2.79ZM15.845,8.433l-4.764,2.756L8.279,8.433Zm2.592,8.564l3.478-2.01,2.509,1.454v3.793Zm1.226-4.922v4.658l-3.478,2.01Zm-6.634-3.011L9.702,14.17l-2.509-1.454V9.538Z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <nav className="bg-black shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Left: Hamburger + Logo */}
                        <div className="flex items-center space-x-4">
                            <button
                                className="md:hidden text-white hover:text-orange-400"
                                onClick={() => setIsOpen(true)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                            <Link
                                href="/"
                                className="text-sm md:text-2xl font-bold tracking-wide text-white"
                            >
                                Cloud State
                            </Link>
                        </div>
                        {/* Group: Category Dropdown + Search Bar */}
                        <div className="hidden md:flex  items-center flex-1 max-w-2xl mx-8 gap-4">
                            <div className="bg-white rounded-full flex items-center flex-1">
                                {/* Category Dropdown */}
                                <div
                                    className="relative group"
                                    onMouseEnter={() =>
                                        setHoveredCategory("all")
                                    }
                                    onMouseLeave={() =>
                                        setHoveredCategory(null)
                                    }
                                >
                                    <Link
                                        href="/shop"
                                        className="flex items-center space-x-1 text-sm font-medium text-stone-700 hover:text-orange-500 transition-colors px-4 py-2.5"
                                    >
                                        <span>All Categories</span>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </Link>

                                    {/* Mega Menu Dropdown */}
                                    <div
                                        className={`absolute left-0 top-full bg-white shadow-xl transition-all duration-200 z-50 ${hoveredCategory === "all" ? "opacity-100 visible" : "opacity-0 invisible"} pt-2`}
                                    >
                                        <div className="w-[220px] px-4 py-3">
                                            {topCategories
                                                .slice(0, 8)
                                                .map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="py-2 border-b border-gray-100 last:border-b-0"
                                                    >
                                                        <Link
                                                            href={`/collection/${item.slug}/${item.id}`}
                                                            className="block"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center">
                                                                    <span className="text-xs font-semibold text-stone-500">
                                                                        {item?.name?.charAt(
                                                                            0,
                                                                        )}
                                                                    </span>
                                                                </div>
                                                                <span className="text-sm font-medium text-stone-800">
                                                                    {item?.name}
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Search Bar */}
                                <div className="flex-1 hidden md:block">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={value}
                                            onChange={(e) =>
                                                setValue(e.target.value)
                                            }
                                            onKeyDown={handleKeyDown}
                                            placeholder="Search products..."
                                            className="w-full border-none bg-transparent text-sm text-stone-800 placeholder-stone-400 focus:outline-none py-2.5 pr-4"
                                        />
                                        <button
                                            onClick={handelSearch}
                                            className="absolute right-1 top-1 bottom-1 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-4 transition-colors"
                                        >
                                            <Search size={18} />
                                        </button>
                                    </div>
                                </div>

                                {/* Nav Links */}
                            </div>
                        </div>

                        {/* Right: Icons */}
                        <div className="flex items-center space-x-6">
                            <div className="hidden lg:flex items-center space-x-6">
                                <Link
                                    href="/blog"
                                    className=" text-white text-sm font-bold hover:text-orange-500 transition-colors"
                                >
                                    Blog
                                </Link>
                                <Link
                                    href="/preorder"
                                    className="text-white  text-sm font-bold  hover:text-orange-500 transition-colors"
                                >
                                    PreOrder
                                </Link>
                            </div>
                            {/* Wishlist */}
                            <Link
                                href="/wishlist"
                                className="text-white hover:text-orange-400 transition-colors"
                            >
                                <Heart size={22} />
                            </Link>

                            {/* User Account */}
                            {token ? (
                                <Link
                                    href="/dashboard"
                                    className="text-white hover:text-orange-400 transition-colors"
                                >
                                    <UserRound size={22} />
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="text-white font-bold hover:text-orange-400 transition-colors flex items-center gap-1 text-sm"
                                >
                                    <UserRound size={22} />
                                    <span className="hidden lg:inline">
                                        Sign In
                                    </span>
                                </Link>
                            )}

                            {/* Cart */}
                            <Link
                                href="/cart"
                                className="relative text-white hover:text-orange-400 transition-colors"
                            >
                                <ShoppingCart size={22} />
                                {count > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                        {count}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Category Navigation */}
                <div className="border-t border-white/10 hidden lg:block bg-white">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-center items-center space-x-8 h-12">
                            {/* Shop All with Mega Menu */}

                            {/* Individual Category Links */}
                            {topCategories.slice(0, 6).map((item) => (
                                <div
                                    key={item.id}
                                    className="relative group"
                                    onMouseEnter={() =>
                                        setHoveredCategory(item.id)
                                    }
                                    onMouseLeave={() =>
                                        setHoveredCategory(null)
                                    }
                                >
                                    <Link
                                        href={`/collection/${item.slug}/${item.id}`}
                                        className="whitespace-nowrap hover:border-b-2 hover:border-black  hover:text-orange-400 flex items-center gap-1 text-black/90 font-bold text-md transition-colors"
                                    >
                                        {item.name}
                                        {(childrenByParent.get(item.id) || [])
                                            .length > 0 && (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-3 w-3"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M19 9l-7 7-7-7"
                                                />
                                            </svg>
                                        )}
                                    </Link>

                                    {/* Subcategory Dropdown */}
                                    {(childrenByParent.get(item.id) || [])
                                        .length > 0 && (
                                        <div
                                            className={`absolute left-0 top-full bg-white shadow-lg py-4 px-4 min-w-[200px] transition-all duration-200 z-50 ${hoveredCategory === item.id ? "opacity-100 visible" : "opacity-0 invisible"}`}
                                        >
                                            <div className="space-y-2">
                                                {(
                                                    childrenByParent.get(
                                                        item.id,
                                                    ) || []
                                                ).map((child) => (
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
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Search Bar */}
            <div className="md:hidden bg-black border-b border-white/10 px-4 py-3">
                <div className="relative">
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search products..."
                        className="w-full border-2 border-white/20 rounded-full py-2 pl-4 pr-12 text-sm bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
                    />
                    <button
                        onClick={handelSearch}
                        className="absolute right-1 top-1 bottom-1 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-4"
                    >
                        <Search size={18} />
                    </button>
                </div>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 w-80 h-full bg-black shadow-xl transform transition-transform duration-300 z-50 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black">
                    <span className="text-white font-bold text-lg">MENU</span>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex items-center text-white hover:text-orange-400"
                    >
                        <X size={24} />
                    </button>
                </div>
                <ul className="p-4 space-y-4 overflow-y-auto h-full pb-20">
                    <Link
                        href="/"
                        className="block hover:text-orange-500 font-medium text-white"
                    >
                        Home
                    </Link>
                    {topCategories.slice(0, 10).map((item) => (
                        <div key={item.id}>
                            <Link
                                href={`/collection/${item.slug}/${item.id}`}
                                className="block hover:text-orange-500 font-medium text-white"
                            >
                                {item.name}
                            </Link>
                            {(childrenByParent.get(item.id) || [])
                                .slice(0, 3)
                                .map((child) => (
                                    <Link
                                        key={child.id}
                                        href={`/collection/${child.slug}/${child.id}`}
                                        className="block pl-3 text-sm text-gray-400 hover:text-orange-500"
                                    >
                                        {child.name}
                                    </Link>
                                ))}
                        </div>
                    ))}

                    <hr className="border-white/10" />

                    {/* My Account */}
                    {token
                        ? dropdowns.map((nav, i) => (
                              <div key={i}>
                                  <Link
                                      href={nav.route}
                                      className="flex items-center space-x-2 px-4 py-2 text-sm text-white hover:bg-white/10 rounded-lg"
                                  >
                                      {nav.icon}
                                      <span>{nav.text}</span>
                                  </Link>
                              </div>
                          ))
                        : nonUsers.map((nav, i) => (
                              <div key={i}>
                                  <Link
                                      href={nav.route}
                                      className="flex items-center space-x-2 px-4 py-2 text-sm text-white hover:bg-white/10 rounded-lg"
                                  >
                                      {nav.icon}
                                      <span>{nav.text}</span>
                                  </Link>
                              </div>
                          ))}

                    {token && (
                        <button
                            onClick={() => logout()}
                            className="flex items-center w-full px-4 py-2 text-red-400 hover:bg-red-500/20 rounded-lg"
                        >
                            <LogOutIcon size={20} className="mr-2" />
                            Logout
                        </button>
                    )}
                </ul>
            </div>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
