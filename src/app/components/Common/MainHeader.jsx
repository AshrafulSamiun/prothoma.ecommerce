"use client";
import React, { useEffect, useState } from "react";
import { UserRound, LogIn, KeyRound, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/Redux/hook/authHook";
import { setToken } from "@/Redux/sidebarSlice";
import { toast } from "sonner";
import Cookies from "js-cookie";

const MainHeader = () => {
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.filter);
    const { user, isLoading, error } = useSelector((state) => state.auth);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const dropdowns = [
        {
            icon: <UserRound size={20} />,
            route: "/dashboard",
            text: "Dashboard",
        },
    ];

    const nonUsers = [
        {
            icon: <LogIn size={20} />,
            route: "/login",
            text: "Login",
        },
        {
            icon: <KeyRound size={20} />,
            route: "/register",
            text: "Register",
        },
    ];

    const logout = async () => {
        const res = await dispatch(logoutUser()).unwrap();

        if (res?.status) {
            dispatch(setToken(null));
            localStorage.removeItem("token");
            Cookies.remove("token");
            localStorage.removeItem("userId");
            toast.success(res.message);
        }
    };

    return (
        <div className="bg-gray-800 border-b hidden md:block border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center text-sm text-white py-2">
                    <div className="flex items-center space-x-6">
                        <span>Welcome to Cloud State</span>
                        <div className="flex items-center space-x-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                            </svg>
                            <span>Call Us: +880 1913-228046</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/wishlist"
                            className="flex items-center space-x-1 hover:text-orange-500"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                                />
                            </svg>
                        </Link>
                        <div className="relative group inline-block">
                            {/* 1. The Trigger Element (What you already have) */}
                            <div className="flex items-center cursor-pointer p-2 rounded">
                                <UserRound size={20} />
                                <span className="ms-2 font-medium">
                                    My Account
                                </span>
                            </div>

                            {/* 2. The Dropdown Content */}
                            <div
                                className="absolute right-0 mt-2 w-48 
          bg-white border border-gray-200 rounded-lg shadow-xl 
          opacity-0 invisible group-hover:opacity-100 group-hover:visible 
          transition-all duration-300 transform scale-95 group-hover:scale-100 
          z-10
        "
                            >
                                {token
                                    ? dropdowns.map((nav, i) => (
                                          <div key={i}>
                                              <Link
                                                  href={nav.route}
                                                  className="
      flex items-center space-x-2 
      px-4 py-2 text-sm text-gray-700 
      hover:bg-gray-100
    "
                                              >
                                                  {nav.icon}

                                                  <span>{nav.text}</span>
                                              </Link>
                                              <hr className="border-gray-300" />
                                          </div>
                                      ))
                                    : nonUsers.map((nav, i) => (
                                          <div key={i}>
                                              <Link
                                                  href={nav.route}
                                                  className="
      flex items-center space-x-2 
      px-4 py-2 text-sm text-gray-700 
      hover:bg-gray-100
    "
                                              >
                                                  {nav.icon}

                                                  <span>{nav.text}</span>
                                              </Link>
                                              <hr className="border-gray-300" />
                                          </div>
                                      ))}

                                {token && (
                                    <button
                                        onClick={() => logout()}
                                        className="flex items-center w-full px-5 py-2 text-red-700 hover:bg-gray-100"
                                    >
                                        <LogOutIcon
                                            size={20}
                                            className="mr-1.5"
                                        />
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainHeader;
