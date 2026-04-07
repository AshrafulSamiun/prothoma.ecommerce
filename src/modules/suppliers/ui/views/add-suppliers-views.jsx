"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { addSuppliers } from "@/Redux/hook/suppliersHook";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const AddSuppliersViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { suppliers } = useSelector((state) => state.suppliers);

    const { register, handleSubmit, control } = useForm({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            status: "",
            website: "",
            trade_license: "",
            tax_id: "",
            company_name: "",
        },
    });

    const onSubmit = async (data) => {
        const res = await dispatch(addSuppliers(data)).unwrap();
        console.log(res);

        if (res?.data) {
            toast.success(res.message);
            router.push("/admin/suppliers");
        }

        if (res?.status === false) {
            toast.error(res.message);
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Supplier Section"
                mainValue="Home / Vendor Dashboard / Suppliers / Add Suppliers"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="w-full max-w-4xl mx-auto bg-white shadow rounded p-8">
                    <h2 className="text-sm md:text-2xl text-center uppercase font-semibold text-gray-800 mb-6">
                        Add New Supplier
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-2 md:mb-4">
                        <InputReactHookForm
                            label="Supplier Name"
                            control={control}
                            name="name"
                            placeholder="Enter your supplier name"
                        />

                        <InputReactHookForm
                            label="Supplier Email"
                            control={control}
                            name="email"
                            placeholder="Enter your supplier email"
                        />

                        <InputReactHookForm
                            label="Supplier Phone"
                            control={control}
                            name="phone"
                            placeholder="Enter your supplier phone"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Supplier Status"
                            name="status"
                            options={[
                                {
                                    id: "active",
                                    name: "Active",
                                },
                                {
                                    id: "inactive",
                                    name: "Inactive",
                                },
                            ]}
                        />

                        <InputReactHookForm
                            label="Supplier Company Name"
                            control={control}
                            name="company_name"
                            placeholder="Enter your supplier company name"
                        />
                        <InputReactHookForm
                            label="Supplier Webiste"
                            control={control}
                            name="website"
                            placeholder="Enter your supplier website"
                        />

                        <InputReactHookForm
                            label="Supplier Trade License"
                            control={control}
                            name="trade_license"
                            placeholder="Enter your supplier trade license"
                        />

                        <InputReactHookForm
                            label="Supplier Tax Id"
                            control={control}
                            name="tax_id"
                            placeholder="Enter your supplier tax id"
                        />

                        <div className="md:col-span-2">
                            <label className="block mb-1 text-gray-700 font-medium text-[11px] md:text-sm">
                                Supplier Address
                            </label>
                            <textarea
                                {...register("address")}
                                placeholder="Enter supplier address"
                                className="border border-gray-300 w-full rounded px-1 md:px-2 py-1 md:py-2 text-[11px] md:text-sm focus:outline-none"
                            />
                        </div>
                    </div>

                    <Button name="Add New Supplier" />
                </div>
            </form>
        </div>
    );
};
