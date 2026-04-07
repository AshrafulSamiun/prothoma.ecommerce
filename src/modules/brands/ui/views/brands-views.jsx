"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { BrandTable } from "../components/brand-table";
import { AddButton } from "@/app/components/Common/add-button";

export const BrandViews = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Brand Section"
                    mainValue="Home / Vendor Dashboard / Brands"
                />

                <AddButton
                    route="/admin/brands/addbrands"
                    text="Add New Brands"
                />
            </div>

            <BrandTable />
        </div>
    );
};
