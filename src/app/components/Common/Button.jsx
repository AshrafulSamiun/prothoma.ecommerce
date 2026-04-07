import React from "react";

const Button = ({ name }) => {
    return (
        <button
            type="submit"
            className=" cursor-pointer bg-orange-500 w-full text-white md:px-4 md:py-2 px-2 py-1 md:text-sm text-[10px] rounded hover:bg-orange-600"
        >
            {name}
        </button>
    );
};

export default Button;
