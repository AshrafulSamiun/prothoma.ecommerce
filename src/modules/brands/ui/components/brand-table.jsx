import Badge from "@/app/components/Common/badge";
import {
    deleteBrand,
    getAllBrandWithTrush,
    withdrowDeleteBrands,
} from "@/Redux/hook/brandsHook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import Swal from "sweetalert2";
import Pagination from "@/app/components/Common/pagination";

export const BrandTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const { brands, isLoading } = useSelector((state) => state.brands);

    useEffect(() => {
        dispatch(getAllBrandWithTrush(page));
    }, [page, dispatch]);

    const handleDelete = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            html: `Do you want to delete <b>${name}</b>?`,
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

            try {
                await dispatch(deleteBrand(id)).unwrap();

                await dispatch(getAllBrandWithTrush(page));

                Swal.fire({
                    title: "Deleted!",
                    html: `<b>${name}</b> has been deleted.`,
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

    const viewEditPage = (id) => {
        router.push(`/admin/brands/editbrands/${id}`);
    };

    return (
        <div className="bg-gray-50 flex justify-center">
            <div className="w-full max-w-5xl bg-white shadow-lg rounded overflow-hidden md:pb-5 pb-0 m-2">
                <div className="w-full overflow-x-auto">
                    {isLoading ? (
                        <table className="min-w-[700px] overflow-x-auto w-full border-collapse text-xs md:text-sm">
                            <tbody>
                                {[1, 2, 3, 4].map((i) => (
                                    <tr key={i} className="border-t">
                                        {[...Array(6)].map((_, j) => (
                                            <td
                                                key={j}
                                                className="px-1 py-1 md:px-2 md:py-2 animate-pulse"
                                            >
                                                <div className="h-5 bg-gray-200 rounded w-full"></div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : brands?.brands?.length === 0 || brands === null ? (
                        <div className="text-center py-12 text-gray-500 text-lg">
                            No products found 😢
                        </div>
                    ) : (
                        <table className="w-full border-collapse text-xs md:text-sm">
                            <thead className="bg-blue-300">
                                <tr className="text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Image
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Name
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Slug
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Description
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Status
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2 text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {brands?.brands?.map((item) => (
                                    <tr
                                        key={item?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-1 py-1 md:px-2">
                                            {item?.image_url && (
                                                <Image
                                                    src={item?.image_url}
                                                    alt={
                                                        item?.name ||
                                                        "Brand Image"
                                                    }
                                                    width={50}
                                                    height={50}
                                                    className="rounded-lg object-cover w-10 h-10 md:w-12 md:h-12"
                                                />
                                            )}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {item?.name}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {item?.slug}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {item?.description}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            <Badge
                                                text={
                                                    item?.deleted_at
                                                        ? "Deleted"
                                                        : item?.status === 1
                                                          ? "Active"
                                                          : "Inactive"
                                                }
                                                variant={
                                                    item?.deleted_at
                                                        ? "danger"
                                                        : item?.status === 1
                                                          ? "success"
                                                          : "warning"
                                                }
                                            />
                                        </td>
                                        <td className="px-1 md:px-2 py-1 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        viewEditPage(item?.id)
                                                    }
                                                    type="button"
                                                    className="bg-blue-500 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center cursor-pointer"
                                                >
                                                    <EyeIcon
                                                        size={15}
                                                        color="white"
                                                    />
                                                </button>
                                                {item?.deleted_at ? (
                                                    <button
                                                        onClick={async () => {
                                                            const res =
                                                                await dispatch(
                                                                    withdrowDeleteBrands(
                                                                        item?.id,
                                                                    ),
                                                                ).unwrap();
                                                            if (res?.status) {
                                                                toast.success(
                                                                    res?.message,
                                                                );
                                                                await dispatch(
                                                                    getAllBrandWithTrush(
                                                                        page,
                                                                    ),
                                                                );
                                                            } else {
                                                                toast.error(
                                                                    res?.message,
                                                                );
                                                            }
                                                        }}
                                                        type="button"
                                                        className="bg-green-500 hover:bg-green-600 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center cursor-pointer"
                                                    >
                                                        <ArchiveRestoreIcon
                                                            size={15}
                                                            color="white"
                                                        />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                item?.id,
                                                                item?.name,
                                                            )
                                                        }
                                                        type="button"
                                                        className="bg-orange-500 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center cursor-pointer"
                                                    >
                                                        <TrashIcon
                                                            size={15}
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
                    )}
                </div>
                <Pagination
                    currentPage={brands?.pagination?.current_page}
                    totalPages={brands?.pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};
