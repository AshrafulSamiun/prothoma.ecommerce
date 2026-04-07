"use client";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import { forwardRef, useEffect, useImperativeHandle } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

export const ProductVariant = forwardRef(({ addVariant }, ref) => {
    const dispatch = useDispatch();
    const { sizes } = useSelector((state) => state.size);
    const { colors } = useSelector((state) => state.color);

    const { handleSubmit, register, control } = useForm({
        defaultValues: {
            sku: "",
            color_id: "",
            size_id: "",
            cost_price: "",
            selling_price: "",
            barcode: "",
            opening_stock: "",
            opening_cost_price: "",
        },
    });

    useEffect(() => {
        dispatch(getAllColorForFrontend());
        dispatch(getAllSizeFrontend());
    }, [dispatch]);

    useImperativeHandle(ref, () => ({
        submitForm: handleSubmit(addVariant),
    }));

    return (
        <div className="py-2">
            <form onSubmit={handleSubmit(addVariant)} className="space-y-4">
                <div className="bg-orange-50 rounded-xl p-4 mb-4">
                    <h3 className="text-sm font-semibold text-orange-700 mb-3">
                        Basic Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputReactHookForm
                            control={control}
                            label="Product SKU"
                            name="sku"
                            placeholder="Enter SKU number"
                        />
                        <InputReactHookForm
                            control={control}
                            label="Barcode"
                            name="barcode"
                            placeholder="Enter product barcode"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DropdownReactHookFrom
                            control={control}
                            label="Product Color"
                            name="color_id"
                            options={colors?.colors}
                            placeholder="Select Color"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Product Size"
                            name="size_id"
                            options={sizes?.sizes}
                            placeholder="Select Size"
                        />
                    </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 mb-2">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                        Varient Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputReactHookForm
                            control={control}
                            label="Cost Price"
                            name="cost_price"
                            placeholder="Enter cost price"
                        />
                        <InputReactHookForm
                            control={control}
                            label="Selling Price"
                            name="selling_price"
                            placeholder="Enter selling price"
                        />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                        Stock Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputReactHookForm
                            control={control}
                            label="Opening Stock"
                            name="opening_stock"
                            placeholder="Enter opening stock"
                        />
                        <InputReactHookForm
                            control={control}
                            label="Opening Cost Price"
                            name="opening_cost_price"
                            placeholder="Enter opening cost"
                        />
                    </div>
                </div>
            </form>
        </div>
    );
});
