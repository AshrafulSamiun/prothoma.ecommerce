"use client";
import Badge from "@/app/components/Common/badge";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { changeStatus, getAllQuestion } from "@/Redux/hook/q&aHook";
import dayjs from "dayjs";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnswerModel } from "../components/answer-model";
import { toast } from "sonner";

export const QuestionViews = () => {
    const [open, setOpen] = useState(false);
    const [questionId, setQuestionId] = useState("");
    const dispatch = useDispatch();
    const { results } = useSelector((state) => state.qa);
    const { id } = useParams();

    useEffect(() => {
        dispatch(getAllQuestion(id));
    }, [id]);

    return (
        <div>
            <Breadcrumb
                firstValue="View Product Question"
                mainValue="Home / Vendor Dashboard / Product / Question"
            />
            <table className="min-w-full">
                <thead className="border-b border-gray-300 bg-orange-400 text-white">
                    <tr>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Question
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Question Date
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Answer
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Answer Date
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Question Status
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-lg">
                            Option
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(results) &&
                        results.map((item, i) => {
                            return (
                                <tr
                                    key={item?.id}
                                    className="border-b text-center border-gray-300"
                                >
                                    <td className="px-6 py-2 text-center text-gray-800 font-medium">
                                        <div className="flex items-center justify-center gap-2">
                                            <p className="max-w-[200px] truncate">
                                                {item?.question}
                                            </p>
                                        </div>
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium">
                                        <p className="max-w-[200px] truncate">
                                            {dayjs(item?.created_at).format(
                                                "MMM DD, YYYY"
                                            )}
                                        </p>
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium">
                                        <div className="relative inline-block group max-w-[150px]">
                                            <p className="truncate cursor-pointer">
                                                {item?.answers[0]?.answer}
                                            </p>

                                            {/* Tooltip */}
                                            <div
                                                className="absolute z-50 hidden group-hover:block 
                    top-full left-1/2 -translate-x-1/2 mt-2
                    w-max max-w-md rounded bg-black px-3 py-2
                    text-sm text-white shadow-lg"
                                            >
                                                {item?.answers[0]?.answer}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium">
                                        <p className="max-w-[200px] truncate">
                                            {dayjs(
                                                item?.answers[0]?.update_at
                                            ).format("MMM DD, YYYY")}
                                        </p>
                                    </td>

                                    <td className="px-6 py-2 text-center text-gray-800 font-medium capitalize">
                                        <button
                                            onClick={async () => {
                                                const res = await dispatch(
                                                    changeStatus({
                                                        id: item?.id,
                                                        status:
                                                            item?.status === "1"
                                                                ? "0"
                                                                : "1",
                                                    })
                                                ).unwrap();

                                                if (res?.success) {
                                                    toast.success(res?.message);
                                                    dispatch(
                                                        getAllQuestion(id)
                                                    );
                                                }

                                                if (res?.success === false) {
                                                    toast.error(res?.message);
                                                }
                                            }}
                                            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300
                                           ${
                                               Number(item?.status) === 1
                                                   ? "bg-green-500"
                                                   : "bg-gray-300"
                                           }
                                         `}
                                        >
                                            <span
                                                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300
                                             ${
                                                 Number(item?.status) === 1
                                                     ? "translate-x-6"
                                                     : "translate-x-0"
                                             }
                                           `}
                                            />
                                        </button>
                                    </td>

                                    <td className="px-6 py-2 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => {
                                                    setOpen(true);
                                                    setQuestionId(item?.id);
                                                }}
                                                type="button"
                                                className="bg-orange-500 rounded w-9 h-9 flex items-center justify-center cursor-pointer"
                                            >
                                                <EyeIcon
                                                    size={20}
                                                    color="white"
                                                />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                </tbody>
            </table>

            {open && (
                <AnswerModel
                    open={open}
                    onClose={() => setOpen(false)}
                    questionId={questionId}
                    productId={id}
                />
            )}
        </div>
    );
};
