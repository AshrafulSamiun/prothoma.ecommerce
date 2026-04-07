import React from "react";
export const metadata = {
    title: "Cloud State | Refund History",
};
const page = () => {
    return (
        <>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Refund</h2>
            <div className="bg-white shadow overflow-hidden mb-8">
                <table className="min-w-full text-base text-center">
                    <thead className="bg-gray-100 text-gray-800 text-xl font-bold">
                        <tr>
                            <th className="px-8 py-4">Order</th>
                            <th className="px-8 py-4">Status</th>
                            <th className="px-8 py-4">Reason</th>
                            <th className="px-8 py-4">Created At</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y text-lg">
                        <tr>
                            <td className="px-8 py-6 font-bold">#1000</td>
                            <td className="px-8 py-6">Rejected</td>
                            <td className="px-8 py-6">
                                Item Was Damaged . Also Fabric Was
                                <br />
                                Not Good As Expected
                            </td>
                            <td className="px-8 py-6 whitespace-nowrap">
                                21 Jun 2024
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* <!-- Pagination --> */}
            <div className="flex justify-center mt-8">
                <nav className="inline-flex items-center space-x-1">
                    <button className="px-4 py-2 border rounded-l bg-white text-gray-500 hover:bg-gray-100">
                        &lt;
                    </button>
                    <button className="px-4 py-2 border bg-orange-500 text-white font-semibold">
                        1
                    </button>
                    <button className="px-4 py-2 border bg-white text-gray-700 hover:bg-gray-100">
                        2
                    </button>
                    <button className="px-4 py-2 border bg-white text-gray-700 hover:bg-gray-100">
                        3
                    </button>
                    <button className="px-4 py-2 border rounded-r bg-white text-gray-500 hover:bg-gray-100">
                        &gt;
                    </button>
                </nav>
            </div>
        </>
    );
};

export default page;
