"use client";
import React from "react";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import ProductTable from "@/app/components/VendorDashboard/ProductTable";
import { AddButton } from "@/app/components/Common/add-button";

const page = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Product Section"
                    mainValue="Home / Vendor Dashboard / Products"
                />

                <AddButton
                    route="/admin/products/addproduct"
                    text="Add New Product"
                />
            </div>

            <ProductTable />
        </div>
    );
};

export default page;
