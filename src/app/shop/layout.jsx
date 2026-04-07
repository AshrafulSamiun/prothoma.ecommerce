import { ShopHeader } from "@/modules/shop/ui/components/shop-header";
import React from "react";

const Loyout = ({ children }) => {
    return (
        <div>
            <div className="bg-gray-50 py-8 mt-3 text-center">
                <h2 className="text-3xl font-semibold uppercase">Collection</h2>
                <p className="text-md font-semibold uppercase">
                    Home / LEFT Sidebar
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-1 container mx-auto py-10 px-6 md:px-0">
                <ShopHeader />

                <main className="col-span-3">{children}</main>
            </div>
        </div>
    );
};

export default Loyout;
