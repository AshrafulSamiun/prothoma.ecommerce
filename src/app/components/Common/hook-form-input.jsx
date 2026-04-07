"use client";
import { Controller } from "react-hook-form";
import { useEffect } from "react";

export const InputReactHookForm = ({
    name,
    control,
    label,
    type = "text",
    placeholder = "",
    defaultValue = "",
    error,
}) => {
    return (
        <div>
            <Controller
                name={name}
                control={control}
                render={({ field }) => {
                    useEffect(() => {
                        field.onChange(defaultValue);
                    }, [defaultValue]);

                    return (
                        <div className="mb-0 md:mb-2 w-full">
                            {label && (
                                <label
                                    htmlFor={name}
                                    className={`mb-1 block text-xs font-medium text-gray-700 md:text-sm`}
                                >
                                    {label}
                                </label>
                            )}
                            <input
                                {...field}
                                id={name}
                                type={type}
                                placeholder={placeholder}
                                value={field.value || ""}
                                className={`w-full rounded-lg border px-2 py-1 md:px-3 md:py-2 text-xs md:text-sm text-gray-700 outline-none transition
                                ${
                                    error
                                        ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                }
                            `}
                            />
                        </div>
                    );
                }}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};
