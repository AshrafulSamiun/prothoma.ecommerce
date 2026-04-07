import React from "react";
import { ShoppingBasket, ChartSpline, Package } from "lucide-react";

const FirstCard = () => {
    const cards = [
        {
            icon: <ShoppingBasket size={30} className="text-orange-600" />,
            label: "Total Products",
            count: "25",
        },
        {
            icon: <ChartSpline size={30} className="text-orange-600" />,
            label: "Total Sales",
            count: "12500",
        },
        {
            icon: <Package size={30} className="text-orange-600" />,
            label: "Order Pending",
            count: "100",
        },
    ];

    return (
        <div className="grid grid-cols-3 gap-5 pb-4">
            {cards.map((info, i) => (
                <div
                    key={i}
                    className="bg-white p-4 rounded shadow flex items-center gap-3"
                >
                    <div className="p-5 bg-orange-100 rounded-full">
                        {info.icon}
                    </div>
                    <div>
                        <h3 className="text-lg text-orange-600 font-bold">
                            {info.count}
                        </h3>
                        <p className="text-gray-500 text-md font-semibold">
                            {info.label}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FirstCard;
