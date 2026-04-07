import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

export const EditSupplierVarients = ({ onClose, setStep, variant_id }) => {
    const { productName } = useParams();
    const dispatch = useDispatch();
    const { suppliers } = useSelector((state) => state.suppliers);

    const { handleSubmit, control } = useForm({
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
        console.log(data);
    };
    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center h-screen z-50">
            <div className="bg-white rounded shadow-lg min-w-6xl p-6 relative">
                <button
                    onClick={() => setOpen(false)}
                    className="absolute p-3 cursor-pointer top-1 right-1 text-gray-600 hover:text-gray-900 hover:bg-orange-100 rounded-full h-10 w-10"
                >
                    ✕
                </button>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                    <DropdownReactHookFrom
                        control={control}
                        label="Product Supplier"
                        name="supplier_id"
                        options={suppliers?.data}
                        placeholder="Select Suppliers"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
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
                            placeholder="Enter cost prices"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                        <InputReactHookForm
                            control={control}
                            label="Lead Time Days"
                            name="lead_time_days"
                            placeholder="Enter lead time days"
                        />
                        <InputReactHookForm
                            control={control}
                            label="Min Order Qty"
                            name="min_order_qty"
                            placeholder="Enter number"
                        />
                    </div>

                    <div className="flex items-center justify-center gap-3 w-full">
                        <DropdownReactHookFrom
                            control={control}
                            label="Defult Status"
                            name="is_default"
                            options={[
                                {
                                    id: 1,
                                    label: "Active",
                                },
                                {
                                    id: 2,
                                    label: "Inactive",
                                },
                            ]}
                            placeholder="Select Status"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Preferred Status"
                            name="is_preferred"
                            options={[
                                {
                                    id: 1,
                                    label: "Active",
                                },
                                {
                                    id: 2,
                                    label: "Inactive",
                                },
                            ]}
                            placeholder="Select staus"
                        />
                    </div>

                    <Button name="Add Suppliers" />
                </form>
            </div>
        </div>
    );
};
