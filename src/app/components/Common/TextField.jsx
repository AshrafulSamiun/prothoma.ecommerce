"use client";
import React, { useEffect, useRef } from "react";

const TextField = ({
    label,
    type,
    name,
    placeholder,
    handleChange,
    error,
    wrapperClassName = "",
    labelClassName = "",
    inputClassName = "",
}) => {
    const inputRef = useRef(null);

    useEffect(() => {
        if (error) {
            inputRef.current?.focus();
        }
    }, [error]);

    return (
        <div className={wrapperClassName}>
            <label
                className={`mb-1 block text-xs font-medium text-gray-700 md:text-sm ${labelClassName}`}
            >
                {label}
            </label>
            <input
                ref={inputRef}
                type={type}
                name={name}
                onChange={handleChange}
                placeholder={placeholder}
                className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 ${inputClassName}`}
            />
            {error && (
                <p className="ml-1 text-xs text-red-500 md:text-sm">
                    {error}
                </p>
            )}
        </div>
    );
};

export default TextField;
