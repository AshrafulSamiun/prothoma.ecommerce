import Badge from "@/app/components/Common/badge";
import { deleteParchase, getAllPurchase } from "@/Redux/hook/purchaseHook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const PurchaseTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { purchases } = useSelector((state) => state.purchase);

    useEffect(() => {
        dispatch(getAllPurchase());
    }, []);

    return (
        <div className="bg-white rounded">
            <table className="min-w-full">
                <thead className="border-b border-gray-300 bg-blue-600 text-white">
                    <tr>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Reference No
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Purchase Date
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Grand Total
                        </th>

                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Status
                        </th>

                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Option
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(purchases?.data) &&
                        purchases?.data?.map((item, i) => (
                            <tr
                                key={item?.id}
                                className="border-b text-center border-gray-300"
                            >
                                <td className="px-1 md:px-2 py-1 md:py-2 text-center text-gray-800  text-xs md:text-sm">
                                    {item?.reference_no}
                                </td>
                                <td className="px-1 md:px-2 py-1 md:py-2 text-center text-gray-800  text-xs md:text-sm">
                                    {item?.purchase_date}
                                </td>
                                <td className="px-1 md:px-2 py-1 md:py-2 text-center text-gray-800  text-xs md:text-sm">
                                    {item?.grand_total}
                                </td>
                                <td className="px-1 md:px-2 py-1 md:py-2 text-center text-gray-800  text-xs md:text-sm">
                                    <Badge
                                        text={
                                            item?.status === "received"
                                                ? "Received"
                                                : "Draft"
                                        }
                                        variant="success"
                                    />
                                </td>

                                <td className="px-1 md:px-2 py-1 md:py-2 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => {
                                                router.push(
                                                    `/admin/purchase/editpurchase/${item?.id}`,
                                                );
                                            }}
                                            type="button"
                                            className="bg-blue-500 rounded w-5 md:w-7 h-5 md:h-7 flex items-center justify-center"
                                        >
                                            <EyeIcon size={15} color="white" />
                                        </button>

                                        {item?.deleted_at ? (
                                            <button
                                                type="button"
                                                className="bg-green-500 hover:bg-green-600 rounded w-5 md:w-7 h-5 md:h-7 flex items-center justify-center"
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
                                                                deleteParchase(
                                                                    item?.id,
                                                                ),
                                                            ).unwrap();

                                                        console.log(res);

                                                        if (res?.status) {
                                                            toast.success(
                                                                res.message,
                                                            );
                                                            await dispatch(
                                                                getAllPurchase(),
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
                                                        console.error(error);
                                                    }
                                                }}
                                                type="button"
                                                className="bg-orange-500 rounded w-5 md:w-7 h-5 md:h-7 flex items-center justify-center"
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
