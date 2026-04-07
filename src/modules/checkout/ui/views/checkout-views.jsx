"use client";
import { PlusCircleIcon, MapPin, CreditCard, Truck, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { ShippingAddressAdd } from "../components/address-add-model";
import { useDispatch, useSelector } from "react-redux";
import { getAllCart } from "@/Redux/hook/addToCartHook";
import { getAllProductVariant } from "@/modules/product/server/Hooks/varient-hook";
import Image from "next/image";
import {
    getBillingAddress,
    getShippingAddress,
} from "@/Redux/hook/addressHook";
import { useRouter } from "next/navigation";
import { addOrder } from "@/Redux/hook/orderHook";
import { toast } from "sonner";

export const CheckoutViews = () => {
    const router = useRouter();
    const [selectShipingAddess, setSelectShippingAddress] = useState(null);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [isShippingAddressOpen, setIsShippingAddressOpen] = useState(false);
    const [isBillingAddressOpen, setIsBillingAddressOpen] = useState(false);
    const [sameAsShipping, setSameAsShipping] = useState(true);
    const [selectedDelivery, setSelectedDelivery] = useState(0);
    const [couponCode, setCouponCode] = useState("");
    const dispatch = useDispatch();
    const { carts } = useSelector((state) => state.cart);
    const { variants } = useSelector((state) => state.variant);
    const { shippingAddress, billingAddress } = useSelector(
        (state) => state.address
    );

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        dispatch(getAllCart());
        dispatch(getAllProductVariant());
        dispatch(getBillingAddress(userId));
        dispatch(getShippingAddress(userId));
    }, [dispatch]);

    const calculateGrandTotal = () => {
        if (!carts?.cart?.items || !variants?.variants) return 0;

        return carts.cart.items.reduce((total, item) => {
            const variant = variants.variants.find(
                (v) => Number(v.id) === Number(item.variant_id)
            );
            const price = Number(variant?.price) || 0;
            const quantity = Number(item?.quantity) || 0;
            return total + price * quantity;
        }, 0);
    };

    const calculateShipping = () => {
        return selectedDelivery === 0 ? 0 : 9.99;
    };

    const calculateTax = () => {
        return calculateGrandTotal() * 0.08;
    };

    const grandTotal = calculateGrandTotal() + calculateShipping() + calculateTax();

    const deliveryOptions = [
        { name: "Standard Delivery", description: "Approx 5 to 7 Days", price: 0 },
        { name: "Express Delivery", description: "Delivered within 24 Hours", price: 9.99 },
    ];

    const placeOrder = async () => {
        const fromData = new FormData();
        fromData.append("billing_address_id", sameAsShipping ? selectShipingAddess : selectedAddress);
        fromData.append("shipping_address_id", selectShipingAddess);

        try {
            const res = await dispatch(addOrder(fromData)).unwrap();
            toast.success(res?.message);
            router.push(`/checkout/payment/${res?.order?.id}`);
        } catch (error) {
            toast.error("Failed to place order");
        }
    };

    const isCheckoutReady = selectShipingAddess && (sameAsShipping || selectedAddress);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 py-12 text-center">
                <h2 className="text-4xl font-bold text-white">Checkout</h2>
                <p className="mt-2 text-slate-300">
                    Home / <span className="text-white">Checkout</span>
                </p>
            </div>

            <div className="container mx-auto -mt-6 px-4 pb-12">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                                    <MapPin className="h-5 w-5 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900">Shipping Address</h3>
                                    <p className="text-sm text-slate-500">Where should we deliver your order?</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {shippingAddress?.map((item) => (
                                    <label
                                        key={item.id}
                                        className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all hover:border-orange-300 ${
                                            selectShipingAddess === item.id
                                                ? "border-orange-500 bg-orange-50"
                                                : "border-slate-200"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="shippingAddress"
                                            value={item.id}
                                            checked={selectShipingAddess === item.id}
                                            onChange={() => setSelectShippingAddress(item.id)}
                                            className="sr-only"
                                        />
                                        <div className="flex items-start gap-3">
                                            {selectShipingAddess === item.id && (
                                                <CheckCircle className="h-5 w-5 text-orange-500" />
                                            )}
                                            <div>
                                                <h4 className="font-semibold text-slate-900">{item?.full_name}</h4>
                                                <p className="mt-1 text-sm text-slate-600">
                                                    {item?.address_line1} {item?.address_line2}
                                                </p>
                                                <p className="text-sm text-slate-600">
                                                    {item?.postal_code} • {item?.phone}
                                                </p>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>

                            <button
                                onClick={() => setIsShippingAddressOpen(true)}
                                className="mt-4 flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600"
                            >
                                <PlusCircleIcon className="h-5 w-5" />
                                Add New Address
                            </button>

                            {isShippingAddressOpen && (
                                <ShippingAddressAdd
                                    setIsShippingAddressOpen={setIsShippingAddressOpen}
                                    isShippingAddressOpen={isShippingAddressOpen}
                                    type="Shipping Address"
                                />
                            )}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                                    <CreditCard className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900">Billing Address</h3>
                                    <p className="text-sm text-slate-500">How should we bill your order?</p>
                                </div>
                            </div>

                            <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
                                <input
                                    type="checkbox"
                                    checked={sameAsShipping}
                                    onChange={(e) => setSameAsShipping(e.target.checked)}
                                    className="h-5 w-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                                />
                                <span className="font-medium text-slate-700">Same as shipping address</span>
                            </label>

                            {!sameAsShipping && (
                                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {billingAddress?.map((item) => (
                                        <label
                                            key={item.id}
                                            className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all hover:border-blue-300 ${
                                                selectedAddress === item.id
                                                    ? "border-blue-500 bg-blue-50"
                                                    : "border-slate-200"
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="billingAddress"
                                                value={item.id}
                                                checked={selectedAddress === item.id}
                                                onChange={() => setSelectedAddress(item.id)}
                                                className="sr-only"
                                            />
                                            <div className="flex items-start gap-3">
                                                {selectedAddress === item.id && (
                                                    <CheckCircle className="h-5 w-5 text-blue-500" />
                                                )}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900">{item?.full_name}</h4>
                                                    <p className="mt-1 text-sm text-slate-600">
                                                        {item?.address_line1} {item?.address_line2}
                                                    </p>
                                                    <p className="text-sm text-slate-600">
                                                        {item?.postal_code} • {item?.phone}
                                                    </p>
                                                </div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            )}

                            {!sameAsShipping && (
                                <button
                                    onClick={() => setIsBillingAddressOpen(true)}
                                    className="mt-4 flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <PlusCircleIcon className="h-5 w-5" />
                                    Add New Address
                                </button>
                            )}

                            {isBillingAddressOpen && (
                                <ShippingAddressAdd
                                    setIsShippingAddressOpen={setIsBillingAddressOpen}
                                    isShippingAddressOpen={isBillingAddressOpen}
                                    type="Billing Address"
                                />
                            )}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                                    <Truck className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900">Delivery Method</h3>
                                    <p className="text-sm text-slate-500">Choose your preferred delivery option</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {deliveryOptions.map((option, index) => (
                                    <label
                                        key={index}
                                        className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition-all hover:border-green-300 ${
                                            selectedDelivery === index
                                                ? "border-green-500 bg-green-50"
                                                : "border-slate-200"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="radio"
                                                name="delivery"
                                                checked={selectedDelivery === index}
                                                onChange={() => setSelectedDelivery(index)}
                                                className="h-5 w-5 accent-green-600"
                                            />
                                            <div>
                                                <h4 className="font-semibold text-slate-900">{option.name}</h4>
                                                <p className="text-sm text-slate-500">{option.description}</p>
                                            </div>
                                        </div>
                                        <span className={`font-semibold ${option.price === 0 ? "text-green-600" : "text-slate-900"}`}>
                                            {option.price === 0 ? "Free" : `$${option.price.toFixed(2)}`}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                            <h3 className="text-xl font-semibold text-slate-900">Order Summary</h3>
                            <p className="mt-1 text-sm text-slate-500">Review your items before placing order</p>

                            <div className="mt-6 max-h-[300px] space-y-4 overflow-y-auto pr-2">
                                {carts?.cart?.items?.length > 0 ? (
                                    carts.cart.items.map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 rounded-xl bg-slate-50 p-3">
                                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                                                <Image
                                                    src={item?.product_images?.[0]?.product_image || "/placeholder.jpg"}
                                                    fill
                                                    alt={item?.product_name}
                                                    className="object-cover"
                                                />
                                                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                                                    {item?.quantity}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="truncate font-medium text-slate-900">{item?.product_name}</h4>
                                                <p className="text-sm text-slate-500">${item?.price} x {item?.quantity}</p>
                                            </div>
                                            <p className="font-semibold text-slate-900">
                                                ${(Number(item?.price) * Number(item?.quantity)).toFixed(2)}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-slate-500">Your cart is empty</p>
                                )}
                            </div>

                            <div className="mt-6">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        placeholder="Coupon code"
                                        className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                                    />
                                    <button className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Subtotal</span>
                                    <span className="font-medium text-slate-900">${grandTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Shipping</span>
                                    <span className="font-medium text-slate-900">
                                        {calculateShipping() === 0 ? "Free" : `$${calculateShipping().toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Tax (8%)</span>
                                    <span className="font-medium text-slate-900">${calculateTax().toFixed(2)}</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                                    <span className="text-lg font-semibold text-slate-900">Total</span>
                                    <span className="text-xl font-bold text-orange-600">${grandTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                disabled={!isCheckoutReady}
                                onClick={() => placeOrder()}
                                className="mt-6 w-full rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Place Order
                            </button>

                            {!isCheckoutReady && (
                                <p className="mt-3 text-center text-sm text-slate-500">
                                    Please select a shipping address to continue
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
