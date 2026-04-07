"use client";
import { makePayment } from "@/Redux/hook/orderHook";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { CreditCard, Wallet, Building, Smartphone, CheckCircle } from "lucide-react";

export const PayoutView = () => {
    const { id } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { orders } = useSelector((state) => state.order);
    const [selectedPayment, setSelectedPayment] = useState("sslcommerz");
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = async () => {
        if (!selectedPayment) {
            toast.error("Please select a payment method");
            return;
        }

        setIsProcessing(true);

        try {
            const formData = new FormData();
            formData.append("payment_method", selectedPayment);

            const res = await dispatch(
                makePayment({ id, input: formData })
            ).unwrap();

            if (selectedPayment === "COD") {
                toast.success(res?.message || "Order confirmed with Cash on Delivery");
                router.push(`/payment-success`);
            } else if (res?.redirect_url) {
                window.location.href = res.redirect_url;
            } else if (res?.client_secret) {
                // Stripe - handle separately
                toast.success("Redirecting to Stripe...");
            } else {
                toast.error("Payment URL not found");
            }
        } catch (error) {
            toast.error(error || "Payment failed");
        } finally {
            setIsProcessing(false);
        }
    };

    const paymentOptions = [
        { id: "sslcommerz", name: "SSLCOMMERZ", icon: "💳", description: "Pay securely via SSLCOMMERZ" },
        { id: "COD", name: "CASH ON DELIVERY", icon: "💵", description: "Pay when you receive" },
        { id: "stripe", name: "STRIPE", icon: "🎨", description: "Pay with Stripe" },
    ];

    const orderTotal = orders?.order?.total || 781.00;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-8">
            <div className="container mx-auto max-w-4xl px-4">
                <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 rounded-2xl p-8 text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Payment</h2>
                    <p className="mt-2 text-slate-300">
                        Home / Checkout / <span className="text-white">Payment</span>
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-lg p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                            <CreditCard className="h-6 w-6 text-slate-700" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-semibold text-slate-900">Select Payment Method</h3>
                            <p className="text-sm text-slate-500">Choose your preferred payment option</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {paymentOptions.map((option) => (
                            <label
                                key={option.id}
                                className={`relative cursor-pointer rounded-xl border-2 p-5 transition-all hover:border-slate-400 ${
                                    selectedPayment === option.id
                                        ? "border-slate-700 bg-slate-50"
                                        : "border-slate-200"
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value={option.id}
                                    checked={selectedPayment === option.id}
                                    onChange={() => setSelectedPayment(option.id)}
                                    className="sr-only"
                                />
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl">{option.icon}</span>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">{option.name}</h4>
                                        <p className="text-sm text-slate-500">{option.description}</p>
                                    </div>
                                    {selectedPayment === option.id && (
                                        <CheckCircle className="ml-auto h-6 w-6 text-slate-700" />
                                    )}
                                </div>
                            </label>
                        ))}
                    </div>

                    <div className="mt-8 rounded-xl bg-slate-50 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Order Total</p>
                                <p className="text-3xl font-bold text-slate-900">${orderTotal.toFixed(2)}</p>
                            </div>
                            <div className="flex gap-2">
                                <div className="h-10 w-16 rounded border border-slate-200 bg-white px-2 flex items-center justify-center text-xs text-slate-500">VISA</div>
                                <div className="h-10 w-16 rounded border border-slate-200 bg-white px-2 flex items-center justify-center text-xs text-slate-500">MC</div>
                                <div className="h-10 w-16 rounded border border-slate-200 bg-white px-2 flex items-center justify-center text-xs text-slate-500">AMEX</div>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => handlePayment()}
                        disabled={!selectedPayment || isProcessing}
                        className="mt-6 w-full rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isProcessing ? (
                            <>
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                Processing...
                            </>
                        ) : selectedPayment === "COD" ? (
                            `Confirm Order - ${orderTotal.toFixed(2)}`
                        ) : (
                            `Pay $${orderTotal.toFixed(2)}`
                        )}
                    </button>

                    <p className="mt-4 text-center text-sm text-slate-500">
                        🔒 Your payment information is secure and encrypted
                    </p>
                </div>
            </div>
        </div>
    );
};
