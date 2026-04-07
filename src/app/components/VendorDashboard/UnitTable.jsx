import { deleteUnits, getAllUnits, reStoreUnit } from "@/Redux/hook/unitHook";
import { clearUnitState } from "@/Redux/Reducer/unitReducer";
import {
    ArchiveRestoreIcon,
    EllipsisVertical,
    EyeIcon,
    TrashIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import Badge from "../Common/badge";
import { toast } from "sonner";
import Pagination from "../Common/pagination";

const UnitTable = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [page, setPage] = useState(1);
    const { unit, isLoading } = useSelector((state) => state.unit);

    useEffect(() => {
        dispatch(getAllUnits(page));
    }, [page]);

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
                await dispatch(deleteUnits(id)).unwrap();

                await dispatch(getAllUnits());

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

    const viewEditPage = (id, text) => {
        localStorage.setItem("unitId", id);
        const name = text.toLowerCase().replace(/\s+/g, "_");
        router.push(`/admin/units/${name}/${id}`);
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
                    ) : unit?.units?.length === 0 || unit === null ? (
                        <div className="text-center py-12 text-gray-500 text-lg">
                            No products found 😢
                        </div>
                    ) : (
                        <table className="w-full border-collapse text-xs md:text-sm">
                            <thead className="bg-blue-300">
                                <tr className="text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Unit Name
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Unit Abbr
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
                                {unit?.units?.map((unit) => (
                                    <tr
                                        key={unit?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {unit?.name}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {unit?.abbr}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {unit?.description}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            <Badge
                                                text={
                                                    unit?.deleted_at
                                                        ? "Deleted"
                                                        : "Active"
                                                }
                                                variant={
                                                    unit?.deleted_at
                                                        ? "danger"
                                                        : "success"
                                                }
                                            />
                                        </td>

                                        <td className=" px-1 md:px-2 py-1 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={(e) =>
                                                        viewEditPage(
                                                            unit?.id,
                                                            unit?.name,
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
                                                {unit?.deleted_at ? (
                                                    <button
                                                        onClick={async (e) => {
                                                            const res =
                                                                await dispatch(
                                                                    reStoreUnit(
                                                                        unit?.id,
                                                                    ),
                                                                ).unwrap();

                                                            if (res?.status) {
                                                                toast.success(
                                                                    res?.message,
                                                                );
                                                                await dispatch(
                                                                    getAllUnits(),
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
                                                        onClick={(e) =>
                                                            handleDelete(
                                                                unit?.id,
                                                                unit?.name,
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
                    currentPage={unit?.pagination?.current_page}
                    totalPages={unit?.pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};

export default UnitTable;
