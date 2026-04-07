import React from "react";

const Breadcrumb = ({ firstValue, mainValue }) => {
    return (
        <div className="bg-gray-50  md:px-2 px-0 md:py-3 py-1 text-start">
            <h2 className="md:text-2xl text-sm font-bold">{firstValue}</h2>
            <p className="md:text-sm text-[10px] text-gray-600 mt-1 font-semibold">
                {mainValue}
            </p>
        </div>
    );
};

export default Breadcrumb;
