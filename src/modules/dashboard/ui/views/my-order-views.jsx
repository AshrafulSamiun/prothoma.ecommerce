"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { getUserOrders } from "@/Redux/hook/orderHook";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Image from "next/image";
import { Package, Eye, X } from "lucide-react";
import Link from "next/link";

export const MyOrderViews = () => {
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((state) => state.order);

    useEffect(() => {
        dispatch(getUserOrders());
    }, [dispatch]);

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { bg: "bg-yellow-100 text-yellow-800", label: "Pending" },
            confirmed: { bg: "bg-blue-100 text-blue-800", label: "Confirmed" },
            processing: {
                bg: "bg-purple-100 text-purple-800",
                label: "Processing",
            },
            shipped: { bg: "bg-indigo-100 text-indigo-800", label: "Shipped" },
            delivered: {
                bg: "bg-green-100 text-green-800",
                label: "Delivered",
            },
            cancelled: { bg: "bg-red-100 text-red-800", label: "Cancelled" },
        };
        const config =
            statusConfig[status?.toLowerCase()] || statusConfig.pending;
        return (
            <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg}`}
            >
                {config.label}
            </span>
        );
    };

    return (
        <div>
            <Breadcrumb
                firstValue="My Orders"
                mainValue="Home / Dashboard / My Orders"
            />

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-900">
                        My Orders
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        View and manage your orders
                    </p>
                </div>

                {loading ? (
                    <div className="p-8 text-center">
                        <div className="animate-spin h-8 w-8 border-4 border-slate-200 border-t-slate-600 rounded-full mx-auto"></div>
                        <p className="mt-2 text-slate-500">Loading orders...</p>
                    </div>
                ) : orders?.orders?.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Order ID
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Products
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Total
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {orders.orders.map((order) => (
                                    <tr
                                        key={order.order_id}
                                        className="hover:bg-slate-50"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-slate-900">
                                                #{order.order_id}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex -space-x-2">
                                                    {order.items
                                                        ?.slice(0, 3)
                                                        .map((item, idx) => {
                                                            const primaryImage =
                                                                item.item_images?.find(
                                                                    (img) =>
                                                                        img.is_primary,
                                                                ) ||
                                                                item
                                                                    .item_images?.[0];
                                                            return (
                                                                <div
                                                                    key={idx}
                                                                    className="relative w-10 h-10 rounded-lg overflow-hidden border-2 border-white"
                                                                >
                                                                    <Image
                                                                        src={
                                                                            primaryImage?.image ||
                                                                            "/placeholder.jpg"
                                                                        }
                                                                        alt={
                                                                            item.product_name
                                                                        }
                                                                        fill
                                                                        className="object-cover"
                                                                    />
                                                                </div>
                                                            );
                                                        })}
                                                </div>
                                                {order.items?.length > 3 && (
                                                    <span className="text-xs text-slate-500">
                                                        +
                                                        {order.items.length - 3}{" "}
                                                        more
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-semibold text-slate-900">
                                                ${order.total_amount}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(order.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-slate-500">
                                                {order.order_date}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/dashboard/order-details/${order.order_id}`}
                                                    className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <Package className="h-16 w-16 text-slate-300 mx-auto" />
                        <h3 className="mt-4 text-lg font-medium text-slate-900">
                            No orders yet
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            You haven&apos;t placed any orders yet.
                        </p>
                        <Link
                            href="/shop"
                            className="mt-4 inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800"
                        >
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};
