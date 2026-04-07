"use client";
import { AddButton } from "@/app/components/Common/add-button";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import UnitTable from "@/app/components/VendorDashboard/UnitTable";
import React from "react";

const page = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Units Section"
                    mainValue="Home / Vendor Dashboard / Units"
                />

                <AddButton route="/admin/units/addunit" text="Add New Unit" />
            </div>

            <UnitTable />
        </div>
    );
};

export default page;
