"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { getSingleOrder } from "@/Redux/hook/orderHook";
import { ArrowLeftIcon, PrinterIcon } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Page() {
    const { id } = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const dispatch = useDispatch();
    const { currentOrder, loading } = useSelector((state) => state.order);

    const order = currentOrder?.order;
    const mode = searchParams.get("mode");

    useEffect(() => {
        dispatch(getSingleOrder(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (mode === "invoice" && order?.id) {
            const timer = setTimeout(() => window.print(), 300);
            return () => clearTimeout(timer);
        }
    }, [mode, order?.id]);

    return (
        <div>
            <Breadcrumb firstValue="Orders" mainValue="Home / Dashboard / Orders / Details" />

            <div className="rounded-xl bg-white p-4 shadow-sm md:p-6">
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-slate-800 md:text-2xl">
                            Order Details
                        </h2>
                        <p className="text-sm text-slate-500">
                            {order?.order_id || "Loading order..."}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => router.push("/admin/orders")}
                            className="inline-flex items-center gap-2 rounded bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
                        >
                            <ArrowLeftIcon size={16} />
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            <PrinterIcon size={16} />
                            Print Invoice
                        </button>
                    </div>
                </div>

                {loading && !order ? (
                    <div className="py-12 text-center text-sm text-slate-500">
                        Loading order details...
                    </div>
                ) : order ? (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Order Summary
                                </p>
                                <div className="mt-3 space-y-2 text-sm text-slate-700">
                                    <p>Order ID: {order.order_id}</p>
                                    <p>Date: {order.order_date || "-"}</p>
                                    <p>Time: {order.order_time || "-"}</p>
                                    <p>Status: {order.order_status || "-"}</p>
                                </div>
                            </div>
                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Customer
                                </p>
                                <div className="mt-3 space-y-2 text-sm text-slate-700">
                                    <p>Name: {order.customer_name || "-"}</p>
                                    <p>Phone: {order.customer_phone || "-"}</p>
                                    <p>Email: {order.customer_email || "-"}</p>
                                </div>
                            </div>
                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Payment & Delivery
                                </p>
                                <div className="mt-3 space-y-2 text-sm text-slate-700">
                                    <p>Payment Status: {order.payment_status || "-"}</p>
                                    <p>Payment Method: {order.payment_method || "-"}</p>
                                    <p>Delivery: {order.delivery_method || "-"}</p>
                                    <p>Total Amount: {Number(order.total_amount || 0).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-lg border border-slate-200">
                            <div className="border-b border-slate-200 px-4 py-3">
                                <h3 className="text-sm font-semibold text-slate-800">
                                    Order Items
                                </h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                                Product
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                                                Qty
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                                                Rate
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                                                Line Total
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {order.items?.map((item) => (
                                            <tr key={item.id} className="border-t border-slate-200">
                                                <td className="px-4 py-3 text-sm text-slate-700">
                                                    {item.product_name || "-"}
                                                </td>
                                                <td className="px-4 py-3 text-right text-sm text-slate-700">
                                                    {item.quantity}
                                                </td>
                                                <td className="px-4 py-3 text-right text-sm text-slate-700">
                                                    {Number(item.price || 0).toFixed(2)}
                                                </td>
                                                <td className="px-4 py-3 text-right text-sm font-medium text-slate-800">
                                                    {Number(item.line_total || 0).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="py-12 text-center text-sm text-slate-500">
                        Order not found.
                    </div>
                )}
            </div>
        </div>
    );
}
