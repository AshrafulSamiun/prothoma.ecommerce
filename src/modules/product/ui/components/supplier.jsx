import {
    deleteVariantSupplier,
    getAllSupplierById,
    updateIsDefult,
    updateIsPreferred,
} from "@/Redux/hook/suppliersHook";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SupplierVarientModel } from "./supplier-varient";
import { EyeIcon, TrashIcon } from "lucide-react";
import { toast } from "sonner";

export const Suppliers = ({ id, setStep }) => {
    const [enabled, setEnabled] = useState(false);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const { suppliers } = useSelector((state) => state.suppliers);

    useEffect(() => {
        dispatch(getAllSupplierById(id));
    }, [id]);

    const handleDeleteSupplier = async (id) => {
        const res = await dispatch(deleteVariantSupplier(id)).unwrap();

        if (res?.message === "Supplier removed successfully") {
            toast.success(res?.message);
            dispatch(getAllSupplierById(id));
        }
    };

    return (
        <div className="py-2">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm md:text-base font-semibold text-gray-700">Supplier List</h3>
                <button
                    onClick={() => setOpen(true)}
                    className="px-3 md:px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg text-xs md:text-sm flex items-center gap-1 md:gap-2"
                >
                    <span className="text-base md:text-lg">+</span>
                    <span className="hidden sm:inline">Add Supplier</span>
                    <span className="sm:hidden">Add</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gradient-to-r from-orange-500 to-orange-400 text-white">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                    SKU
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                    Cost Price
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                    Lead Time
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                    Min Qty
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Default
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Preferred
                                </th>
                                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                            {suppliers?.suppliers?.map((item, i) => {
                                return (
                                    <tr
                                        key={item?.id}
                                        className="hover:bg-orange-50/50 transition-colors"
                                    >
                                        <td className="px-4 py-3 text-sm font-medium text-gray-800">
                                            {item?.supplier_sku}
                                        </td>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-800">
                                            ${item?.cost_price}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-gray-600">
                                            {item?.lead_time_days} Days
                                        </td>
                                        <td className="px-4 py-3 text-sm text-gray-600">
                                            {item?.min_order_qty}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <button
                                                onClick={async () => {
                                                    const res = await dispatch(
                                                        updateIsDefult({
                                                            id: item?.id,
                                                            input: {
                                                                is_default:
                                                                    item?.is_default
                                                                        ? 0
                                                                        : 1,
                                                            },
                                                        })
                                                    ).unwrap();

                                                    if (
                                                        res?.message ===
                                                        "Default supplier updated successfully"
                                                    ) {
                                                        dispatch(
                                                            getAllSupplierById(id)
                                                        );
                                                    }
                                                }}
                                                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 
                                                        ${item?.is_default === true ? "bg-green-500" : "bg-gray-300"}`}
                                            >
                                                <span
                                                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300
                                                    ${item?.is_default === true ? "translate-x-5" : "translate-x-0"}`}
                                                />
                                            </button>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <button
                                                onClick={async () => {
                                                    const res = await dispatch(
                                                        updateIsPreferred({
                                                            id: item?.id,
                                                            input: {
                                                                is_preferred:
                                                                    item?.is_preferred
                                                                        ? 0
                                                                        : 1,
                                                            },
                                                        })
                                                    ).unwrap();

                                                    if (
                                                        res?.message ===
                                                        "Preferred supplier updated successfully"
                                                    ) {
                                                        dispatch(
                                                            getAllSupplierById(id)
                                                        );
                                                    }
                                                }}
                                                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 
                                                        ${item?.is_preferred === true ? "bg-green-500" : "bg-gray-300"}`}
                                            >
                                                <span
                                                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300
                                                    ${item?.is_preferred === true ? "translate-x-5" : "translate-x-0"}`}
                                                />
                                            </button>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    className="bg-orange-500 hover:bg-orange-600 rounded-lg p-2 transition-colors shadow-sm hover:shadow-md"
                                                >
                                                    <EyeIcon size={16} color="white" />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDeleteSupplier(item.id)
                                                    }
                                                    type="button"
                                                    className="bg-red-500 hover:bg-red-600 rounded-lg p-2 transition-colors shadow-sm hover:shadow-md"
                                                >
                                                    <TrashIcon size={16} color="white" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden divide-y divide-gray-200">
                    {suppliers?.suppliers?.map((item, i) => (
                        <div key={item?.id} className="p-4 space-y-3">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase">SKU</span>
                                        <span className="text-sm font-medium text-gray-800">
                                            {item?.supplier_sku}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase">Cost</span>
                                        <span className="text-sm font-medium text-gray-800">
                                            ${item?.cost_price}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        className="bg-orange-500 hover:bg-orange-600 rounded-lg p-2 transition-colors"
                                    >
                                        <EyeIcon size={14} color="white" />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteSupplier(item.id)}
                                        type="button"
                                        className="bg-red-500 hover:bg-red-600 rounded-lg p-2 transition-colors"
                                    >
                                        <TrashIcon size={14} color="white" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500">Lead:</span>
                                        <span className="text-xs font-medium">{item?.lead_time_days} Days</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500">Min:</span>
                                        <span className="text-xs font-medium">{item?.min_order_qty}</span>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <span className="text-[10px] text-gray-500 mb-1">Default</span>
                                        <button
                                            onClick={async () => {
                                                const res = await dispatch(
                                                    updateIsDefult({
                                                        id: item?.id,
                                                        input: { is_default: item?.is_default ? 0 : 1 },
                                                    })
                                                ).unwrap();
                                                if (res?.message === "Default supplier updated successfully") {
                                                    dispatch(getAllSupplierById(id));
                                                }
                                            }}
                                            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors duration-300 
                                                    ${item?.is_default === true ? "bg-green-500" : "bg-gray-300"}`}
                                        >
                                            <span className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform duration-300
                                                    ${item?.is_default === true ? "translate-x-4" : "translate-x-0"}`} />
                                        </button>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <span className="text-[10px] text-gray-500 mb-1">Preferred</span>
                                        <button
                                            onClick={async () => {
                                                const res = await dispatch(
                                                    updateIsPreferred({
                                                        id: item?.id,
                                                        input: { is_preferred: item?.is_preferred ? 0 : 1 },
                                                    })
                                                ).unwrap();
                                                if (res?.message === "Preferred supplier updated successfully") {
                                                    dispatch(getAllSupplierById(id));
                                                }
                                            }}
                                            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors duration-300 
                                                    ${item?.is_preferred === true ? "bg-green-500" : "bg-gray-300"}`}
                                        >
                                            <span className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform duration-300
                                                    ${item?.is_preferred === true ? "translate-x-4" : "translate-x-0"}`} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {(!suppliers?.suppliers || suppliers?.suppliers?.length === 0) && (
                    <div className="text-center py-8 px-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-3">
                            <span className="text-2xl text-orange-400">+</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-3">No suppliers added yet</p>
                        <button
                            onClick={() => setOpen(true)}
                            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 text-sm"
                        >
                            Add First Supplier
                        </button>
                    </div>
                )}
            </div>

            {open && (
                <SupplierVarientModel
                    onClose={() => setOpen(false)}
                    setStep={setStep}
                    variant_id={id}
                />
            )}
        </div>
    );
};
