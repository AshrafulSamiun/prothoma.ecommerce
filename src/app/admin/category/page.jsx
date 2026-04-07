"use client";
import { AddButton } from "@/app/components/Common/add-button";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import CategoryTable from "@/app/components/VendorDashboard/CategoryTable";
import React from "react";

const page = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Category Section"
                    mainValue="Home / Vendor Dashboard / Category"
                />

                <AddButton
                    route={"/admin/category/addcategory"}
                    text="Add New Category"
                />
            </div>

            <CategoryTable />
        </div>
    );
};

export default page;
