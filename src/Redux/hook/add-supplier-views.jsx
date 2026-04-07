"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { addSupplier } from "@/Redux/hook/supplierHook";
import { toggleSidebar } from "@/Redux/sidebarSlice";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";

export const AddSupplierViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();

    const { handleSubmit, register, control } = useForm({
        defaultValues: {
            name: "",
            description: "",
            status: 1,
            supplier_image: "",
        },
    });

    const onSubmit = (data) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("status", data.status);
        if (data.supplier_image && data.supplier_image[0]) {
            formData.append("supplier_image", data.supplier_image[0]);
        }

        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to add this new supplier?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, submit it!",
        }).then(async (result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Submitting...",
                    allowOutsideClick: false,
                    didOpen: () => Swal.showLoading(),
                });

                try {
                    const res = await dispatch(addSupplier(formData)).unwrap();

                    if (res?.status) {
                        Swal.fire({
                            title: "Submitted!",
                            text: "Your supplier has been successfully added.",
                            icon: "success",
                            timer: 1500,
                            showConfirmButton: false,
                        });
                        router.push("/admin/supplier");
                    } else {
                        throw new Error(res?.message || "Submission failed");
                    }
                } catch (error) {
                    Swal.fire({
                        title: "Error!",
                        text:
                            error.message ||
                            "Something went wrong while submitting.",
                        icon: "error",
                        confirmButtonColor: "#d33",
                    });
                }
            }
        });
    };

    return (
        <div>
            <button
                onClick={() => dispatch(toggleSidebar())}
                className="md:hidden text-[10px] border border-gray-300 rounded bg-green-400 text-white uppercase px-1"
            >
                Menu
            </button>

            <Breadcrumb
                firstValue="Supplier Section"
                mainValue="Home / Vendor Dashboard / Suppliers / Add Supplier"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                <div className="w-full max-w-2xl mx-auto bg-white shadow rounded p-4 md:p-8">
                    <h2 className="text-md md:text-lg text-center uppercase font-semibold text-gray-800 mb-2">
                        Add New Supplier
                    </h2>

                    <InputReactHookForm
                        label="Name"
                        control={control}
                        name="name"
                        placeholder="Enter supplier name"
                    />

                    <DropdownReactHookFrom
                        control={control}
                        label="Supplier Status"
                        name="status"
                        options={[
                            { id: 1, name: "Active" },
                            { id: 0, name: "Inactive" },
                        ]}
                    />

                    <div>
                        <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                            Supplier Image
                        </label>
                        <input
                            type="file"
                            {...register("supplier_image")}
                            className="border border-gray-300 w-full rounded md:p-3 mb-1 p-2 focus:outline-none"
                        />
                    </div>

                    <Button name="Add New Supplier" />
                </div>
            </form>
        </div>
    );
};
