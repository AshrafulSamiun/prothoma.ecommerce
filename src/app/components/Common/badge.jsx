const Badge = ({ text, variant = "default" }) => {
    const variants = {
        default: "bg-gray-100 text-gray-800",
        success: "bg-green-100 text-green-700",
        warning: "bg-yellow-100 text-yellow-700",
        danger: "bg-red-100 text-red-700",
        info: "bg-blue-100 text-blue-700",
    };

    return (
        <span
            className={`inline-flex items-center px-1 py-0 md:text-xs text-[9px] font-medium rounded-full
      ${variants[variant]}`}
        >
            {text}
        </span>
    );
};

export default Badge;
