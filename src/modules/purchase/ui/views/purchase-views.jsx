"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { useRouter } from "next/navigation";
import { PurchaseTable } from "../components/purchase-table";
import { toast } from "sonner";

export const PurchaseViews = () => {
    const router = useRouter();

    const goToAddPurchase = () => {
        toast.success("Go to Add Purchse page..");
        router.push("/admin/purchase/addpurchase");
    };

    const goToPurchaseReturn = () => {
        router.push("/admin/purchase/return");
    };

    return (
        <div>
            <Breadcrumb
                firstValue="My Purchase"
                mainValue="Home / Dashboard / My Purchase"
            />

            <div className="flex items-center justify-end gap-3 mb-4">
                <button
                    onClick={goToPurchaseReturn}
                    className="bg-blue-500 text-white px-2 py-1 md:py-2 md:px-3 text-xs md:text-sm rounded hover:bg-blue-600"
                >
                    Purchase Return
                </button>
                <button
                    onClick={goToAddPurchase}
                    className="bg-orange-500 text-white px-2 py-1 md:py-2 md:px-2 text-xs md:text-sm rounded hover:bg-orange-600"
                >
                    + Add New Purchase
                </button>
            </div>

            <PurchaseTable />
        </div>
    );
};
