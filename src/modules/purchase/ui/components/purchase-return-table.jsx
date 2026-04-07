import {
    deletePurchaseReturn,
    getAllPurchaseReturns,
} from "@/Redux/hook/purchaseReturnHook";
import { PencilIcon, TrashIcon } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const PurchaseReturnTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { returns } = useSelector((state) => state.purchaseReturn);

    useEffect(() => {
        dispatch(getAllPurchaseReturns());
    }, [dispatch]);

    const returnRows = returns?.data?.data || [];

    return (
        <div className="bg-white rounded overflow-x-auto">
            <table className="min-w-full">
                <thead className="border-b border-gray-300 bg-blue-600 text-white">
                    <tr>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Return Invoice
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Purchase Invoice
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Supplier
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Return Date
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Total Amount
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Reason
                        </th>
                        <th className="px-1 md:px-2 py-1 md:py-2 text-center font-semibold text-xs md:text-sm">
                            Option
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {returnRows.map((item) => (
                        <tr
                            key={item?.id}
                            className="border-b text-center border-gray-300"
                        >
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {item?.return_invoice_no}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {item?.purchase?.reference_no}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {item?.purchase?.supplier?.name}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {item?.return_date}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {Number(item?.total_amount || 0).toFixed(2)}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-gray-800 text-xs md:text-sm">
                                {item?.reason || "-"}
                            </td>
                            <td className="px-1 md:px-2 py-1 md:py-2 text-center">
                                <div className="flex items-center justify-center gap-2">
                                    <button
                                        onClick={() =>
                                            router.push(
                                                `/admin/purchase/return/edit/${item?.id}`,
                                            )
                                        }
                                        type="button"
                                        title="Update purchase return"
                                        className="cursor-pointer bg-blue-500 rounded w-6 md:w-8 h-6 md:h-8 flex items-center justify-center"
                                    >
                                        <PencilIcon size={15} color="white" />
                                    </button>
                                    <button
                                        onClick={async () => {
                                            try {
                                                const res = await dispatch(
                                                    deletePurchaseReturn(
                                                        item?.id,
                                                    ),
                                                ).unwrap();

                                                if (res?.success) {
                                                    toast.success(res.message);
                                                    dispatch(
                                                        getAllPurchaseReturns(),
                                                    );
                                                }
                                            } catch (error) {
                                                toast.error(
                                                    error?.message ||
                                                        "Something went wrong!",
                                                );
                                            }
                                        }}
                                        type="button"
                                        className="cursor-pointer bg-orange-500 rounded w-6 md:w-8 h-6 md:h-8 flex items-center justify-center"
                                    >
                                        <TrashIcon size={15} color="white" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {!returnRows.length && (
                        <tr>
                            <td
                                colSpan="7"
                                className="px-2 py-6 text-center text-gray-500 text-sm"
                            >
                                No purchase returns found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
