"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { useRouter } from "next/navigation";
import { PurchaseReturnTable } from "../components/purchase-return-table";

export const PurchaseReturnViews = () => {
    const router = useRouter();

    return (
        <div>
            <Breadcrumb
                firstValue="Purchase Return"
                mainValue="Home / Dashboard / Purchase Return"
            />

            <div className="flex items-center justify-end mb-4">
                <button
                    onClick={() => router.push("/admin/purchase/return/add")}
                    className="bg-orange-500 text-white px-2 py-1 md:py-2 md:px-2 text-xs md:text-sm rounded hover:bg-orange-600"
                >
                    + Add Purchase Return
                </button>
            </div>

            <PurchaseReturnTable />
        </div>
    );
};
