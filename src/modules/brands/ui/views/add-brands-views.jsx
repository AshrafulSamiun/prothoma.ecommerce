"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { addBrand } from "@/Redux/hook/brandsHook";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

export const AddBrandsViews = () => {
    const dispatch = useDispatch();
    const { brands, error } = useSelector((state) => state.brands);
    const router = useRouter();

    const {
        handleSubmit,
        register,
        formState: { errors },
        control,
    } = useForm({
        defaultValues: {
            name: "",
            description: "",
            status: "",
            brand_image: "",
        },
    });

    // console.log(brands);

    const onSubmit = (data) => {
        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("status", data.status);
        formData.append("brand_image", data.brand_image[0]);

        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to add this new brand?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, submit it!",
        }).then(async (result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Submitting...",
                    text: "Please wait while we process your request.",
                    allowOutsideClick: false,
                    didOpen: () => Swal.showLoading(),
                });

                try {
                    const res = await dispatch(addBrand(formData)).unwrap();

                    if (res?.status) {
                        Swal.fire({
                            title: "Submitted!",
                            text: "Your brand has been successfully added.",
                            icon: "success",
                            timer: 1500,
                            showConfirmButton: false,
                        });
                        router.push("/admin/brands");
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
            <Breadcrumb
                firstValue="Brand Section"
                mainValue="Home / Vendor Dashboard / Brands / Add Brands"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                <div className="w-full max-w-2xl mx-auto bg-white shadow rounded p-4 md:p-8">
                    <h2 className="text-md md:text-lg text-center uppercase font-semibold text-gray-800 mb-2">
                        Add New Brand
                    </h2>

                    <InputReactHookForm
                        label="Name"
                        control={control}
                        name="name"
                        placeholder="Enter your brands name"
                    />

                    <div>
                        <label className="block md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                            Brand Description
                        </label>
                        <textarea
                            {...register("description")}
                            placeholder="Enter brand description"
                            className="border border-gray-300 w-full rounded md:p-3  mb-1 p-2 focus:outline-none"
                        />
                    </div>

                    <DropdownReactHookFrom
                        control={control}
                        label="Brand Status"
                        name="status"
                        options={[
                            {
                                id: 1,
                                name: "Active",
                            },
                            {
                                id: 0,
                                name: "Inactive",
                            },
                        ]}
                    />

                    <div>
                        <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                            Brand Image
                        </label>
                        <input
                            type="file"
                            {...register("brand_image")}
                            className="border border-gray-300 w-full rounded md:p-3  mb-1 p-2 focus:outline-none"
                        />
                    </div>

                    <Button name="Add New Brand" />
                </div>
            </form>
        </div>
    );
};
