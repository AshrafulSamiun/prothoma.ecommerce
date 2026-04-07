import React from "react";

const Dropdown = ({
    name,
    label,
    array,
    handleChange,
    wrapperClassName = "",
    labelClassName = "",
    selectClassName = "",
}) => {
    return (
        <div className={wrapperClassName}>
            <label
                className={`mb-1 block text-xs font-medium text-gray-700 md:text-sm ${labelClassName}`}
            >
                {label}
            </label>
            <select
                name={name}
                onChange={handleChange}
                className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 ${selectClassName}`}
            >
                <option value="">Select {label}</option>
                {array?.map((option, i) => (
                    <option key={i} value={option?.id}>
                        {option?.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Dropdown;
