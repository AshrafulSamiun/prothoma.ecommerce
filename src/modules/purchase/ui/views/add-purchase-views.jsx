"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import {
    getAllProductVariant,
    getProductVariantById,
    getSingleProductVariantByIdForSupplier,
} from "@/modules/product/server/Hooks/varient-hook";
import { getAllLocation } from "@/Redux/hook/locationHook";
import { getAllProduct } from "@/Redux/hook/productHook";
import { addPurchase, getProductBySuppliers } from "@/Redux/hook/purchaseHook";
import { getAllSuppliers } from "@/Redux/hook/suppliersHook";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const AddPurchaseViews = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [openModal, setOpenModal] = useState(false);
    const [variantsCache, setVariantsCache] = useState({});
    const { suppliers } = useSelector((state) => state.suppliers);
    const { locations } = useSelector((state) => state.location);
    const { products } = useSelector((state) => state.purchase);
    const { variants, supplierVarient } = useSelector((state) => state.variant);

    console.log("suppliers list", suppliers);

    const { handleSubmit, control, register, watch, setValue } = useForm({
        defaultValues: {
            supplier_id: "",
            location_id: "",
            purchase_date: "",
            invoice_no: "",
            status: "",
            subtotal: "",
            discount_total: "",
            tax_total: "",
            shipping_cost: "",
            grand_total: "",
            notes: "",
            items: [
                {
                    product_id: "",
                    variant_id: "",
                    quantity: "",
                    cost_price: "",
                    amount: "",
                    discount: "",
                    tax: "",
                    line_total: "",
                },
            ],
        },
    });

    const items = watch("items");
    const shippingCost = watch("shipping_cost") || 0;

    useEffect(() => {
        dispatch(getAllLocation());
        dispatch(getAllSuppliers());
    }, [dispatch]);

    useEffect(() => {
        const supplierId = watch("supplier_id");
        if (supplierId) {
            dispatch(getProductBySuppliers(supplierId));
        }
    }, [dispatch, watch("supplier_id")]);

    useEffect(() => {
        items?.forEach((item, index) => {
            const qty = Number(item.quantity || 0);
            const cost = Number(item.cost_price || 0);
            const discount = Number(item.discount || 0);
            const tax = Number(item.tax || 0);

            const calculatedAmount = qty * cost;
            const calculatedLineTotal = calculatedAmount - discount + tax;

            if (Number(item.amount) !== calculatedAmount) {
                setValue(`items.${index}.amount`, calculatedAmount);
            }
            if (Number(item.line_total) !== calculatedLineTotal) {
                setValue(`items.${index}.line_total`, calculatedLineTotal);
            }
        });
    }, [items, setValue]);

    const totalQuantity = items?.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0,
    );

    const totalCostPrice = items?.reduce(
        (sum, item) =>
            sum + Number(item.cost_price || 0) * Number(item.quantity || 0),
        0,
    );

    const totalDiscount = items?.reduce(
        (sum, item) => sum + Number(item.discount || 0),
        0,
    );

    const totalTax = items?.reduce(
        (sum, item) => sum + Number(item.tax || 0),
        0,
    );

    const subTotal = totalCostPrice - totalDiscount + totalTax;
    const grandTotal = subTotal + Number(shippingCost);

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items",
    });

    const onSubmit = async (data) => {
        const subtotal = data?.items?.reduce((sum, item) => {
            return sum + item.cost_price * item.quantity;
        }, 0);

        const discount_total = data?.items?.reduce((sum, item) => {
            return sum + Number(item.discount || 0);
        }, 0);

        const tax_total = data?.items?.reduce((sum, item) => {
            return sum + Number(item.tax || 0);
        }, 0);

        const grand_total =
            subtotal - discount_total + tax_total + Number(data.shipping_cost);

        data.subtotal = subtotal;
        data.discount_total = discount_total;
        data.tax_total = tax_total;
        data.grand_total = grand_total;

        const res = await dispatch(addPurchase(data)).unwrap();

        if (res?.success) {
            toast.success("Purchase created successfully.");
            router.push("/admin/purchase");
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="My Purchase"
                mainValue="Home / Dashboard / My Purchase / Add Purchase"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="w-full mx-auto bg-white shadow rounded p-8">
                    <h2 className="text-2xl text-center uppercase font-semibold text-gray-800 mb-6">
                        Add New Purchase
                    </h2>

                    <div className="flex items-center justify-center gap-5">
                        <DropdownReactHookFrom
                            control={control}
                            label="Supplier"
                            name="supplier_id"
                            options={suppliers?.data}
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Location"
                            name="location_id"
                            options={locations?.data?.data}
                        />
                    </div>

                    <div className="flex items-center justify-center gap-5 w-full">
                        <div className="w-full">
                            <InputReactHookForm
                                label="Purchase Date"
                                control={control}
                                name="purchase_date"
                                type="date"
                                placeholder="Enter purchase date"
                            />
                        </div>

                        <div className="w-full">
                            <InputReactHookForm
                                label="Invoice No"
                                control={control}
                                name="invoice_no"
                                placeholder="Enter your invoice no"
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-5 w-full">
                        <DropdownReactHookFrom
                            control={control}
                            label="Purchase Status"
                            name="status"
                            options={[
                                {
                                    id: "draft ",
                                    name: "Draft ",
                                },
                                {
                                    id: "received ",
                                    name: "Received ",
                                },
                            ]}
                        />

                        <div className="w-full">
                            <label className="block mb-1 text-gray-700 font-medium">
                                Notes
                            </label>
                            <textarea
                                {...register("notes")}
                                placeholder="Enter notes"
                                className="border border-gray-300 w-full rounded px-3 py-2 focus:outline-none"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end items-end gap-5 w-full">
                        {/* Add Row Button */}
                        <button
                            type="button"
                            onClick={() =>
                                append({
                                    product_id: "",
                                    variant_id: "",
                                    quantity: 1,
                                    cost_price: 0,
                                    amount: 0,
                                    discount: 0,
                                    tax: 0,
                                    line_total: 0,
                                })
                            }
                            className="cursor-pointer bg-green-600 text-white px-1 py-1 md:px-4  mt-3 text-xs md:text-sm rounded"
                        >
                            Add Row
                        </button>
                    </div>

                    <div className="overflow-x-auto  rounded mt-2">
                        <table className="w-full text-[10px] md:text-[12px]">
                            {/* HEADER */}
                            <thead className="bg-blue-600 text-white">
                                <tr>
                                    <th className="border p-2">Product</th>
                                    <th className="border p-2">Variant</th>
                                    <th className="border p-2">Qty</th>
                                    <th className="border p-2">Cost Price</th>
                                    <th className="border p-2">Amount</th>
                                    <th className="border p-2">Discount</th>
                                    <th className="border p-2">Tax</th>
                                    <th className="border p-2">Total Amount</th>
                                    <th className="border p-2">Action</th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {fields.map((field, index) => {
                                    const item = items?.[index];
                                    const qty = Number(item?.quantity || 0);
                                    const cost = Number(item?.cost_price || 0);
                                    const discount = Number(
                                        item?.discount || 0,
                                    );
                                    const tax = Number(item?.tax || 0);
                                    const amount = qty * cost;
                                    const totalAmount = amount - discount + tax;

                                    return (
                                        <tr key={field.id}>
                                            {/* Product */}
                                            <td className="border p-2">
                                                <select
                                                    {...register(
                                                        `items.${index}.product_id`,
                                                    )}
                                                    onChange={async (e) => {
                                                        const productId =
                                                            e.target.value;
                                                        setValue(
                                                            `items.${index}.product_id`,
                                                            productId,
                                                        );
                                                        setValue(
                                                            `items.${index}.variant_id`,
                                                            "",
                                                        );

                                                        if (
                                                            productId &&
                                                            !variantsCache[
                                                                productId
                                                            ]
                                                        ) {
                                                            const res =
                                                                await dispatch(
                                                                    getProductVariantById(
                                                                        productId,
                                                                    ),
                                                                ).unwrap();
                                                            setVariantsCache(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [productId]:
                                                                        res?.variants ||
                                                                        [],
                                                                }),
                                                            );
                                                        }
                                                    }}
                                                    className="w-full border rounded p-1"
                                                >
                                                    <option value="">
                                                        Select Product
                                                    </option>
                                                    {products?.data?.map(
                                                        (product, idx) => (
                                                            <option
                                                                key={`${product.product_id}-${idx}`}
                                                                value={
                                                                    product.product_id
                                                                }
                                                            >
                                                                {
                                                                    product.product_name
                                                                }
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                            </td>

                                            {/* Variant */}
                                            <td className="border p-2">
                                                <select
                                                    {...register(
                                                        `items.${index}.variant_id`,
                                                    )}
                                                    onChange={async (e) => {
                                                        const varientId =
                                                            e.target.value;
                                                        setValue(
                                                            `items.${index}.variant_id`,
                                                            varientId,
                                                        );

                                                        const res =
                                                            await dispatch(
                                                                getSingleProductVariantByIdForSupplier(
                                                                    varientId,
                                                                ),
                                                            ).unwrap();

                                                        if (res?.status) {
                                                            setValue(
                                                                `items.${index}.cost_price`,
                                                                res?.variant
                                                                    ?.cost_price,
                                                                {
                                                                    shouldValidate: true,
                                                                    shouldDirty: true,
                                                                },
                                                            );
                                                        }
                                                    }}
                                                    className="w-full border rounded p-1"
                                                >
                                                    <option value="">
                                                        Select Variant
                                                    </option>
                                                    {(
                                                        variantsCache[
                                                            item?.product_id
                                                        ] || []
                                                    )?.map((variant, idx) => (
                                                        <option
                                                            key={`${variant.id}-${idx}`}
                                                            value={variant.id}
                                                        >
                                                            {variant.variant_name ||
                                                                [
                                                                    variant.color_name,
                                                                    variant.size_name,
                                                                ]
                                                                    .filter(Boolean)
                                                                    .join("-") ||
                                                                variant.sku}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>

                                            {/* Quantity */}
                                            <td className="border p-2">
                                                <input
                                                    type="text"
                                                    {...register(
                                                        `items.${index}.quantity`,
                                                    )}
                                                    className="w-full border rounded p-1 text-right"
                                                />
                                            </td>

                                            {/* Cost Price */}
                                            <td className="border p-2">
                                                <input
                                                    type="text"
                                                    {...register(
                                                        `items.${index}.cost_price`,
                                                    )}
                                                    className="w-full border rounded p-1 text-right"
                                                />
                                            </td>

                                            {/* Amount */}
                                            <td className="w-30 border p-2 text-right font-medium">
                                                {amount.toFixed(2)}
                                            </td>

                                            {/* Discount */}
                                            <td className="border p-2">
                                                <input
                                                    type="text"
                                                    {...register(
                                                        `items.${index}.discount`,
                                                    )}
                                                    className="w-full border rounded p-1 text-right"
                                                />
                                            </td>

                                            {/* Tax */}
                                            <td className="border p-2">
                                                <input
                                                    type="text"
                                                    {...register(
                                                        `items.${index}.tax`,
                                                    )}
                                                    className="w-full border rounded p-1 text-right"
                                                />
                                            </td>

                                            {/* Total Amount */}
                                            <td className="border p-2 w-30 font-medium text-right">
                                                {totalAmount.toFixed(2)}
                                            </td>

                                            {/* Action */}
                                            <td className="border p-2 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        remove(index)
                                                    }
                                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                                >
                                                    X
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>

                            {/* FOOTER */}
                            <tfoot>
                                <tr className="bg-gray-600 text-white font-bold">
                                    <td colSpan="2" className="p-2 text-right">
                                        Total
                                    </td>
                                    <td className="text-right pr-2">
                                        {" "}
                                        {totalQuantity || 0}
                                    </td>
                                    <td> </td>
                                    <td className="text-right pr-2">
                                        {totalCostPrice.toFixed(2) || 0}
                                    </td>
                                    <td className="text-right pr-2">
                                        {totalDiscount.toFixed(2) || 0}
                                    </td>
                                    <td className="text-right pr-2">
                                        {totalTax.toFixed(2) || 0}
                                    </td>
                                    <td className="text-right pr-1">
                                        {subTotal.toFixed(2) || 0}
                                    </td>
                                    <td></td>
                                </tr>

                                <tr>
                                    <td colSpan="9" className="p-3">
                                        <div className="w-72 ml-auto text-sm">
                                            <div className="flex justify-between">
                                                <span>Total Quantity:</span>
                                                <span>
                                                    {totalQuantity || 0}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Total Cost Price:</span>
                                                <span>
                                                    {totalCostPrice.toFixed(
                                                        2,
                                                    ) || 0}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Total Discount:</span>
                                                <span>
                                                    {totalDiscount.toFixed(2) ||
                                                        0}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Total Tax:</span>
                                                <span>
                                                    {totalTax.toFixed(2) || 0}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Shipping Cost:</span>
                                                <span>
                                                    <input
                                                        type="text"
                                                        {...register(
                                                            "shipping_cost",
                                                        )}
                                                        className="w-32 border rounded p-1 text-right"
                                                    />
                                                </span>
                                            </div>
                                            <div className="flex justify-between font-semibold">
                                                <span>Grand Total:</span>
                                                <span>
                                                    {grandTotal.toFixed(2) || 0}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <Button name="Add Purchase" />
                </div>
            </form>
        </div>
    );
};
