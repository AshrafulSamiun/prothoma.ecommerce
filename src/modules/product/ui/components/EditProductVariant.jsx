import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import {
    getProductVariantById,
    getProductVariantByIdForFrontend,
    getSingleProductVariantById,
} from "../../server/Hooks/varient-hook";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { forwardRef, useEffect, useImperativeHandle } from "react";

export const EditProductVariant = forwardRef(
    ({ onSubmit, variant_id }, ref) => {
        const dispatch = useDispatch();
        const { productName } = useParams();
        const { sizes } = useSelector((state) => state.size);
        const { colors } = useSelector((state) => state.color);
        const { variants } = useSelector((state) => state.variant);

        const { handleSubmit, reset, control } = useForm({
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
            dispatch(getSingleProductVariantById(variant_id));
        }, [dispatch]);

        useEffect(() => {
            if (variants?.variant) {
                reset({
                    ...variants.variant,
                });
            }
        }, [variants, reset]);

        console.log(variants);

        useImperativeHandle(ref, () => ({
            submitForm: handleSubmit(onSubmit),
        }));

        return (
            <div className="py-2">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="bg-orange-50 rounded-xl p-4 mb-4">
                        <h3 className="text-sm font-semibold text-orange-700 mb-3">
                            Basic Information
                        </h3>
                        <InputReactHookForm
                            control={control}
                            label="Product SKU"
                            name="sku"
                            placeholder="Enter SKU number"
                        />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">
                            Variant Details
                        </h3>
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

                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">
                            Pricing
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
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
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

                    <InputReactHookForm
                        control={control}
                        label="Barcode"
                        name="barcode"
                        placeholder="Enter product barcode"
                    />
                </form>
            </div>
        );
    },
);
