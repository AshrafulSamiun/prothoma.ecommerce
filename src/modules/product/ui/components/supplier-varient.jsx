import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import {
    addSupplierVariant,
    getAllSupplierById,
    getAllSupplierWithTrush,
} from "@/Redux/hook/suppliersHook";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const SupplierVarientModel = ({ onClose, setStep, variant_id }) => {
    const { productName } = useParams();
    const dispatch = useDispatch();
    const { suppliers } = useSelector((state) => state.suppliers);

    useEffect(() => {
        dispatch(getAllSupplierWithTrush());
    }, []);

    const { handleSubmit, register, control } = useForm({
        defaultValues: {
            supplier_id: "",
            supplier_sku: "",
            cost_price: "",
            lead_time_days: "",
            min_order_qty: "",
            is_default: "",
            is_preferred: "",
        },
    });

    const onSubmit = async (data) => {
        const input = { ...data, product_id: productName, variant_id };
        const res = await dispatch(addSupplierVariant(input)).unwrap();

        if (res?.message === "Supplier added successfully") {
            toast.success(res?.message);
            dispatch(getAllSupplierById(variant_id));
            onClose();
        }

        if (res?.status === false) {
            toast.error(res.message);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center h-screen w-screen z-[60] p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden relative">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-white">Add Supplier</h2>
                        <button
                            onClick={onClose}
                            className="p-1.5 cursor-pointer text-white hover:bg-orange-400 rounded-full transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <DropdownReactHookFrom
                            control={control}
                            label="Product Supplier"
                            name="supplier_id"
                            options={suppliers?.data}
                            placeholder="Select Suppliers"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputReactHookForm
                                control={control}
                                label="Supplier SKU"
                                name="supplier_sku"
                                placeholder="Enter SKU number"
                            />
                            <InputReactHookForm
                                control={control}
                                label="Cost Price"
                                name="cost_price"
                                placeholder="Enter cost price"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputReactHookForm
                                control={control}
                                label="Lead Time Days"
                                name="lead_time_days"
                                placeholder="Enter days"
                            />
                            <InputReactHookForm
                                control={control}
                                label="Min Order Qty"
                                name="min_order_qty"
                                placeholder="Enter quantity"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DropdownReactHookFrom
                                control={control}
                                label="Default Status"
                                name="is_default"
                                options={[
                                    { id: 1, label: "Active" },
                                    { id: 2, label: "Inactive" },
                                ]}
                                placeholder="Select Status"
                            />

                            <DropdownReactHookFrom
                                control={control}
                                label="Preferred Status"
                                name="is_preferred"
                                options={[
                                    { id: 1, label: "Active" },
                                    { id: 2, label: "Inactive" },
                                ]}
                                placeholder="Select Status"
                            />
                        </div>

                        <div className="pt-4">
                            <Button name="Add Supplier" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
