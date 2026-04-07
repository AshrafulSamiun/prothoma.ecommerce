import Badge from "@/app/components/Common/badge";
import {
    deleteSuppliers,
    getAllSupplierWithTrush,
    restoreSuppliers,
} from "@/Redux/hook/suppliersHook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const SuppliersTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { suppliers } = useSelector((state) => state.suppliers);

    useEffect(() => {
        dispatch(getAllSupplierWithTrush());
    }, []);

    return (
        <div className="bg-white rounded">
            <table className="min-w-full">
                <thead className="border-b border-gray-300 bg-blue-400 text-white">
                    <tr>
                        <th className="px-1 md:px-2 py-1 text-center font-semibold text-[10px] md:text-sm">
                            Name
                        </th>
                        <th className="px-1 md:px-2 py-1 text-center font-semibold text-[10px] md:text-sm">
                            Email
                        </th>
                        <th className="px-1 md:px-2 py-1 text-center font-semibold text-[10px] md:text-sm">
                            Phone
                        </th>

                        <th className="px-1 md:px-2 py-1 text-center font-semibold text-[10px] md:text-sm">
                            Status
                        </th>

                        <th className="px-1 md:px-2 py-1 text-center font-semibold text-[10px] md:text-sm">
                            Option
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(suppliers?.data) &&
                        suppliers.data.map((item) => (
                            <tr
                                key={item?.id}
                                className="border-b text-center border-gray-300"
                            >
                                <td className="px-1 md:px-2 py-1 text-center text-gray-800 text-[10px] md:text-sm">
                                    {item?.name}
                                </td>
                                <td className="px-1 md:px-2 py-1 text-center text-gray-800 text-[10px] md:text-sm">
                                    {item?.email}
                                </td>
                                <td className="px-1 md:px-2 py-1 text-center text-gray-800 text-[10px] md:text-sm">
                                    {item?.phone}
                                </td>
                                <td className="px-1 md:px-2 py-1 text-center text-gray-800 text-[10px] md:text-sm">
                                    <Badge
                                        text={
                                            item?.status === "active"
                                                ? "Active"
                                                : "Inactive"
                                        }
                                        variant={
                                            item?.status === "inactive"
                                                ? "danger"
                                                : "success"
                                        }
                                    />
                                </td>

                                <td className="px-1 md:px-2 py-1 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => {
                                                router.push(
                                                    `/admin/suppliers/editsuppliers/${item?.id}`,
                                                );
                                            }}
                                            type="button"
                                            className="bg-orange-500 rounded w-5 h-5 md:w-7 md:h-7 flex items-center justify-center"
                                        >
                                            <EyeIcon size={15} color="white" />
                                        </button>

                                        {item?.deleted_at ? (
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        const res =
                                                            await dispatch(
                                                                restoreSuppliers(
                                                                    item.id,
                                                                ),
                                                            ).unwrap();

                                                        toast.success(
                                                            res.message ||
                                                                "Supplier restored successfully",
                                                        );

                                                        await dispatch(
                                                            getAllSupplierWithTrush(),
                                                        );
                                                    } catch (error) {
                                                        toast.error(
                                                            error?.message ||
                                                                "Restore failed!",
                                                        );
                                                    }
                                                }}
                                                type="button"
                                                className="bg-green-500 hover:bg-green-600 rounded w-5 h-5 md:w-7 md:h-7 flex items-center justify-center"
                                            >
                                                <ArchiveRestoreIcon
                                                    size={15}
                                                    color="white"
                                                />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        const res =
                                                            await dispatch(
                                                                deleteSuppliers(
                                                                    item?.id,
                                                                ),
                                                            ).unwrap();

                                                        if (
                                                            res?.message ===
                                                            "Supplier soft deleted"
                                                        ) {
                                                            toast.success(
                                                                res.message,
                                                            );
                                                            await dispatch(
                                                                getAllSupplierWithTrush(),
                                                            );
                                                        } else {
                                                            toast.error(
                                                                res?.message ||
                                                                    "Delete failed",
                                                            );
                                                        }
                                                    } catch (error) {
                                                        toast.error(
                                                            "Something went wrong!",
                                                        );
                                                    }
                                                }}
                                                type="button"
                                                className="bg-orange-500 rounded w-5 h-5 md:w-7 md:h-7 flex items-center justify-center"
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
        </div>
    );
};
