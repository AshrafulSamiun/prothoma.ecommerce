import React from "react";
export const metadata = {
    title: "Cloud State | Profile",
};

const page = () => {
    return (
        <>
            <div className="bg-gray-100">
                <table className="min-w-full border border-[#eee]">
                    <colgroup>
                        <col className="w-1/6" />
                        <col className="w-5/6" />
                    </colgroup>
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-2xl font-semibold text-gray-700 border-b border-[#eee]">
                                Profile
                            </th>
                            <th className="px-6 py-3 text-right text-lg font-semibold text-gray-700 border-b border-[#eee]">
                                <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
                                    Edit Profile
                                </button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">
                                Company Name
                            </td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>

                        <tr>
                            <td className="px-3 py-1 text-gray-500">
                                Email Address
                            </td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">Country</td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">Reason</td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">
                                Street Address
                            </td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">City</td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                        <tr>
                            <td className="px-3 py-1 text-gray-500">
                                Zip Code
                            </td>
                            <td className="px-3 py-1 font-bold text-gray-800 text-left">
                                Fashion Store
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};
export default page;
