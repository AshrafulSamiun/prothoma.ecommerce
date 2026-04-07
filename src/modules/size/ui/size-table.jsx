"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteSize, getAllSize, restoreSize } from "../api-state/size-hook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import Swal from "sweetalert2";
import { clearSizeState } from "@/Redux/Reducer/sizeReducer";
import Badge from "@/app/components/Common/badge";
import { useRouter } from "next/navigation";
import Pagination from "@/app/components/Common/pagination";
import { toast } from "sonner";

export const SizeTable = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [page, setPage] = useState(1);
    const { sizes, isLoading, error } = useSelector((state) => state.size);

    useEffect(() => {
        dispatch(getAllSize(page));
    }, [dispatch, page]);

    const handleDeleteSize = async (id, name) => {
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
                await dispatch(deleteSize(id)).unwrap();
                dispatch(clearSizeState());
                await dispatch(getAllSize(page));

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

    const viewSizeEditPage = (id) => {
        router.push(`/admin/size/${id}`);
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
                                        {[...Array(5)].map((_, j) => (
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
                    ) : error ? (
                        <div className="text-center py-12 text-red-500 text-sm md:text-base">
                            {error?.message || error || "Failed to load sizes."}
                        </div>
                    ) : !sizes?.sizes?.length ? (
                        <div className="text-center py-12 text-gray-500 text-lg">
                            No products found ðŸ˜¢
                        </div>
                    ) : (
                        <table className="w-full border-collapse text-xs md:text-sm">
                            <thead className="bg-blue-300">
                                <tr className="text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Size Name
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Size Code
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Size Status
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
                                {sizes.sizes.map((item) => (
                                    <tr
                                        key={item?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {item?.name}
                                        </td>

                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-orange-500">
                                            {item?.code}
                                        </td>

                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            <Badge
                                                text={
                                                    item?.status == "0"
                                                        ? "Inactive"
                                                        : "Active"
                                                }
                                                variant={
                                                    item?.status == "0"
                                                        ? "warning"
                                                        : "success"
                                                }
                                            />
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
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

                                        <td className="px-1 md:px-2 py-1 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        viewSizeEditPage(
                                                            item?.id,
                                                        )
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
                                                                    restoreSize(
                                                                        item?.id,
                                                                    ),
                                                                ).unwrap();

                                                            if (res?.status) {
                                                                toast.success(
                                                                    res?.message,
                                                                );
                                                                await dispatch(
                                                                    getAllSize(
                                                                        page,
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
                                                            handleDeleteSize(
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
                    currentPage={sizes?.pagination?.current_page}
                    totalPages={sizes?.pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};
