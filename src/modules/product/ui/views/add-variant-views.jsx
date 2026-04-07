"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { ErrorState } from "@/app/components/Common/error-state";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { LoadingState } from "@/app/components/Common/loading-state";
import { singleProduct } from "@/Redux/hook/productHook";
import {
    ArchiveRestoreIcon,
    ChevronDown,
    EyeIcon,
    PlusIcon,
    TrashIcon,
} from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ProductModel } from "../components/product-model";
import {
    deleteProductVariant,
    getProductVariantById,
    restoreVariant,
} from "../../server/Hooks/varient-hook";
import { EditProductModel } from "../components/edit-product-model";
import { getAllColorForFrontend } from "@/modules/color/api-state/color-hook";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import Badge from "@/app/components/Common/badge";
import Swal from "sweetalert2";
import { toast } from "sonner";

export const AddProductVariantViews = () => {
    const dispatch = useDispatch();
    const [variant_id, setVariant_id] = useState();
    const [openModel, setOpenModal] = useState(false);
    const [openEditModel, setOpenEditModal] = useState(false);
    const { product, isLoading, error } = useSelector((state) => state.product);
    const { variants } = useSelector((state) => state.variant);
    const { sizes } = useSelector((state) => state.size);
    const { colors } = useSelector((state) => state.color);
    const params = useParams();
    const { productName } = params;

    useEffect(() => {
        dispatch(getAllColorForFrontend());
        dispatch(getAllSizeFrontend());
        dispatch(singleProduct(productName));
        dispatch(getProductVariantById(productName));
    }, [dispatch, productName]);

    useEffect(() => {
        if (!openModel && !openEditModel) {
            dispatch(getProductVariantById(productName));
        }
    }, [openModel, openEditModel, dispatch, productName]);

    const handleCloseEditModel = () => {
        setOpenEditModal(false);
        dispatch(getProductVariantById(productName));
    };

    if (isLoading) {
        return (
            <LoadingState
                title="Product is Loading..."
                description="It's take just few seconds."
            />
        );
    }

    if (error) {
        return (
            <ErrorState
                title="Product Have Something Worng."
                description={error?.message}
            />
        );
    }

    const handleDeleteColor = async (id, code) => {
        Swal.fire({
            title: "Are you sure?",
            html: `Do you want to delete <b>${code}</b>?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        }).then(async (result) => {
            if (!result.isConfirmed) return;

            Swal.fire({
                title: "Deleting...",
                allowOutsideClick: false,
                didOpen: () => Swal.showLoading(),
            });

            await dispatch(deleteProductVariant(id));

            await dispatch(getProductVariantById(productName));

            try {
                Swal.fire({
                    title: "Deleted!",
                    html: `<b>${code}</b> has been deleted.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            } catch (error) {
                Swal.fire({
                    title: "Error!",
                    text: error || "Something went wrong while deleting.",
                    icon: "error",
                });
            }
        });
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 shrink-0">
                <Breadcrumb
                    firstValue="Product Section"
                    mainValue={`Home / Vendor Dashboard / Product / Add Variant / ${product?.data?.name}`}
                />
                {!openModel && (
                    <button
                        type="button"
                        onClick={() => setOpenModal(!openModel)}
                        className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1.5 rounded-lg hover:from-orange-600 hover:to-orange-700 flex items-center gap-1.5 transition-all shadow-md hover:shadow-lg text-xs"
                    >
                        <PlusIcon className="size-3.5" />
                        Add Variant
                    </button>
                )}
            </div>

            {/* Model */}
            {openModel && (
                <ProductModel
                    productName={productName}
                    name={product?.data?.name}
                    setOpenModel={setOpenModal}
                />
            )}

            {/* Table Container */}
            <div className="flex-1 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col min-h-0">
                <div className="overflow-auto flex-1">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-orange-500 to-orange-400 text-white sticky top-0">
                            <tr>
                                <th className="px-3 py-2 text-center font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                                    Color
                                </th>
                                <th className="px-3 py-2 text-center font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                                    Size
                                </th>
                                <th className="px-3 py-2 text-center font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                                    Price
                                </th>
                                <th className="px-3 py-2 text-center font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                                    Status
                                </th>
                                <th className="px-3 py-2 text-center font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {variants?.variants?.map((item, i) => (
                                <tr
                                    key={i}
                                    className="hover:bg-orange-50/50 transition-colors"
                                >
                                    <td className="px-3 py-2 text-center">
                                        <span className="inline-flex items-center px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full font-medium text-xs">
                                            {item.color_name}
                                        </span>
                                    </td>
                                    <td className="px-3 py-2 text-center text-gray-700 font-medium text-xs">
                                        {item.size_name}
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                        <span className="text-sm font-bold text-gray-800">
                                            ${item?.selling_price}
                                        </span>
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                        <Badge
                                            text={
                                                item?.deleted_at
                                                    ? "Deleted"
                                                    : "Active"
                                            }
                                            variant={
                                                item?.deleted_at
                                                    ? "danger"
                                                    : "success"
                                            }
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <div className="flex justify-center items-center gap-1">
                                            <button
                                                onClick={() => {
                                                    setVariant_id(item?.id);
                                                    setOpenEditModal(true);
                                                }}
                                                type="button"
                                                className="bg-orange-500 hover:bg-orange-600 rounded-lg p-1.5 transition-colors shadow-sm hover:shadow-md"
                                            >
                                                <EyeIcon
                                                    size={14}
                                                    color="white"
                                                />
                                            </button>

                                            {item?.deleted_at ? (
                                                <button
                                                    onClick={async (e) => {
                                                        const res =
                                                            await dispatch(
                                                                restoreVariant(
                                                                    item?.id,
                                                                ),
                                                            ).unwrap();

                                                        if (res?.status) {
                                                            toast.success(
                                                                res?.message,
                                                            );
                                                            await dispatch(
                                                                getProductVariantById(
                                                                    productName,
                                                                ),
                                                            );
                                                        }

                                                        if (
                                                            res?.status ===
                                                            false
                                                        ) {
                                                            toast.error(
                                                                res?.message,
                                                            );
                                                        }
                                                    }}
                                                    type="button"
                                                    className="bg-green-500 hover:bg-green-600 rounded-lg p-1.5 transition-colors shadow-sm hover:shadow-md"
                                                >
                                                    <ArchiveRestoreIcon
                                                        size={14}
                                                        color="white"
                                                    />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() =>
                                                        handleDeleteColor(
                                                            item.id,
                                                            item.color_name,
                                                        )
                                                    }
                                                    type="button"
                                                    className="bg-red-500 hover:bg-red-600 rounded-lg p-1.5 transition-colors shadow-sm hover:shadow-md"
                                                >
                                                    <TrashIcon
                                                        size={14}
                                                        color="white"
                                                    />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {(!variants?.variants || variants?.variants?.length === 0) && (
                    <div className="flex-1 flex flex-col items-center justify-center py-8">
                        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 rounded-full mb-3">
                            <PlusIcon className="size-6 text-orange-400" />
                        </div>
                        <h3 className="text-sm font-medium text-gray-700 mb-1">
                            No variants yet
                        </h3>
                        <p className="text-xs text-gray-500 mb-3">
                            Start by adding variants to this product
                        </p>
                        {!openModel && (
                            <button
                                type="button"
                                onClick={() => setOpenModal(!openModel)}
                                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1.5 rounded-lg hover:from-orange-600 hover:to-orange-700 flex items-center gap-1.5 transition-all shadow-md hover:shadow-lg text-xs"
                            >
                                <PlusIcon className="size-3" />
                                Add First Variant
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Edit Model */}
            {openEditModel && (
                <EditProductModel
                    productName={productName}
                    name={product?.data?.name}
                    variant_id={variant_id}
                    setOpenModel={handleCloseEditModel}
                />
            )}
        </div>
    );
};
