"use client";

import { registerUser } from "@/Redux/hook/authHook";
import { clearAuthState } from "@/Redux/Reducer/authReducer";
import { FormDataClass } from "@/Utils/FormDataClass";
import { successTost } from "@/Utils/TostMessage";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const page = () => {
    const dispatch = useDispatch();
    const { user, isLoading, error } = useSelector((state) => state.auth);

    const [form] = useState(
        new FormDataClass({
            name: "",
            email: "",
            password: "",
            password_confirmation: "",
            phone: "",
        })
    );

    const handleChange = (e) => {
        form.setFieldData(e.target.name, e.target.value);
    };

    const handelSubmit = (e) => {
        e.preventDefault();
        const formData = form.getFormData();
        const data = { ...formData, role: "Admin" };
        dispatch(registerUser(data));
    };

    useEffect(() => {
        if (user?.status === true) {
            successTost(user?.message);
            dispatch(clearAuthState());
        }
    }, [user, isLoading, error]);

    

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-6">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-2xl">
                <h2 className="text-center text-3xl font-extrabold text-gray-900">
                    Create an Account
                </h2>
                <form className="mt-8 space-y-6" onSubmit={handelSubmit}>
                    {/* Full Name Input */}
                    <div>
                        <label htmlFor="full-name" className="sr-only">
                            Full Name
                        </label>
                        <input
                            id="full-name"
                            name="name"
                            type="text"
                            onChange={handleChange}
                            className="relative block w-full appearance-none rounded-t-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Full Name"
                        />

                        {user?.errors?.name && (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "3px",
                                    marginLeft: "7px",
                                }}
                            >
                                {user?.errors?.name[0]}
                            </p>
                        )}
                    </div>

                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="sr-only">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            onChange={handleChange}
                            className="relative block w-full appearance-none border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Email address"
                        />
                        {user?.errors?.email && (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "3px",
                                    marginLeft: "7px",
                                }}
                            >
                                {user?.errors?.email[0]}
                            </p>
                        )}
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
                            onChange={handleChange}
                            className="relative block w-full appearance-none border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Password"
                        />
                        {user?.errors?.password && (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "3px",
                                    marginLeft: "7px",
                                }}
                            >
                                {user?.errors?.password[0]}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password Input */}
                    <div>
                        <label
                            htmlFor="password_confirmation"
                            className="sr-only"
                        >
                            Confirm Password
                        </label>
                        <input
                            id="password_confirmation"
                            name="password_confirmation"
                            type="password"
                            onChange={handleChange}
                            className="relative block w-full appearance-none border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Confirm Password"
                        />
                        {user?.errors?.password_confirmation && (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "3px",
                                    marginLeft: "7px",
                                }}
                            >
                                {user?.errors?.password_confirmation[0]}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="phone" className="sr-only">
                            Phone No
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="text"
                            onChange={handleChange}
                            className="relative block w-full appearance-none rounded-b-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="Phone No."
                        />
                        {user?.errors?.phone && (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "3px",
                                    marginLeft: "7px",
                                }}
                            >
                                {user?.errors?.phone[0]}
                            </p>
                        )}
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
                                    Creating an Account...
                                </>
                            ) : (
                                "Register Account"
                            )}
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="text-center text-sm">
                        Already have an account?
                        <Link
                            href="/login" // Change to your actual login route
                            className="ml-1 font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            Sign In
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default page;
