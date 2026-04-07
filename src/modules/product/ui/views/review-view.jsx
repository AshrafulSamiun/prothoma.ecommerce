"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { changeStatus, getAllReview } from "@/Redux/hook/reviewHook";
import dayjs from "dayjs";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const ReviewView = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { results } = useSelector((state) => state.review);

    useEffect(() => {
        dispatch(getAllReview(id));
    }, []);

    return (
        <div>
            <Breadcrumb
                firstValue="Review Section"
                mainValue="Home / Vendor Dashboard / Product / All Review"
            />

            <div className="bg-white rounded">
                <table className="min-w-full">
                    <thead className="border-b border-gray-300 bg-orange-400 text-white">
                        <tr>
                            <th className="px-6 py-3 text-center font-semibold text-lg">
                                User Name
                            </th>
                            <th className="px-6 py-3 text-center font-semibold text-lg">
                                Rating
                            </th>
                            <th className="px-6 py-3 text-center font-semibold text-lg">
                                Comment
                            </th>
                            <th className="px-6 py-3 text-center font-semibold text-lg">
                                Date
                            </th>

                            <th className="px-6 py-3 text-center font-semibold text-lg">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {Array.isArray(results) &&
                            results.map((item, i) => (
                                <tr
                                    key={item?.id}
                                    className="border-b text-center border-gray-300"
                                >
                                    <td className="px-6 py-2 text-center text-gray-800 font-medium capitalize">
                                        {item.user.name}
                                    </td>
                                    <td className="px-6 py-2 text-center text-gray-800 font-medium capitalize">
                                        {item.rating}{" "}
                                        {item.rating >= 1
                                            ? "Ratings"
                                            : "Rating"}
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium">
                                        <div className="relative inline-block group max-w-[150px]">
                                            <p className="truncate cursor-pointer">
                                                {item.comment}
                                            </p>

                                            {/* Tooltip */}
                                            <div
                                                className="absolute z-50 hidden group-hover:block 
                    top-full left-1/2 -translate-x-1/2 mt-2
                    w-max max-w-md rounded bg-black px-3 py-2
                    text-sm text-white shadow-lg"
                                            >
                                                {item.comment}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium capitalize">
                                        {dayjs(item.created_at).format(
                                            "MMM DD, YYYY"
                                        )}
                                    </td>
                                    <td className="px-6 py-2 text-center text-gray-800 font-medium capitalize">
                                        <button
                                            onClick={async () => {
                                                const res = await dispatch(
                                                    changeStatus({
                                                        id: item.id,
                                                        status:
                                                            item.status === "1"
                                                                ? "0"
                                                                : "1",
                                                    })
                                                ).unwrap();

                                                if (res?.success) {
                                                    toast.success(res?.message);
                                                    dispatch(getAllReview(id));
                                                }

                                                if (res?.success === false) {
                                                    toast.error(res?.message);
                                                }
                                            }}
                                            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300
        ${Number(item.status) === 1 ? "bg-green-500" : "bg-gray-300"}
      `}
                                        >
                                            <span
                                                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300
          ${Number(item.status) === 1 ? "translate-x-6" : "translate-x-0"}
        `}
                                            />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
