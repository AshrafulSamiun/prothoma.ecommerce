"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { cancelOrder, getAllOrders } from "@/Redux/hook/orderHook";
import { EyeIcon, FileTextIcon, PencilIcon, XCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const paymentStatusClasses = {
    Paid: "bg-green-100 text-green-700",
    Unpaid: "bg-red-100 text-red-700",
    COD: "bg-amber-100 text-amber-700",
};

const orderStatusClasses = {
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-sky-100 text-sky-700",
    Shipped: "bg-indigo-100 text-indigo-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
};

const Badge = ({ label, classes }) => (
    <span className={`rounded-full px-2.5 py-1 text-[11px]  ${classes}`}>
        {label}
    </span>
);

export default function Page() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((state) => state.order);

    useEffect(() => {
        dispatch(getAllOrders());
    }, [dispatch]);

    const orderRows = orders?.orders || [];

    const handleCancel = async (id) => {
        try {
            const res = await dispatch(cancelOrder(id)).unwrap();

            if (res?.success) {
                toast.success(res.message || "Order cancelled successfully.");
                dispatch(getAllOrders());
            }
        } catch (error) {
            toast.error(
                error?.message ||
                    error?.data?.message ||
                    "Failed to cancel order.",
            );
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Orders"
                mainValue="Home / Dashboard / Orders"
            />

            <div className="rounded-xl bg-white p-2 shadow-sm md:p-2">
                <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-xl  text-slate-800 md:text-2xl">
                            Orders List
                        </h2>
                        <p className="text-xs text-slate-500">
                            Standard admin view for customer, payment, delivery,
                            and item summary.
                        </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                        Total Orders:{" "}
                        <span className="">{orderRows.length}</span>
                    </div>
                </div>

                <div className="-mx-4 overflow-x-auto pb-2 md:mx-0">
                    <div className="min-w-full px-4 md:px-0">
                        <table className="min-w-[1300px] w-full">
                            <thead className="border-b border-slate-200 bg-blue-600 text-white">
                                <tr className="text-center text-xs   tracking-wide">
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Order ID
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Order Date & Time
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Customer Name
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Customer Phone / Email
                                    </th>
                                    <th className="px-1 py-3 text-right text-xs   tracking-wide">
                                        Total Amount
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Payment Status
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Order Status
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Delivery Method
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Payment Method
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Item Count
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Items Preview
                                    </th>
                                    <th className="px-1 py-3 text-center text-xs   tracking-wide">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {orderRows.length > 0 ? (
                                    orderRows.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="border-b border-slate-200 align-top"
                                        >
                                            <td className="px-1 py-1 text-xs">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        router.push(
                                                            `/admin/orders/${order.id}`,
                                                        )
                                                    }
                                                    className=" text-blue-600 hover:text-blue-700 hover:underline"
                                                >
                                                    {order.order_id}
                                                </button>
                                            </td>
                                            <td className="px-1 py-1 text-xs text-slate-700">
                                                <div>
                                                    {order.order_date || "-"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {order.order_time || "-"}
                                                </div>
                                            </td>
                                            <td className="px-1 py-1 text-xs text-slate-700">
                                                {order.customer_name || "-"}
                                            </td>
                                            <td className="px-1 py-1 text-xs text-slate-700">
                                                <div>
                                                    {order.customer_phone ||
                                                        "-"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {order.customer_email ||
                                                        "-"}
                                                </div>
                                            </td>
                                            <td className="px-1 py-1 text-right text-xs  text-slate-800">
                                                {Number(
                                                    order.total_amount || 0,
                                                ).toFixed(2)}
                                            </td>
                                            <td className="px-1 py-1 text-center">
                                                <Badge
                                                    label={
                                                        order.payment_status ||
                                                        "Unpaid"
                                                    }
                                                    classes={
                                                        paymentStatusClasses[
                                                            order.payment_status
                                                        ] ||
                                                        "bg-slate-100 text-slate-700"
                                                    }
                                                />
                                            </td>
                                            <td className="px-1 py-1 text-center">
                                                <Badge
                                                    label={
                                                        order.order_status ||
                                                        "Pending"
                                                    }
                                                    classes={
                                                        orderStatusClasses[
                                                            order.order_status
                                                        ] ||
                                                        "bg-slate-100 text-slate-700"
                                                    }
                                                />
                                            </td>
                                            <td className="px-1 py-1 text-center text-xs text-slate-700">
                                                {order.delivery_method || "-"}
                                            </td>
                                            <td className="px-1 py-1 text-center text-xs text-slate-700">
                                                {order.payment_method || "-"}
                                            </td>
                                            <td className="px-1 py-1 text-center text-xs font-medium text-slate-700">
                                                {order.item_count || 0} items
                                            </td>
                                            <td className="px-1 py-1 text-xs text-slate-600">
                                                {order.items_preview?.length
                                                    ? order.items_preview.join(
                                                          ", ",
                                                      )
                                                    : "-"}
                                            </td>
                                            <td className="px-1 py-1">
                                                <div className="flex flex-wrap items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.push(
                                                                `/admin/orders/${order.id}`,
                                                            )
                                                        }
                                                        className="flex h-5 md:h-6 md:w-6 w-5 items-center justify-center rounded bg-sky-500 text-white"
                                                        title="View order"
                                                    >
                                                        <EyeIcon size={15} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.push(
                                                                `/admin/orders/${order.id}/edit`,
                                                            )
                                                        }
                                                        className="flex h-5 md:h-6 md:w-6 w-5 items-center justify-center rounded bg-blue-600 text-white"
                                                        title="Edit order"
                                                    >
                                                        <PencilIcon size={15} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.push(
                                                                `/admin/orders/${order.id}?mode=invoice`,
                                                            )
                                                        }
                                                        className="flex h-5 md:h-6 md:w-6 w-5 items-center justify-center rounded bg-emerald-600 text-white"
                                                        title="Invoice"
                                                    >
                                                        <FileTextIcon
                                                            size={15}
                                                        />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            order.order_status ===
                                                                "Cancelled" ||
                                                            order.order_status ===
                                                                "Delivered"
                                                        }
                                                        onClick={() =>
                                                            handleCancel(
                                                                order.id,
                                                            )
                                                        }
                                                        className="flex h-5 md:h-6 md:w-6 w-5 items-center justify-center rounded bg-red-500 text-white disabled:cursor-not-allowed disabled:bg-slate-300"
                                                        title="Cancel order"
                                                    >
                                                        <XCircleIcon
                                                            size={15}
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="12"
                                            className="px-3 py-10 text-center text-xs text-slate-500"
                                        >
                                            {loading
                                                ? "Loading orders..."
                                                : "No orders found."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
