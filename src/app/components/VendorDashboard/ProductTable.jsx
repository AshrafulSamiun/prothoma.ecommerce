"use client";
import {
    deleteProduct,
    getAllProduct,
    reStoreProduct,
} from "@/Redux/hook/productHook";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { ChevronDown, ChevronUp, EyeIcon } from "lucide-react";
import { getAllCategory } from "@/Redux/hook/categoryHook";
import { LoadingState } from "../Common/loading-state";
import { ErrorState } from "../Common/error-state";
import Badge from "../Common/badge";
import { toast } from "sonner";
import Pagination from "../Common/pagination";

const ProductTable = () => {
    const route = useRouter();
    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState({
        name: "",
        category: "",
        price: "",
        stock: "",
        sales: "",
        status: "",
    });
    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "",
    });
    const { product, isLoading, error } = useSelector((state) => state.product);
    const {
        categories,
        isLoading: cIsLoading,
        error: cError,
    } = useSelector((state) => state.category);

    useEffect(() => {
        dispatch(getAllProduct(page));
        dispatch(getAllCategory());
    }, [dispatch, page]);

    const handleDelete = async (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Are you want to delete ${name}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        }).then(async (result) => {
            if (result.isConfirmed) {
                // your delete logic here
                const res = await dispatch(deleteProduct(id)).unwrap();
                if (res?.status) {
                    dispatch(getAllProduct());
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

    const viewProduct = (id) => {
        route.push(`/admin/products/${id}`);
    };

    const viewQuestion = (id) => {
        route.push(`/admin/products/question/${id}`);
    };

    const viewReview = (id) => {
        route.push(`/admin/products/review/${id}`);
    };

    const addVariant = (id) => {
        route.push(`/admin/products/addvariant/${id}`);
    };

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSort = (key, direction) => {
        setSortConfig({ key, direction });
    };

    const filteredProducts = useMemo(() => {
        const rows = Array.isArray(product?.data)
            ? product.data.map((item) => {
                  const categoryName =
                      categories?.categories?.find(
                          (cate) =>
                              item?.category_id?.toString() ===
                              cate?.id?.toString(),
                      )?.name || "";

                  return {
                      ...item,
                      categoryName,
                      salesValue: 2000,
                      statusLabel: item?.deleted_at ? "Deleted" : "Active",
                  };
              })
            : [];

        const normalized = rows.filter((item) => {
            const matchName = item?.name
                ?.toLowerCase()
                .includes(filters.name.toLowerCase());
            const matchCategory = item?.categoryName
                ?.toLowerCase()
                .includes(filters.category.toLowerCase());
            const matchPrice = String(item?.price ?? "").includes(
                filters.price,
            );
            const matchStock = String(item?.stock ?? "").includes(
                filters.stock,
            );
            const matchSales = String(item?.salesValue ?? "").includes(
                filters.sales,
            );
            const matchStatus = filters.status
                ? item?.statusLabel === filters.status
                : true;

            return (
                matchName &&
                matchCategory &&
                matchPrice &&
                matchStock &&
                matchSales &&
                matchStatus
            );
        });

        if (!sortConfig.key || !sortConfig.direction) {
            return normalized;
        }

        return [...normalized].sort((a, b) => {
            const valueMap = {
                name: [a?.name || "", b?.name || ""],
                category: [a?.categoryName || "", b?.categoryName || ""],
                price: [Number(a?.price || 0), Number(b?.price || 0)],
                stock: [Number(a?.stock || 0), Number(b?.stock || 0)],
                sales: [Number(a?.salesValue || 0), Number(b?.salesValue || 0)],
                status: [a?.statusLabel || "", b?.statusLabel || ""],
            };

            const [first, second] = valueMap[sortConfig.key] || ["", ""];

            if (typeof first === "number" && typeof second === "number") {
                return sortConfig.direction === "asc"
                    ? first - second
                    : second - first;
            }

            return sortConfig.direction === "asc"
                ? String(first).localeCompare(String(second))
                : String(second).localeCompare(String(first));
        });
    }, [product, categories, filters, sortConfig]);

    const SortButtons = ({ sortKey }) => (
        <span className="ml-1 inline-flex flex-col align-middle">
            <button
                type="button"
                onClick={() => handleSort(sortKey, "asc")}
                className={`leading-none ${
                    sortConfig.key === sortKey && sortConfig.direction === "asc"
                        ? "text-orange-600"
                        : "text-gray-500"
                }`}
            >
                <ChevronUp size={12} />
            </button>
            <button
                type="button"
                onClick={() => handleSort(sortKey, "desc")}
                className={`leading-none ${
                    sortConfig.key === sortKey &&
                    sortConfig.direction === "desc"
                        ? "text-orange-600"
                        : "text-gray-500"
                }`}
            >
                <ChevronDown size={12} />
            </button>
        </span>
    );

    if (isLoading || cIsLoading) {
        return (
            <LoadingState
                title="Products is Loading..."
                description="It's take just few seconds."
            />
        );
    }

    if (error || cError) {
        return (
            <ErrorState
                title="Products Have Something Worng."
                description={error?.message || cError?.message}
            />
        );
    }

    return (
        <div className="bg-gray-50 flex justify-center">
            <div className="w-full max-w-7xl bg-white shadow-lg rounded overflow-hidden md:pb-5 pb-0 m-2">
                <div className="w-full overflow-x-auto">
                    <table className="min-w-[1100px] w-full border-collapse text-xs md:text-sm">
                        <thead className="bg-blue-300">
                            <tr>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    Image
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Product Name
                                        <SortButtons sortKey="name" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Category
                                        <SortButtons sortKey="category" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Price
                                        <SortButtons sortKey="price" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Stock
                                        <SortButtons sortKey="stock" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Sales
                                        <SortButtons sortKey="sales" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <div className="flex items-center">
                                        Status
                                        <SortButtons sortKey="status" />
                                    </div>
                                </th>
                                <th className="px-2 py-2 md:px-3 md:py-3 text-center text-gray-600 uppercase text-[8px] md:text-sm">
                                    Actions
                                </th>
                            </tr>
                            <tr className="bg-white">
                                <th className="px-2 py-2 md:px-3"></th>
                                <th className="px-2 py-2 md:px-3">
                                    <input
                                        type="text"
                                        value={filters.name}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "name",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Filter name"
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    />
                                </th>
                                <th className="px-2 py-2 md:px-3">
                                    <input
                                        type="text"
                                        value={filters.category}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "category",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Filter category"
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    />
                                </th>
                                <th className="px-2 py-2 md:px-3">
                                    <input
                                        type="text"
                                        value={filters.price}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "price",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Filter price"
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    />
                                </th>
                                <th className="px-2 py-2 md:px-3">
                                    <input
                                        type="text"
                                        value={filters.stock}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "stock",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Filter stock"
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    />
                                </th>
                                <th className="px-2 py-2 md:px-3">
                                    <input
                                        type="text"
                                        value={filters.sales}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "sales",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Filter sales"
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    />
                                </th>
                                <th className="px-2 py-2 md:px-3">
                                    <select
                                        value={filters.status}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                "status",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded border border-gray-300 px-2 py-1 text-[10px] text-gray-700 md:text-xs"
                                    >
                                        <option value="">All Status</option>
                                        <option value="Active">Active</option>
                                        <option value="Deleted">Deleted</option>
                                    </select>
                                </th>
                                <th className="px-2 py-2 md:px-3 text-center">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFilters({
                                                name: "",
                                                category: "",
                                                price: "",
                                                stock: "",
                                                sales: "",
                                                status: "",
                                            });
                                            setSortConfig({
                                                key: "",
                                                direction: "",
                                            });
                                        }}
                                        className="rounded bg-gray-200 px-2 py-1 text-[10px] text-gray-700 hover:bg-gray-300 md:text-xs"
                                    >
                                        Reset
                                    </button>
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((item) => (
                                    <tr
                                        key={item?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium">
                                            {item?.product_images?.[0]
                                                ?.product_image ? (
                                                <div className="h-10 w-10 relative">
                                                    <Image
                                                        src={
                                                            item
                                                                ?.product_images[0]
                                                                ?.product_image
                                                        }
                                                        alt={item?.name}
                                                        fill
                                                        className="object-cover rounded-lg"
                                                    />
                                                </div>
                                            ) : (
                                                <span>No Image Found</span>
                                            )}
                                        </td>

                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium md:text-sm text-[9px]">
                                            {item?.name}
                                        </td>

                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                                                {item?.categoryName}
                                            </span>
                                        </td>

                                        <td className="px-2 py-2 md:px-3 font-medium text-orange-500 md:text-sm text-[9px]">
                                            ${item?.price}
                                        </td>

                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium md:text-sm text-[9px]">
                                            {item?.stock}
                                        </td>

                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium md:text-sm text-[9px]">
                                            {item?.salesValue}
                                        </td>
                                        <td className="px-2 py-2 md:px-3 text-gray-800 font-medium">
                                            <Badge
                                                text={item?.statusLabel}
                                                variant={
                                                    item?.deleted_at
                                                        ? "danger"
                                                        : "success"
                                                }
                                            />
                                        </td>

                                        <td className="px-2 py-2 md:px-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                {/* View Button */}
                                                <button
                                                    onClick={() =>
                                                        viewProduct(item?.id)
                                                    }
                                                    type="button"
                                                    className=" cursor-pointer bg-blue-500 hover:bg-blue-600 transition rounded-md w-7 h-7 flex items-center justify-center shadow-sm"
                                                >
                                                    <EyeIcon
                                                        size={15}
                                                        className="text-white"
                                                    />
                                                </button>

                                                {/* Dropdown */}
                                                <div className="relative group">
                                                    <button
                                                        type="button"
                                                        className="bg-orange-500 hover:bg-orange-600 transition rounded-md w-7 h-7 flex items-center justify-center shadow-sm"
                                                    >
                                                        <ChevronDown
                                                            size={15}
                                                            className="text-white"
                                                        />
                                                    </button>

                                                    {/* Dropdown Menu */}
                                                    <div
                                                        className="absolute right-0 mt-2 w-56 bg-white/90 backdrop-blur-md border border-gray-200 shadow-xl rounded-xl 
                opacity-0 scale-95 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100 
                transition-all duration-200 ease-out z-50"
                                                    >
                                                        <ul className="text-sm text-gray-700 py-2">
                                                            {/* Product Variant */}
                                                            <li
                                                                onClick={() =>
                                                                    addVariant(
                                                                        item?.id,
                                                                    )
                                                                }
                                                                className="flex items-center gap-2 px-4 py-2 cursor-pointer 
                        hover:bg-gradient-to-r hover:from-gray-200 hover:to-gray-300 
                        hover:text-gray-900 rounded-md mx-2 transition-all duration-200 hover:translate-x-1"
                                                            >
                                                                📦{" "}
                                                                <span>
                                                                    Product
                                                                    Variant
                                                                </span>
                                                            </li>

                                                            {!item?.deleted_at && (
                                                                <>
                                                                    {/* Questions */}
                                                                    <li
                                                                        onClick={() =>
                                                                            viewQuestion(
                                                                                item?.id,
                                                                            )
                                                                        }
                                                                        className="flex items-center gap-2 px-4 py-2 cursor-pointer 
                                hover:bg-gradient-to-r hover:from-blue-200 hover:to-blue-300 
                                hover:text-blue-900 rounded-md mx-2 transition-all duration-200 hover:translate-x-1"
                                                                    >
                                                                        ❓{" "}
                                                                        <span>
                                                                            View
                                                                            Questions
                                                                        </span>
                                                                    </li>

                                                                    {/* Reviews */}
                                                                    <li
                                                                        onClick={() =>
                                                                            viewReview(
                                                                                item?.id,
                                                                            )
                                                                        }
                                                                        className="flex items-center gap-2 px-4 py-2 cursor-pointer 
                                hover:bg-gradient-to-r hover:from-purple-200 hover:to-purple-300 
                                hover:text-purple-900 rounded-md mx-2 transition-all duration-200 hover:translate-x-1"
                                                                    >
                                                                        ⭐{" "}
                                                                        <span>
                                                                            View
                                                                            Reviews
                                                                        </span>
                                                                    </li>

                                                                    {/* Delete */}
                                                                    <li
                                                                        onClick={() =>
                                                                            handleDelete(
                                                                                item?.id,
                                                                                item?.name,
                                                                            )
                                                                        }
                                                                        className="flex items-center gap-2 px-4 py-2 cursor-pointer 
                                hover:bg-gradient-to-r hover:from-red-200 hover:to-red-300 
                                hover:text-red-900 rounded-md mx-2 transition-all duration-200 hover:translate-x-1"
                                                                    >
                                                                        🗑️{" "}
                                                                        <span>
                                                                            Delete
                                                                        </span>
                                                                    </li>
                                                                </>
                                                            )}

                                                            {item?.deleted_at && (
                                                                <li
                                                                    onClick={async () => {
                                                                        const res =
                                                                            await dispatch(
                                                                                reStoreProduct(
                                                                                    item?.id,
                                                                                ),
                                                                            ).unwrap();

                                                                        if (
                                                                            res?.status
                                                                        ) {
                                                                            toast.success(
                                                                                res?.message,
                                                                            );
                                                                            await dispatch(
                                                                                getAllProduct(),
                                                                            );
                                                                        } else {
                                                                            toast.error(
                                                                                res?.message,
                                                                            );
                                                                        }
                                                                    }}
                                                                    className="flex items-center gap-2 px-4 py-2 cursor-pointer 
                            hover:bg-gradient-to-r hover:from-green-200 hover:to-green-300 
                            hover:text-green-900 rounded-md mx-2 transition-all duration-200 hover:translate-x-1"
                                                                >
                                                                    ♻️{" "}
                                                                    <span>
                                                                        Restore
                                                                    </span>
                                                                </li>
                                                            )}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-4 py-10 text-center text-sm text-gray-500"
                                    >
                                        No products match the current filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <Pagination
                    currentPage={product?.pagination?.current_page}
                    totalPages={product?.pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};

export default ProductTable;
