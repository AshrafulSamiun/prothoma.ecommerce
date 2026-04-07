"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import {
    getAllCategory,
    getAllCategoryWithouttrashed,
    getCategoryById,
    updateCategory,
} from "@/Redux/hook/categoryHook";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const page = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const { category, categories } = useSelector((state) => state.category);
    const params = useParams();
    const id = params.id;

    const { handleSubmit, reset, register, control } = useForm({
        defaultValues: {
            name: "",
            description: "",
            status: "",
            level: "",
            parent_id: "",
            image_url: "",
        },
    });

    useEffect(() => {
        if (category?.category?.id) {
            reset({
                name: category?.category?.name || "",
                description: category?.category?.description || "",
                status:
                    category?.category?.status !== null &&
                    category?.category?.status !== undefined
                        ? String(category.category.status)
                        : "",
                level:
                    category?.category?.level !== null &&
                    category?.category?.level !== undefined
                        ? String(category.category.level)
                        : "",
                parent_id:
                    category?.category?.parent_id !== null &&
                    category?.category?.parent_id !== undefined
                        ? String(category.category.parent_id)
                        : "",
            });
            setImagePreview(category?.category?.image_url || "");
        }
    }, [category, reset]);

    useEffect(() => {
        return () => {
            if (imagePreview?.startsWith("blob:")) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("status", data.status);
        formData.append("level", data.level);
        formData.append("parent_id", data.parent_id);

        if (imageFile) {
            formData.append("category_image", imageFile);
        }

        const res = await dispatch(
            updateCategory({ id, input: formData }),
        ).unwrap();
        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/category");
            dispatch(getAllCategory());
        }

        if (res?.status === false) {
            toast.error(res?.message);
        }
    };

    useEffect(() => {
        dispatch(getCategoryById(id));
        dispatch(getAllCategoryWithouttrashed());
    }, [id]);

    return (
        <div>
            <Breadcrumb
                firstValue="Category Section"
                mainValue={`Home / Vendor Dashboard / Category / ${category?.category?.name}`}
            />

            <div className="mx-auto mt-6 w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:mt-8 md:p-6">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-center text-gray-800 md:text-xl">
                        Category Details
                    </h2>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                    <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700 md:text-sm">
                            Category Name
                        </label>
                        <input
                            name="name"
                            {...register("name")}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            type="text"
                            placeholder="Enter your category name"
                        />
                    </div>

                    <div>
                        <DropdownReactHookFrom
                            control={control}
                            label="Level"
                            name="level"
                            options={[
                                { id: 0, label: "Parent Level" },
                                { id: 1, label: "Child Level" },
                            ]}
                            placeholder="Select a Level"
                        />
                    </div>

                    <div>
                        <DropdownReactHookFrom
                            control={control}
                            label="Parent Category"
                            name="parent_id"
                            options={categories?.categories}
                            placeholder="Select a Category"
                        />
                    </div>

                    <div>
                        <DropdownReactHookFrom
                            control={control}
                            label="Status"
                            name="status"
                            options={[
                                { id: 1, label: "Active" },
                                { id: 0, label: "Inactive" },
                            ]}
                            placeholder="Select a Status"
                        />
                    </div>

                    <div className="col-span-2 ">
                        <label className="mb-1 block text-xs font-medium text-gray-700 md:text-sm">
                            Description
                        </label>
                        <textarea
                            name="description"
                            {...register("description")}
                            className="min-h-28 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            placeholder="Enter category description..."
                        ></textarea>
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700 md:text-sm">
                            Category Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                setImageFile(file);

                                if (imagePreview?.startsWith("blob:")) {
                                    URL.revokeObjectURL(imagePreview);
                                }

                                setImagePreview(
                                    file
                                        ? URL.createObjectURL(file)
                                        : category?.category?.image_url || "",
                                );
                            }}
                            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-orange-600"
                        />
                    </div>
                    <div>
                        {imagePreview ? (
                            <div className="mt-3 text-center">
                                <div className="relative h-20 w-30 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    <Image
                                        src={imagePreview}
                                        alt={
                                            category?.category?.name ||
                                            "Category image"
                                        }
                                        fill
                                        className="object-cover"
                                        unoptimized={imagePreview.startsWith(
                                            "blob:",
                                        )}
                                    />
                                </div>
                            </div>
                        ) : null}
                    </div>

                    <div className="flex w-full items-end justify-end md:col-span-2">
                        <button
                            type="submit"
                            className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-orange-600"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default page;
