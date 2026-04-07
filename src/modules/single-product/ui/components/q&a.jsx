"use client";
import { useState } from "react";
import { QuestionModel } from "./question-model";

export const QAA = ({ productId, results }) => {
    const [open, setOpen] = useState(false);

    console.log(results);

    return (
        <div className="text-gray-600 border p-5 border-gray-400 rounded">
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-black">
                    Have Doubts Regarding This Product ?
                </h4>

                <button
                    onClick={() => setOpen(true)}
                    className="text-[16px] px-4 py-2 border border-gray-400 rounded bg-gray-200 text-black font-medium"
                >
                    Post Your Question
                </button>
            </div>

            <QuestionModel
                open={open}
                onClose={() => setOpen(false)}
                productId={productId}
            />

            <div className="mt-5">
                {Array.isArray(results) &&
                    results.map((item, i) => (
                        <div key={i} className="mt-3">
                            <div className="flex items-center gap-2">
                                <p className="px-2 py-1 border w-fit rounded border-gray-300">
                                    Q{i + 1}
                                </p>
                                <h3 className="text-xl text-black font-semibold">
                                    {item?.question}
                                </h3>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <p className="px-2 py-1 border w-fit rounded bg-orange-500 text-white">
                                    A{i + 1}
                                </p>
                                <p className="text-[16px]">
                                    {item?.answers[0]?.answer}
                                </p>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
};
