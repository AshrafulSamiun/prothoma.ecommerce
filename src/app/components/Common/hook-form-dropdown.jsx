"use client";
import { Controller } from "react-hook-form";

export const DropdownReactHookFrom = ({
    name,
    control,
    label,
    options = [],
    placeholder = "Select an option",
    wrapperClassName = "",
    labelClassName = "",
    selectClassName = "",
}) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <div className={`w-full ${wrapperClassName}`}>
                    {label && (
                        <label
                            htmlFor={name}
                            className={`mb-1 block text-xs font-medium text-gray-700 md:text-sm ${labelClassName}`}
                        >
                            {label}
                        </label>
                    )}

                    <select
                        {...field}
                        id={name}
                        value={field.value ?? ""}
                        className={`w-full rounded-lg border px-3 py-1 md:py-2 text-xs  md:text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 ${
                            error ? "border-red-500" : "border-gray-300"
                        } ${selectClassName}`}
                    >
                        <option
                            value=""
                            className="mb-0  text-xs md:text-sm py-1 md:py-2"
                        >
                            {placeholder}
                        </option>
                        {Array.isArray(options) &&
                            options?.map((opt) => (
                                <option
                                    key={opt.id}
                                    value={opt.id}
                                    className="mb-0 text-xs md:text-sm py-1 md:py-2"
                                >
                                    {opt.name || opt.label}
                                </option>
                            ))}
                    </select>

                    {error && (
                        <p className="mt-1 ml-1 text-xs text-red-500 md:text-sm">
                            {error.message}
                        </p>
                    )}
                </div>
            )}
        />
    );
};
