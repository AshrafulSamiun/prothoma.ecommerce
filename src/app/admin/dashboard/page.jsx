import React from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import FirstCard from "@/app/components/VendorDashboard/FirstCard";
import Chart from "@/app/components/VendorDashboard/Chart";

export const metadata = {
    title: "Cloud State | Admin Dashboard",
};
const page = () => {
    return (
        <>
            <div className="">
                <Breadcrumb
                    firstValue="Vendor Dashboard"
                    mainValue="Home / Vendor Dashboard"
                />

                <FirstCard />

                <Chart />

                {/* <!-- Trending Products --> */}
                <div className="mb-8">
                    <h3 className="font-semibold mb-4">Trending Products</h3>
                    <div className="bg-white  shadow overflow-hidden">
                        <table className="min-w-full text-base text-left border border-[#ddd]">
                            <thead className="bg-gray-100 text-gray-800 font-bold">
                                <tr className="border-b border-[#ddd]">
                                    <th className="px-8 py-4">Image</th>
                                    <th className="px-8 py-4">Product Name</th>
                                    <th className="px-8 py-4">Price</th>
                                    <th className="px-8 py-4">Sales</th>
                                </tr>
                            </thead>
                            <tbody className=" border-amber-50 border-b border-[#ddd]ottom text-lg">
                                <tr className="border-b border-[#ddd]">
                                    <td className="px-8 py-4">
                                        <div className="relative h-16 w-16">
                                            <Image
                                                fill
                                                src="/img/5.jpg"
                                                alt="Neck Velvet Dress"
                                                className="h-16 w-16 object-cover rounded"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        Neck Velvet Dress
                                    </td>
                                    <td className="px-8 py-4">$205</td>
                                    <td className="px-8 py-4">1000</td>
                                </tr>
                                <tr className="border-b border-[#ddd]">
                                    <td className="px-8 py-4">
                                        <div className="relative h-16 w-16">
                                            <Image
                                                fill
                                                src="/img/9.jpg"
                                                alt="Neck Velvet Dress"
                                                className="h-16 w-16 object-cover rounded"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        Neck Velvet Dress
                                    </td>
                                    <td className="px-8 py-4">$205</td>
                                    <td className="px-8 py-4">1000</td>
                                </tr>
                                <tr className="border-b border-[#ddd]">
                                    <td className="px-8 py-4">
                                        <div className="relative h-16 w-16">
                                            <Image
                                                fill
                                                src="/img/9.jpg"
                                                alt="Neck Velvet Dress"
                                                className="h-16 w-16 object-cover rounded"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        Belted Trench Coat
                                    </td>
                                    <td className="px-8 py-4">$350</td>
                                    <td className="px-8 py-4">800</td>
                                </tr>
                                <tr className="border-b border-[#ddd]">
                                    <td className="px-8 py-4">
                                        <div className="relative h-16 w-16">
                                            <Image
                                                fill
                                                src="/img/13.jpg"
                                                alt="Neck Velvet Dress"
                                                className="h-16 w-16 object-cover rounded"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">Man Print Tee</td>
                                    <td className="px-8 py-4">$150</td>
                                    <td className="px-8 py-4">750</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* <!-- Recent Orders --> */}
                <div className="overflow-x-auto">
                    <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
                    <table className="min-w-full border border-[#ddd]">
                        <thead className="bg-gray-50 ">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b  border-[#ddd]">
                                    Order Id
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-[#ddd]">
                                    Product Details
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-[#ddd]">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-[#ddd]">
                                <td className="px-6 py-4 text-gray-700">
                                    #21515
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    Neck Velvet Dress
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-3 py-1 text-sm font-medium text-yellow-700 bg-yellow-100 rounded">
                                        Pending
                                    </span>
                                </td>
                            </tr>
                            <tr className="border-b border-[#ddd]">
                                <td className="px-6 py-4 text-gray-700">
                                    #78153
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    Belted Trench Coat
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-3 py-1 text-sm font-medium text-red-700 bg-red-100 rounded">
                                        Cancelled
                                    </span>
                                </td>
                            </tr>
                            <tr className="border-b border-[#ddd]">
                                <td className="px-6 py-4 text-gray-700">
                                    #51512
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    Man Print Tee
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded">
                                        Shipped
                                    </span>
                                </td>
                            </tr>
                            <tr className="border-b border-[#ddd]">
                                <td className="px-6 py-4 text-gray-700">
                                    #78153
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    Belted Trench Coat
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-3 py-1 text-sm font-medium text-yellow-700 bg-yellow-100 rounded">
                                        Pending
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 text-gray-700">
                                    #51512
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    Man Print Tee
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded">
                                        Shipped
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default page;
