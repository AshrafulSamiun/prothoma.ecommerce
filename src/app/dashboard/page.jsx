"use client";
import { checkUser, baseURL } from "@/Redux/hook/authHook";
import { getUserOrders } from "@/Redux/hook/orderHook";
import { getAllWishlistByUser } from "@/Redux/hook/wishlistHook";
import { getAllAddress } from "@/Redux/hook/addressHook";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Package, Heart, ShoppingBag, User, Mail, Lock, MapPin, Phone, Edit2, ArrowRight } from "lucide-react";

const page = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { orders } = useSelector((state) => state.order);
    const { wishlist } = useSelector((state) => state.wishlist);
    const { address } = useSelector((state) => state.address);

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        dispatch(checkUser());
        dispatch(getUserOrders());
        dispatch(getAllWishlistByUser());
        dispatch(getAllAddress(userId));
    }, [dispatch]);

    const getUserImage = () => {
        if (user?.user?.image?.path) {
            const path = user.user.image.path;
            if (path.startsWith('http')) return path;
            return `${baseURL.replace('/api', '')}${path.startsWith('/') ? '' : '/'}${path}`;
        }
        return null;
    };

    const userImage = getUserImage();
    const totalOrders = orders?.orders?.length || 0;
    const totalAmount = orders?.orders?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0;
    const totalWishlist = wishlist?.wishlist?.length || 0;
    const defaultAddress = address?.addresses?.find(addr => addr.is_default === "1") || address?.addresses?.[0];

    return (
        <div className="p-6 md:p-8">
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                    Hello, {user?.user?.name || "User"}!
                </h1>
                <p className="text-slate-500 mt-2">
                    From your My Account Dashboard you have the ability to view
                    a snapshot of your recent account activity and update your
                    account information.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                        <Package className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-900">{totalOrders}</p>
                        <p className="text-sm text-slate-500">Total Orders</p>
                    </div>
                </div>
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                        <span className="text-xl">$</span>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-900">${totalAmount.toFixed(2)}</p>
                        <p className="text-sm text-slate-500">Total Spent</p>
                    </div>
                </div>
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                        <Heart className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-900">{totalWishlist}</p>
                        <p className="text-sm text-slate-500">Wishlist Items</p>
                    </div>
                </div>
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                        <MapPin className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-900">{address?.addresses?.length || 0}</p>
                        <p className="text-sm text-slate-500">Saved Addresses</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Account Information
                            </h2>
                            <Link
                                href="/dashboard/user-profile"
                                className="flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
                            >
                                <Edit2 className="h-4 w-4" />
                                Edit
                            </Link>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                                    <User className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Full Name</p>
                                    <p className="font-medium text-slate-900">{user?.user?.name || "-"}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                                    <Phone className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Phone</p>
                                    <p className="font-medium text-slate-900">{user?.user?.phone || "-"}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 md:col-span-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                                    <MapPin className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Default Address</p>
                                    <p className="font-medium text-slate-900">
                                        {defaultAddress 
                                            ? `${defaultAddress.address_line1}, ${defaultAddress.city} ${defaultAddress.postal_code}`
                                            : "No address added"
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <Lock className="h-5 w-5" />
                            Login Details
                        </h2>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-slate-500" />
                                    <div>
                                        <p className="text-sm text-slate-500">Email Address</p>
                                        <p className="font-medium text-slate-900">{user?.user?.email || "-"}</p>
                                    </div>
                                </div>
                                <Link
                                    href="/dashboard/user-profile"
                                    className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1"
                                >
                                    <Edit2 className="h-4 w-4" />
                                    Edit
                                </Link>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
                                <div className="flex items-center gap-3">
                                    <Lock className="h-5 w-5 text-slate-500" />
                                    <div>
                                        <p className="text-sm text-slate-500">Password</p>
                                        <p className="font-medium text-slate-900">••••••••</p>
                                    </div>
                                </div>
                                <Link
                                    href="/dashboard/user-profile"
                                    className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1"
                                >
                                    <Edit2 className="h-4 w-4" />
                                    Change
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-6">Quick Links</h2>
                        <div className="space-y-3">
                            <Link
                                href="/dashboard/my-orders"
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <Package className="h-5 w-5 text-slate-600" />
                                    <span className="text-slate-700">My Orders</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-400" />
                            </Link>
                            <Link
                                href="/dashboard/user-profile"
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-slate-600" />
                                    <span className="text-slate-700">My Profile</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-400" />
                            </Link>
                            <Link
                                href="/dashboard/my-orders"
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <Heart className="h-5 w-5 text-slate-600" />
                                    <span className="text-slate-700">My Wishlist</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-400" />
                            </Link>
                            <Link
                                href="/shop"
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <ShoppingBag className="h-5 w-5 text-slate-600" />
                                    <span className="text-slate-700">Continue Shopping</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-400" />
                            </Link>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white">
                        <h3 className="font-semibold mb-2">Need Help?</h3>
                        <p className="text-sm text-slate-300 mb-4">
                            Have questions about your order or need support?
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block w-full text-center py-2 bg-white text-slate-900 rounded-lg text-sm font-medium hover:bg-slate-100"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;
