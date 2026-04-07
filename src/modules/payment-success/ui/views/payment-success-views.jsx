"use client";
import { CircleCheckBigIcon, Package, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export const PaymentSuccessViews = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-6 px-4">
            <div className="container mx-auto max-w-xl">
                <motion.div
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="flex justify-center"
                >
                    <CircleCheckBigIcon className="size-16 text-white bg-green-500 rounded-full p-3 shadow-lg shadow-green-200" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="text-center mt-4"
                >
                    <h3 className="text-2xl font-bold text-slate-900">
                        Payment Successful!
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                        Thank you for your order
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Order Details</h4>
                    
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between py-1 border-b border-slate-100">
                            <span className="text-slate-500">Order ID</span>
                            <span className="font-medium text-slate-900">#ORD-001234</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-slate-100">
                            <span className="text-slate-500">Amount</span>
                            <span className="font-bold text-green-600">$781.00</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <span className="text-slate-500">Delivery</span>
                            <span className="font-medium text-slate-900">5-7 Days</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="mt-3 rounded-lg bg-blue-50 border border-blue-100 p-3"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100">
                            <Package className="h-3 w-3 text-blue-600" />
                        </div>
                        <p className="text-xs text-blue-700">
                            Order being processed. Delivery team will contact you.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                    className="mt-4 flex gap-3"
                >
                    <button
                        onClick={() => router.push('/shop')}
                        className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        <ShoppingBag className="h-4 w-4" />
                        Continue
                    </button>
                    <button
                        onClick={() => router.push('/orders')}
                        className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-slate-900 py-2 text-sm font-medium text-white"
                    >
                        <Package className="h-4 w-4" />
                        Track
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
};
