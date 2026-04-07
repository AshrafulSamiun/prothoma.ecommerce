"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { getAllCategoryWithouttrashed } from "@/Redux/hook/categoryHook";
import { singleProduct, updateProduct } from "@/Redux/hook/productHook";
import { getAllUnits } from "@/Redux/hook/unitHook";
import { UploadCloud, X } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { getAllBrand } from "@/Redux/hook/brandsHook";
import { ListButton } from "@/app/components/Common/list-button";

export const EdidProductView = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const router = useRouter();
    const { unit } = useSelector((state) => state.unit);
    const { categories } = useSelector((state) => state.category);
    const { brands } = useSelector((state) => state.brands);
    const { product, error } = useSelector((state) => state.product);

    const [initialLoaded, setInitialLoaded] = useState(false);

    const { register, handleSubmit, setValue, control, watch, reset } = useForm(
        {
            defaultValues: {
                category_id: "",
                name: "",
                brand_id: "",
                description: "",
                uom: "",
                status: "",
            },
        },
    );

    useFieldArray({
        control,
        name: "product_images",
    });

    useEffect(() => {
        dispatch(getAllUnits());
        dispatch(getAllCategoryWithouttrashed());
        dispatch(getAllBrand());
        dispatch(singleProduct(id));
    }, [dispatch, id]);

    // Set default values after product is loaded
    useEffect(() => {
        if (product?.data) {
            reset({
                category_id: Number(product?.data?.category_id) || "",
                name: product?.data?.name || "",
                brand_id: Number(product?.data?.brand_id) || "",
                description: product?.data?.description || "",
                uom: Number(product?.data?.uom) || "",
                status: Number(product?.data?.status) || 1,
            });
            setInitialLoaded(true);
        }
    }, [product, reset, initialLoaded]);

    const onSubmit = async (data) => {
        const formData = new FormData();

        formData.append("category_id", String(data.category_id));
        formData.append("name", data.name);
        formData.append("brand_id", String(data.brand_id));
        formData.append("description", data.description);

        formData.append(
            "uom",
            typeof data.uom === "object"
                ? String(data.uom.id)
                : String(data.uom),
        );

        formData.append(
            "status",
            typeof data.status === "object"
                ? String(data.status.id)
                : String(data.status ?? 1),
        );
        // formData.append("status", String(data.status));

        const res = await dispatch(
            updateProduct({ id, value: formData }),
        ).unwrap();

        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/products");
        }

        if (res?.status === false) {
            toast.error(res?.message);
        }
    };

    const imageFiles = watch("product_images");

    const handleRemoveImage = (index) => {
        const updated = Array.from(imageFiles).filter((_, i) => i !== index);
        setValue("product_images", updated);
    };

    return (
        <div>
            <div className="flex justify-between">
                <div>
                    <Breadcrumb
                        firstValue="Product Section"
                        mainValue="Home / Vendor Dashboard / Product / Edit Product"
                    />
                </div>
                <div>
                    <ListButton route="/admin/products" text=" Products List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-6xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Update Product
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                        <div>
                            <InputReactHookForm
                                control={control}
                                label="Product Name"
                                name="name"
                                placeholder="Enter your Product name"
                                type="text"
                                error={error?.errors?.name?.[0]}
                            />
                        </div>

                        <div>
                            <DropdownReactHookFrom
                                control={control}
                                label="Brands"
                                name="brand_id"
                                options={brands?.brands}
                                placeholder="Select a Brand"
                            />
                        </div>

                        <div>
                            <DropdownReactHookFrom
                                control={control}
                                label="Unit of Measures"
                                name="uom"
                                options={unit?.units}
                                placeholder="Select UOM"
                            />
                        </div>

                        <div>
                            <DropdownReactHookFrom
                                control={control}
                                label="Category"
                                name="category_id"
                                options={categories?.categories}
                                placeholder="Select a Category"
                            />
                        </div>

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea
                                placeholder="Enter product description..."
                                rows={4}
                                {...register("description")}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            ></textarea>
                            {error?.errors?.description?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.description[0]}
                                </p>
                            ) : null}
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

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full rounded bg-orange-500 px-5 py-2 text-white hover:bg-orange-600"
                            >
                                Update Product
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
