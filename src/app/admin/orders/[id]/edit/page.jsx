"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { getSingleOrder, updateOrder } from "@/Redux/hook/orderHook";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export default function Page() {
    const { id } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { currentOrder, loading } = useSelector((state) => state.order);

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            status: "pending",
            payment_status: "Unpaid",
            payment_method: "COD",
        },
    });

    const order = currentOrder?.order;

    useEffect(() => {
        dispatch(getSingleOrder(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (!order?.id) {
            return;
        }

        reset({
            status: (order.order_status || "Pending").toLowerCase(),
            payment_status: order.payment_status || "Unpaid",
            payment_method: order.payment_method || "COD",
        });
    }, [order, reset]);

    const onSubmit = async (data) => {
        try {
            const res = await dispatch(
                updateOrder({
                    id,
                    input: {
                        status: data.status,
                        payment_status: data.payment_status,
                        payment_method: data.payment_method,
                    },
                }),
            ).unwrap();

            if (res?.success) {
                toast.success(res.message || "Order updated successfully.");
                router.push(`/admin/orders/${id}`);
            }
        } catch (error) {
            toast.error(error?.message || error?.data?.message || "Failed to update order.");
        }
    };

    return (
        <div>
            <Breadcrumb firstValue="Orders" mainValue="Home / Dashboard / Orders / Edit Order" />

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="rounded-xl bg-white p-4 shadow-sm md:p-6">
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-slate-800 md:text-2xl">
                            Edit Order
                        </h2>
                        <p className="text-sm text-slate-500">
                            {order?.order_id || "Loading order..."}
                        </p>
                    </div>

                    {loading && !order ? (
                        <div className="py-12 text-center text-sm text-slate-500">
                            Loading order...
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Order Status
                                </label>
                                <select
                                    {...register("status")}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="processing">Processing</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Payment Status
                                </label>
                                <select
                                    {...register("payment_status")}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                >
                                    <option value="Paid">Paid</option>
                                    <option value="Unpaid">Unpaid</option>
                                    <option value="COD">COD</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Payment Method
                                </label>
                                <input
                                    type="text"
                                    {...register("payment_method")}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Delivery Method
                                </label>
                                <input
                                    type="text"
                                    readOnly
                                    value={order?.delivery_method || "-"}
                                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                                />
                            </div>
                        </div>
                    )}

                    <div className="mt-6">
                        <Button name="Update Order" />
                    </div>
                </div>
            </form>
        </div>
    );
}
