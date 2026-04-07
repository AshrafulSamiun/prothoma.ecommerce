"use client";
import { setToken } from "@/Redux/sidebarSlice";
import { loginUser } from "@/Redux/hook/authHook";
import { clearAuthState } from "@/Redux/Reducer/authReducer";
import { FormDataClass } from "@/Utils/FormDataClass";
import { successTost } from "@/Utils/TostMessage";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Page = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect") || "/";
    const dispatch = useDispatch();
    const { user, isLoading, error } = useSelector((state) => state.auth);

    const [form] = useState(
        new FormDataClass({
            email: "",
            password: "",
        })
    );

    const hangleChange = (e) => {
        form.setFieldData(e.target.name, e.target.value);
    };

    const handelSubmit = async (e) => {
        e.preventDefault();
        const data = form.getFormData();

        const res = await dispatch(loginUser(data)).unwrap();

        if (res?.status) {
            dispatch(setToken(res.token));
            localStorage.setItem("token", res.token);
            localStorage.setItem("userId", res.user.id);
            Cookies.set("token", res.token, { path: "/", expires: 1 });
            router.push(redirect);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-6">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-2xl">
                <h2 className="text-center text-3xl font-extrabold text-gray-900">
                    Sign in to your account
                </h2>
                <form className="mt-8 space-y-6" onSubmit={handelSubmit}>
                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="sr-only">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            onChange={hangleChange}
                            className="relative block w-full appearance-none rounded-t-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Email address"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="sr-only">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            onChange={hangleChange}
                            className="relative block w-full appearance-none rounded-b-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Password"
                        />
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <label
                                htmlFor="remember-me"
                                className="ml-2 block text-sm text-gray-900"
                            >
                                Remember me
                            </label>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            disabled={isLoading}
                            type="submit"
                            className="relative flex w-full items-center justify-center gap-2 rounded-md
        bg-orange-500 hover:bg-orange-600 font-semibold py-2 px-4 text-white
        focus:outline-none disabled:bg-orange-200"
                        >
                            {isLoading ? (
                                <>
                                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                    Logging...
                                </>
                            ) : (
                                "Login"
                            )}
                        </button>
                    </div>

                    <div className="flex flex-col space-y-2 mt-4">
                        <p className="text-sm text-gray-600 text-center">
                            Don't have an account?{" "}
                            <Link
                                href="/register"
                                className="text-blue-500 font-medium hover:underline"
                            >
                                Register here
                            </Link>
                        </p>

                        <p className="text-sm text-gray-600 text-center">
                            <Link
                                href="/forgot-password"
                                className="text-blue-500 font-medium hover:underline"
                            >
                                Forgot Password?
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Page;
