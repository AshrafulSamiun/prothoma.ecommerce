"use client";

import { footerCategory } from "@/Redux/hook/frontendHook";
import { ArrowUp, Mail, MapPin, Phone, Facebook, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Footer = () => {
    const dispatch = useDispatch();
    const { footerCategories } = useSelector((state) => state.frontend);

    useEffect(() => {
        dispatch(footerCategory());
    }, [dispatch]);

    return (
        <footer className="bg-[#1a1a1a] text-white">
            <div className="container mx-auto px-3 md:px-4 lg:px-8 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
                    <div className="md:col-span-2 lg:col-span-1">
                        <div className="mb-4 md:mb-6 flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4">
                            <div className="mb-2 md:mb-0">
                                <Link href="/" className="inline-block">
                                    <Image
                                        src="/img/cst.jpg"
                                        alt="Cloud State"
                                        width={100}
                                        height={50}
                                        className="object-contain w-28 md:w-36"
                                    />
                                </Link>
                            </div>
                            <div className="text-center md:text-left">
                                <h1 className="text-white text-2xl md:text-3xl font-bold mb-0 pb-0">
                                    Cloud State
                                </h1>
                                <h2 className="text-white/70 text-lg md:text-2xl tracking-tighter mt-0 pt-0">
                                    Technologies Ltd.
                                </h2>
                            </div>
                        </div>
                        <p className="text-white/70 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                            Bangladesh&apos;s Trusted Fashion & Lifestyle
                            E-Commerce Store for Clothing, Watches & Accessories
                        </p>

                        <div className="space-y-3 md:space-y-4">
                            <div className="flex items-start gap-2 md:gap-3">
                                <MapPin className="h-4 w-4 md:h-5 md:w-5 text-orange-500 mt-0.5" />
                                <div>
                                    <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5 md:mb-1">
                                        Visit Us
                                    </p>
                                    <p className="text-white/80 text-xs md:text-sm font-medium">
                                        Cloud State, Gazipur, Bangladesh
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 md:gap-3">
                                <Phone className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
                                <div>
                                    <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5 md:mb-1">
                                        Call Us
                                    </p>
                                    <p className="text-white/80 text-xs md:text-sm font-medium">
                                        +880 1913-228046
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 md:gap-3">
                                <Mail className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
                                <div>
                                    <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5 md:mb-1">
                                        Email Us
                                    </p>
                                    <p className="text-white/80 text-xs md:text-sm font-medium">
                                        hello@cloudstate.com
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 md:gap-3 mt-4 md:mt-6">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                            >
                                <Facebook className="h-4 w-4" />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
                            >
                                <Youtube className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6">
                            Policy & Opportunity
                        </h4>
                        <ul className="space-y-2 md:space-y-3">
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Return & Exchange Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Shipping Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Refund Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/preorder"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Pre-Order Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    COD Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6">
                            Need Support & Other
                        </h4>
                        <ul className="space-y-2 md:space-y-3">
                            <li>
                                <Link
                                    href="/about"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    My Account
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/cart"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Cart
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/wishlist"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    Wishlist
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6">
                            Categories
                        </h4>
                        <ul className="space-y-2 md:space-y-3">
                            {footerCategories?.length > 0 ? (
                                footerCategories.slice(0, 10).map((item) => (
                                    <li key={item.id}>
                                        <Link
                                            href={`/collection/${item.slug}/${item.id}`}
                                            className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            href="/collection/clothings/1"
                                            className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                        >
                                            Clothing
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/collection/electronics-gadget/8"
                                            className="text-white/70 text-xs md:text-base font-medium hover:text-orange-400 transition"
                                        >
                                            Electronics & Gadget
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-4">
                        <p className="text-white/50 text-xs md:text-base font-medium">
                            &copy; 2026 Cloud State. All rights reserved.
                        </p>
                        <div className="flex items-center gap-3 md:gap-6">
                            <Link
                                href="#"
                                className="text-white/50 text-xs md:text-base font-medium hover:text-white transition"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="#"
                                className="text-white/50 text-xs md:text-base font-medium hover:text-white transition"
                            >
                                Terms of Service
                            </Link>
                            <Link
                                href="#"
                                className="text-white/50 text-xs md:text-base font-medium hover:text-white transition"
                            >
                                Cookies
                            </Link>
                        </div>
                        <div className="relative h-6 md:h-8 w-28 md:w-40">
                            <Image
                                src="/paymethod.png"
                                alt="Payment methods"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-6 item-center justify-center right-6 z-50">
                <a
                    href="#top"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition-all hover:bg-orange-600 hover:scale-110"
                >
                    <ArrowUp className="h-4 w-4" />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
