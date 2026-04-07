"use client";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import { getAllProductVariant } from "@/modules/product/server/Hooks/varient-hook";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import {
    decressCart,
    deleteAddToCart,
    getAllCart,
    incressCart,
} from "@/Redux/hook/addToCartHook";
import { getAllProduct } from "@/Redux/hook/productHook";
import { Trash2Icon } from "lucide-react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

export const CartViews = () => {
    const [qty, setQty] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);
    const dispatch = useDispatch();
    const { carts } = useSelector((state) => state.cart);
    const { product } = useSelector((state) => state.product);
    const { sizes } = useSelector((state) => state.size);
    const { colors } = useSelector((state) => state.color);
    const { variants } = useSelector((state) => state.variant);

    useEffect(() => {
        dispatch(getAllCart());
        dispatch(getAllSizeFrontend());
        dispatch(getAllColorForFrontend());
        dispatch(getAllProduct());
        dispatch(getAllProductVariant());
    }, []);

    const increase = (id) => {
        dispatch(incressCart(id));
    };

    const decrease = (id) => {
        dispatch(decressCart(id));
    };

    useEffect(() => {
        if (!carts?.cart?.items || !variants?.variants) return;

        const total = carts.cart.items.reduce((acc, item) => {
            return acc + Number(item.price) * Number(item.quantity);
        }, 0);

        setTotalPrice(total);
    }, [carts, variants]);

    const handelDelete = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Are you want to delete ${name}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(deleteAddToCart(id));
                if (category?.status) {
                    dispatch(getAllCategory());
                    Swal.fire({
                        title: "Deleted!",
                        text: `${name} has been deleted.`,
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false,
                    });
                }
            }
        });
    };

    console.log({ carts: carts?.cart?.items });

    return (
        <div>
            <div className="bg-gray-50 py-8 mt-3 text-center">
                <h2 className="text-3xl font-semibold">Cart</h2>
                <p className="text-md font-semibold uppercase text-gray-500 mt-3">
                    Home / Cart
                </p>
            </div>

            <div className="py-7 container mx-auto">
                <table className="min-w-full border border-gray-200 rounded overflow-hidden">
                    <thead className="bg-orange-600 text-white uppercase text-sm">
                        <tr>
                            <th className="py-3 px-4 text-center">Image</th>
                            <th className="py-3 px-4 text-center">
                                Product Name
                            </th>
                            <th className="py-3 px-4 text-center">Price</th>
                            <th className="py-3 px-4 text-center">Quantity</th>
                            <th className="py-3 px-4 text-center">Total</th>
                            <th className="py-3 px-4 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody className="text-gray-700">
                        {carts?.cart?.items?.map((item, i) => {
                            return (
                                <tr
                                    key={i}
                                    className="border-b border-gray-300 bg-gray-100 transition"
                                >
                                    <td className="py-3 px-4 text-center">
                                        <Image
                                            src={
                                                item?.product_images?.[0]
                                                    ?.product_image
                                            }
                                            width={100}
                                            height={100}
                                            alt="Boy"
                                            className="rounded"
                                        />
                                    </td>
                                    <td className="py-3 px-4 text-center text-lg font-sans font-semibold">
                                        {item?.product_name}
                                    </td>
                                    <td className="py-3 px-4 text-center text-lg font-sans font-semibold">
                                        $ {item?.price}
                                    </td>
                                    <td className="py-3 px-4 text-center text-lg font-sans font-semibold">
                                        <div className="flex items-center gap-2">
                                            {/* Decrease */}
                                            <button
                                                onClick={() =>
                                                    decrease(item?.id)
                                                }
                                                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                            >
                                                -
                                            </button>

                                            {/* Quantity Input */}
                                            <input
                                                type="number"
                                                value={item?.quantity}
                                                onChange={(e) =>
                                                    setQty(
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="w-16 text-center border rounded"
                                                min={1}
                                            />

                                            {/* Increase */}
                                            <button
                                                onClick={() =>
                                                    increase(item?.id)
                                                }
                                                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-center text-lg font-sans font-semibold">
                                        $
                                        {Number(item?.price) *
                                            Number(item?.quantity)}
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <button
                                            onClick={() =>
                                                handelDelete(
                                                    item.id,
                                                    variants?.variants?.find(
                                                        (i) =>
                                                            Number(i?.id) ===
                                                            Number(
                                                                item?.variant_id,
                                                            ),
                                                    )?.product_name,
                                                )
                                            }
                                            className="text-red-500 p-3 bg-red-200 rounded-full"
                                        >
                                            <Trash2Icon />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}

                        <tr className="border-b border-gray-300 bg-gray-100 transition">
                            <td
                                className="py-3 px-4 text-end mr-5 text-lg font-sans font-semibold"
                                colSpan={4}
                            >
                                Total
                            </td>
                            <td className="py-3 px-4 text-center ml-5 text-lg font-sans font-semibold">
                                ${totalPrice}
                            </td>
                            <td className="py-3 px-4  ml-5 text-lg font-sans font-semibold"></td>
                        </tr>
                    </tbody>
                </table>

                <div className="flex items-center justify-between mt-5">
                    <button
                        onClick={() => redirect("/shop")}
                        className="bg-orange-500 hover:bg-orange-600 text-lg font-sans font-semibold py-2 text-white rounded px-4"
                    >
                        Continue Shopping
                    </button>
                    <button
                        onClick={() => redirect("/checkout")}
                        className="bg-orange-500 hover:bg-orange-600 text-lg font-sans font-semibold py-2 text-white rounded px-4"
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};
