"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { ColorTable } from "../color-table";
import { AddButton } from "@/app/components/Common/add-button";

export const ColorView = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Color Section"
                    mainValue="Home / Vendor Dashboard / Colors"
                />

                <AddButton
                    route="/admin/color/addcolor"
                    text="Add New Color"
                />
            </div>

            <ColorTable />
        </div>
    );
};
