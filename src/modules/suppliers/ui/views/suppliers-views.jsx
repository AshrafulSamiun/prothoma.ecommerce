"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { useRouter } from "next/navigation";
import { SuppliersTable } from "../components/suppliers-table";

export const SuppliersViews = () => {
    const router = useRouter();

    const goToAddSuppliers = () => {
        router.push("/admin/suppliers/addsuppliers");
    };
    return (
        <div>
            <Breadcrumb
                firstValue="Supplier Section"
                mainValue="Home / Vendor Dashboard / Suppliers"
            />

            <div className="flex items-center justify-end mb-4">
                <button
                    onClick={goToAddSuppliers}
                    className="bg-orange-500 text-white px-1 py-1 md:px-2 md:py-2 text-[10px] md:text-sm rounded hover:bg-orange-600"
                >
                    + Add New Suppliers
                </button>
            </div>

            <SuppliersTable />
        </div>
    );
};
