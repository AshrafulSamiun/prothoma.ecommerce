import Badge from "@/app/components/Common/badge";
import {
    deleteLocation,
    getAllLocationWithTrush,
    restoreLocation,
} from "@/Redux/hook/locationHook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const LocationTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { locations } = useSelector((state) => state.location);

    useEffect(() => {
        dispatch(getAllLocationWithTrush());
    }, []);

    return (
        <div className="bg-white rounded">
            <table className="min-w-full">
                <thead className="border-b border-gray-300 bg-blue-400 text-white">
                    <tr>
                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Store Name
                        </th>
                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Manager Name
                        </th>
                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Manager Phone
                        </th>
                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Store Type
                        </th>

                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Status
                        </th>

                        <th className="px-1 py-1 md:px-2 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Option
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(locations?.data?.data) &&
                        locations?.data?.data?.map((item, i) => (
                            <tr
                                key={item?.id}
                                className="border-b text-center border-gray-300"
                            >
                                <td className="px-1 md:px-2 py-1 md:py-2 text-xs  text-center text-gray-800 font-medium">
                                    {item?.name}
                                </td>
                                <td className="px-1 md:px-2 py-1 md:py-2 text-xs  text-center text-gray-800 font-medium">
                                    {item?.manager_name}
                                </td>
                                <td className="px-1 md:px-2 py-1 md:py-2 text-xs  text-center text-gray-800 font-medium">
                                    {item?.phone}
                                </td>
                                <td className="capitalize px-1 md:px-2 py-1 md:py-2 text-xs  text-center text-gray-800 font-medium">
                                    {item?.type}
                                </td>

                                <td className="px-1 md:px-2 py-1 md:py-2 text-xs  text-center text-gray-800 font-medium">
                                    <Badge
                                        text={
                                            item?.is_active === true
                                                ? "Active"
                                                : "Inactive"
                                        }
                                        variant={
                                            item?.is_active === false
                                                ? "danger"
                                                : "success"
                                        }
                                    />
                                </td>

                                <td className="px-1 md:px-2 py-1 md:py-2 text-xs  text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => {
                                                router.push(
                                                    `/admin/location/editlocation/${item?.id}`,
                                                );
                                            }}
                                            type="button"
                                            className="bg-orange-500 rounded w-5 md:w-7  h-5 md:h-7 flex items-center justify-center"
                                        >
                                            <EyeIcon size={15} color="white" />
                                        </button>

                                        {item?.deleted_at ? (
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        const res =
                                                            await dispatch(
                                                                restoreLocation(
                                                                    item.id,
                                                                ),
                                                            ).unwrap();

                                                        toast.success(
                                                            res.message ||
                                                                "Location restored successfully",
                                                        );

                                                        await dispatch(
                                                            getAllLocationWithTrush(),
                                                        );
                                                    } catch (error) {
                                                        toast.error(
                                                            error?.message ||
                                                                "Restore failed!",
                                                        );
                                                    }
                                                }}
                                                type="button"
                                                className="bg-green-500 hover:bg-green-600 rounded w-5 md:w-7 h-5   md:h-7 flex items-center justify-center"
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
                                                                deleteLocation(
                                                                    item?.id,
                                                                ),
                                                            ).unwrap();

                                                        if (res?.success) {
                                                            toast.success(
                                                                res.message,
                                                            );
                                                            await dispatch(
                                                                getAllLocationWithTrush(),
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
                                                className="bg-orange-500 rounded w-5 md:w-7 h-5   md:h-7  flex items-center justify-center"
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
