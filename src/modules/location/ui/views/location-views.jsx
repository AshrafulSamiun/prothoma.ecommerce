"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { useRouter } from "next/navigation";
import { LocationTable } from "../components/location-table";

export const LocationViews = () => {
    const router = useRouter();

    const goToAddLocation = () => {
        router.push("/admin/location/addlocation");
    };
    return (
        <div>
            <Breadcrumb
                firstValue="Location Section"
                mainValue="Home / Vendor Dashboard / Location"
            />

            <div className="flex items-center justify-end mb-4">
                <button
                    onClick={goToAddLocation}
                    className="bg-orange-500 text-white px-2 py-1 md:py-2 md:px-2 text-xs md:text-sm rounded hover:bg-orange-600"
                >
                    + Add New Location
                </button>
            </div>

            <LocationTable />
        </div>
    );
};
