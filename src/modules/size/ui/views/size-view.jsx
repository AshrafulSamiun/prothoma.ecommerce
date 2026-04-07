"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { SizeTable } from "../size-table";
import { AddButton } from "@/app/components/Common/add-button";

export const SizeView = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Size Section"
                    mainValue="Home / Vendor Dashboard / Sizes"
                />

                <AddButton text="Add New Size" route="/admin/size/addsize" />
            </div>

            <SizeTable />
        </div>
    );
};
