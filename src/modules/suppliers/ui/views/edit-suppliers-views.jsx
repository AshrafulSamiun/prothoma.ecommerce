"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { getSingleSupplier, updateSupplier } from "@/Redux/hook/suppliersHook";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const EditSuppliers = () => {
    const router = useRouter();
    const { id } = useParams();
    const dispatch = useDispatch();
    const { suppliers } = useSelector((state) => state.suppliers);

    useEffect(() => {
        dispatch(getSingleSupplier(id));
    }, []);

    const { handleSubmit, control, register, reset } = useForm({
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

    useEffect(() => {
        if (suppliers?.data) {
            reset({
                name: suppliers.data.name || "",
                email: suppliers.data.email || "",
                phone: suppliers.data.phone || "",
                address: suppliers.data.address || "",
                status: suppliers.data.status || "",
                website: suppliers.data.website || "",
                trade_license: suppliers.data.trade_license || "",
                tax_id: suppliers.data.tax_id || "",
                company_name: suppliers.data.company_name || "",
            });
        }
    }, [suppliers, reset]);

    const onSubmit = async (data) => {
        const res = await dispatch(
            updateSupplier({ id, input: data }),
        ).unwrap();

        if (res?.message === "Supplier updated successfully") {
            toast.success(res.message);
            router.push("/admin/suppliers");
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Supplier Section"
                mainValue="Home / Vendor Dashboard / Suppliers / Edit Suppliers"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="w-full max-w-4xl mx-auto bg-white shadow rounded p-8">
                    <h2 className="text-sm md:text-2xl text-center uppercase font-semibold text-gray-800 mb-6">
                        Edit New Supplier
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

                        <div>
                            <label className="block mb-1 text-gray-700 text-xs md:text-sm font-medium">
                                Supplier Address
                            </label>
                            <textarea
                                {...register("address")}
                                placeholder="Enter supplier address"
                                className="border border-gray-300 w-full text-xs md:text-sm rounded px-3 py-2 focus:outline-none"
                            />
                        </div>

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
                    </div>

                    <Button name="Edit New Supplier" />
                </div>
            </form>
        </div>
    );
};
