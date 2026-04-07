"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { getSingleBrand, updateBrand } from "@/Redux/hook/brandsHook";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const EditBrandViews = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { brands } = useSelector((state) => state.brands);
    const { id } = useParams();

    useEffect(() => {
        dispatch(getSingleBrand(id));
    }, []);

    const { register, handleSubmit, reset, control } = useForm({
        defaultValues: {
            name: "",
            description: "",
            status: "",
            brand_image: "",
        },
    });

    useEffect(() => {
        if (brands) {
            reset({
                name: brands?.brand?.name || "",
                description: brands?.brand?.description || "",
                status: brands?.brand?.status || "",
                brand_image: brands?.brand?.brand_image || "",
            });
        }
    }, [brands, reset]);

    const onSubmit = async (data) => {
        console.log(data);
        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("status", data.status);

        if (data.brand_image && data.brand_image[0] instanceof File) {
            formData.append("brand_image", data.brand_image[0]);
        }

        const res = await dispatch(
            updateBrand({ id, input: formData }),
        ).unwrap();

        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/brands");
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Brand Section"
                mainValue="Home / Vendor Dashboard / Brands / Edit Brands"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                <div className="w-full max-w-2xl mx-auto bg-white shadow rounded md:p-8 p-4">
                    <h2 className="text-md md:text-lg text-center uppercase font-semibold text-gray-800 mb-2">
                        Edit New Brand
                    </h2>

                    <InputReactHookForm
                        label="Name"
                        control={control}
                        name="name"
                        placeholder="Enter your brands name"
                    />

                    <div>
                        <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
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
                            placeholder="Enter brand description"
                            className="border border-gray-300 w-full rounded md:p-3  mb-1 p-2 focus:outline-none"
                        />
                    </div>

                    <Button name="Update Brand" />
                </div>
            </form>
        </div>
    );
};
