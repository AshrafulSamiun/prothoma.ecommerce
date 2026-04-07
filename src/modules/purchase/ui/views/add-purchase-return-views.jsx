"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { getAllPurchase } from "@/Redux/hook/purchaseHook";
import {
    addPurchaseReturn,
    getPurchaseItemsForReturn,
} from "@/Redux/hook/purchaseReturnHook";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const getToday = () => new Date().toISOString().split("T")[0];

export const AddPurchaseReturnViews = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { purchases } = useSelector((state) => state.purchase);
    const { purchaseItems, isLoading } = useSelector(
        (state) => state.purchaseReturn,
    );

    const {
        register,
        handleSubmit,
        control,
        reset,
        setValue,
        getValues,
    } = useForm({
        defaultValues: {
            purchase_id: "",
            supplier_id: "",
            return_date: getToday(),
            total_amount: 0,
            reason: "",
            note: "",
            items: [],
        },
    });

    const selectedPurchaseId = useWatch({ control, name: "purchase_id" });
    const items = useWatch({ control, name: "items" }) || [];

    const purchaseOptions =
        purchases?.data?.filter((purchase) => purchase.status === "received") ||
        [];

    const selectedPurchase = purchaseItems?.data?.purchase;

    useEffect(() => {
        dispatch(getAllPurchase());
    }, [dispatch]);

    useEffect(() => {
        if (selectedPurchaseId) {
            dispatch(getPurchaseItemsForReturn(selectedPurchaseId));
            return;
        }

        reset({
            purchase_id: "",
            supplier_id: "",
            return_date: getToday(),
            total_amount: 0,
            reason: "",
            note: "",
            items: [],
        });
    }, [dispatch, reset, selectedPurchaseId]);

    useEffect(() => {
        if (!purchaseItems?.data) {
            return;
        }

        const currentValues = getValues();

        reset({
            purchase_id: String(purchaseItems.data.purchase.id),
            supplier_id: String(purchaseItems.data.purchase.supplier_id),
            return_date: currentValues.return_date || getToday(),
            total_amount: 0,
            reason: currentValues.reason || "",
            note: currentValues.note || "",
            items:
                purchaseItems.data.items?.map((item) => ({
                    product_id: item.product_id,
                    variant_id: item.variant_id,
                    product_name: item.product_name,
                    variant_name: item.variant_name,
                    purchased_qty: Number(item.purchased_qty || 0),
                    returned_qty: Number(item.returned_qty || 0),
                    remaining_qty: Number(item.remaining_qty || 0),
                    quantity: "",
                    rate: Number(item.rate || 0),
                    amount: 0,
                })) || [],
        });
    }, [getValues, purchaseItems, reset]);

    useEffect(() => {
        const totalAmount = items.reduce((sum, item, index) => {
            const quantity = Number(item?.quantity || 0);
            const rate = Number(item?.rate || 0);
            const amount = quantity > 0 ? quantity * rate : 0;

            if (Number(item?.amount || 0) !== amount) {
                setValue(`items.${index}.amount`, amount);
            }

            return sum + amount;
        }, 0);

        setValue("total_amount", totalAmount);
    }, [items, setValue]);

    const totalAmount = items.reduce(
        (sum, item) => sum + Number(item?.amount || 0),
        0,
    );

    const onSubmit = async (data) => {
        const normalizedItems = (data.items || [])
            .map((item) => {
                const quantity = Number(item.quantity || 0);
                const rate = Number(item.rate || 0);

                return {
                    product_id: Number(item.product_id),
                    variant_id: Number(item.variant_id),
                    remaining_qty: Number(item.remaining_qty || 0),
                    quantity,
                    rate,
                    amount: quantity * rate,
                };
            })
            .filter((item) => item.quantity > 0);

        if (!data.purchase_id) {
            toast.error("Please select a purchase invoice.");
            return;
        }

        if (!normalizedItems.length) {
            toast.error("Please enter at least one return quantity.");
            return;
        }

        const invalidItem = normalizedItems.find(
            (item) => item.quantity > item.remaining_qty,
        );

        if (invalidItem) {
            toast.error("Return quantity exceeds available quantity.");
            return;
        }

        const payload = {
            purchase_id: Number(data.purchase_id),
            supplier_id: Number(data.supplier_id),
            return_date: data.return_date,
            total_amount: normalizedItems.reduce(
                (sum, item) => sum + item.amount,
                0,
            ),
            reason: data.reason,
            note: data.note,
            items: normalizedItems.map(
                ({ product_id, variant_id, quantity, rate, amount }) => ({
                    product_id,
                    variant_id,
                    quantity,
                    rate,
                    amount,
                }),
            ),
        };

        const res = await dispatch(addPurchaseReturn(payload)).unwrap();

        if (res?.success) {
            toast.success("Purchase return created successfully.");
            router.push("/admin/purchase/return");
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Purchase Return"
                mainValue="Home / Dashboard / Purchase / Purchase Return"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="w-full mx-auto bg-white shadow rounded p-8">
                    <h2 className="text-2xl text-center uppercase font-semibold text-gray-800 mb-6">
                        Add Purchase Return
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="w-full">
                            <label className="block mb-1 text-gray-700 font-medium">
                                Purchase Invoice
                            </label>
                            <select
                                {...register("purchase_id")}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            >
                                <option value="">Select purchase invoice</option>
                                {purchaseOptions.map((purchase) => (
                                    <option key={purchase.id} value={purchase.id}>
                                        {purchase.reference_no} -{" "}
                                        {purchase.purchase_date}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="w-full">
                            <label className="block mb-1 text-gray-700 font-medium">
                                Supplier
                            </label>
                            <input
                                type="text"
                                value={selectedPurchase?.supplier_name || ""}
                                readOnly
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-gray-50"
                            />
                            <input type="hidden" {...register("supplier_id")} />
                        </div>

                        <div className="w-full">
                            <label className="block mb-1 text-gray-700 font-medium">
                                Return Date
                            </label>
                            <input
                                type="date"
                                {...register("return_date")}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            />
                        </div>

                        <div className="w-full">
                            <label className="block mb-1 text-gray-700 font-medium">
                                Reason
                            </label>
                            <input
                                type="text"
                                {...register("reason")}
                                placeholder="Damaged product / wrong product / quality issue"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <label className="block mb-1 text-gray-700 font-medium">
                            Note
                        </label>
                        <textarea
                            {...register("note")}
                            placeholder="Additional return notes"
                            className="border border-gray-300 w-full rounded px-3 py-2 focus:outline-none"
                        />
                    </div>

                    <div className="overflow-x-auto rounded mt-6">
                        <table className="w-full text-[10px] md:text-[12px]">
                            <thead className="bg-blue-600 text-white">
                                <tr>
                                    <th className="border p-2">Product</th>
                                    <th className="border p-2">Variant</th>
                                    <th className="border p-2">Purchased Qty</th>
                                    <th className="border p-2">Returned Qty</th>
                                    <th className="border p-2">Remaining Qty</th>
                                    <th className="border p-2">Return Qty</th>
                                    <th className="border p-2">Rate</th>
                                    <th className="border p-2">Amount</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.length > 0 ? (
                                    items.map((item, index) => {
                                        const quantity = Number(
                                            item?.quantity || 0,
                                        );
                                        const amount =
                                            quantity * Number(item?.rate || 0);
                                        const exceedsRemaining =
                                            quantity >
                                            Number(item?.remaining_qty || 0);

                                        return (
                                            <tr key={`${item.variant_id}-${index}`}>
                                                <td className="border p-2">
                                                    {item.product_name}
                                                    <input
                                                        type="hidden"
                                                        {...register(
                                                            `items.${index}.product_id`,
                                                        )}
                                                    />
                                                </td>
                                                <td className="border p-2">
                                                    {item.variant_name}
                                                    <input
                                                        type="hidden"
                                                        {...register(
                                                            `items.${index}.variant_id`,
                                                        )}
                                                    />
                                                </td>
                                                <td className="border p-2 text-right">
                                                    {Number(
                                                        item.purchased_qty || 0,
                                                    ).toFixed(2)}
                                                </td>
                                                <td className="border p-2 text-right">
                                                    {Number(
                                                        item.returned_qty || 0,
                                                    ).toFixed(2)}
                                                </td>
                                                <td className="border p-2 text-right">
                                                    {Number(
                                                        item.remaining_qty || 0,
                                                    ).toFixed(2)}
                                                </td>
                                                <td className="border p-2">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        {...register(
                                                            `items.${index}.quantity`,
                                                        )}
                                                        className={`w-full border rounded p-1 text-right ${
                                                            exceedsRemaining
                                                                ? "border-red-500"
                                                                : "border-gray-300"
                                                        }`}
                                                    />
                                                    <input
                                                        type="hidden"
                                                        {...register(
                                                            `items.${index}.remaining_qty`,
                                                        )}
                                                    />
                                                    {exceedsRemaining && (
                                                        <p className="text-red-500 text-[10px] mt-1">
                                                            Exceeds remaining qty
                                                        </p>
                                                    )}
                                                </td>
                                                <td className="border p-2 text-right">
                                                    {Number(
                                                        item.rate || 0,
                                                    ).toFixed(2)}
                                                    <input
                                                        type="hidden"
                                                        {...register(
                                                            `items.${index}.rate`,
                                                        )}
                                                    />
                                                </td>
                                                <td className="border p-2 text-right font-medium">
                                                    {amount.toFixed(2)}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="8"
                                            className="border p-4 text-center text-gray-500"
                                        >
                                            {selectedPurchaseId
                                                ? isLoading
                                                    ? "Loading purchase items..."
                                                    : "No returnable items found for this purchase."
                                                : "Select a purchase invoice to load items."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                            <tfoot>
                                <tr className="bg-gray-600 text-white font-bold">
                                    <td colSpan="7" className="p-2 text-right">
                                        Total Return Amount
                                    </td>
                                    <td className="text-right pr-2">
                                        {totalAmount.toFixed(2)}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div className="w-72 ml-auto mt-4 text-sm">
                        <div className="flex justify-between font-semibold">
                            <span>Total Return:</span>
                            <span>{totalAmount.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Button name="Save Purchase Return" />
                    </div>
                </div>
            </form>
        </div>
    );
};
