import Badge from "@/app/components/Common/badge";
import { getInventoryDetails } from "@/Redux/hook/suppliersHook";
import dayjs from "dayjs";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Adjust } from "./adjust";

export const Inventory = ({ id }) => {
    const { productName } = useParams();
    const [adjust, setAdjust] = useState("");
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const { inventory } = useSelector((state) => state.suppliers);

    useEffect(() => {
        dispatch(getInventoryDetails(id));
    }, [id]);

    return (
        <div className="py-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => {
                            setAdjust("adjust In");
                            setOpen(true);
                        }}
                        className="px-3 md:px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors text-xs md:text-sm font-medium shadow-sm hover:shadow-md"
                    >
                        Adjust In
                    </button>
                    <button
                        onClick={() => {
                            setAdjust("adjust Out");
                            setOpen(true);
                        }}
                        className="px-3 md:px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors text-xs md:text-sm font-medium shadow-sm hover:shadow-md"
                    >
                        Adjust Out
                    </button>
                </div>
                <Badge
                    text={`Total Stock: ${inventory?.total_stock} PCS`}
                    variant={inventory?.total_stock > 10 ? "success" : "danger"}
                />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gradient-to-r from-orange-500 to-orange-400 text-white">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Type
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Unit Cost
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Reference
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                            {Array.isArray(inventory?.movements?.data) &&
                                inventory?.movements?.data.map((item, i) => {
                                    return (
                                        <tr
                                            key={i}
                                            className="hover:bg-orange-50/50 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-sm text-gray-700">
                                                {dayjs(item?.created_at).format("DD-MMM-YYYY")}
                                            </td>

                                            <td className="px-4 py-3 text-center">
                                                <Badge
                                                    text={item?.type}
                                                    variant={
                                                        item?.type === "opening"
                                                            ? "success"
                                                            : item?.type === "sale"
                                                            ? "warning"
                                                            : "info"
                                                    }
                                                />
                                            </td>

                                            <td className="px-4 py-3 text-center">
                                                <Badge
                                                    text={`${item?.quantity} PCS`}
                                                    variant={item?.quantity > 10 ? "success" : "danger"}
                                                />
                                            </td>

                                            <td className="px-4 py-3 text-center text-sm font-medium text-gray-700">
                                                ${item?.unit_cost}
                                            </td>

                                            <td className="px-4 py-3 text-center text-sm text-gray-600">
                                                {item?.reference_type}
                                            </td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden divide-y divide-gray-200">
                    {Array.isArray(inventory?.movements?.data) &&
                        inventory?.movements?.data.map((item, i) => (
                            <div key={i} className="p-4 space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">Date</span>
                                    <span className="text-sm font-medium text-gray-800">
                                        {dayjs(item?.created_at).format("DD-MMM-YYYY")}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">Type</span>
                                    <Badge
                                        text={item?.type}
                                        variant={
                                            item?.type === "opening"
                                                ? "success"
                                                : item?.type === "sale"
                                                ? "warning"
                                                : "info"
                                        }
                                    />
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">Quantity</span>
                                    <Badge
                                        text={`${item?.quantity} PCS`}
                                        variant={item?.quantity > 10 ? "success" : "danger"}
                                    />
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-1">
                                            <span className="text-xs text-gray-500">Cost:</span>
                                            <span className="text-xs font-medium">${item?.unit_cost}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span className="text-xs text-gray-500">Ref:</span>
                                            <span className="text-xs font-medium">{item?.reference_type}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                    {(!inventory?.movements?.data || inventory?.movements?.data?.length === 0) && (
                        <div className="text-center py-8 px-4">
                            <p className="text-sm text-gray-500">No inventory movements found</p>
                        </div>
                    )}
                </div>
            </div>

            {open && <Adjust id={id} text={adjust} setOpen={setOpen} />}
        </div>
    );
};
