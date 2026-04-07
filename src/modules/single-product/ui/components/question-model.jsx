import { addQuestion } from "@/Redux/hook/q&aHook";
import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export const QuestionModel = ({ open, onClose, productId }) => {
    if (!open) return null;
    const [question, setQuestion] = useState("");
    const dispatch = useDispatch();

    const handelQuestion = async () => {
        const data = {
            product_id: productId,
            question,
        };

        const res = await dispatch(addQuestion(data)).unwrap();

        if (res?.success) {
            toast.success(res?.message);
            onClose();
        }

        if (res?.success === false) {
            toast.success(res?.message);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-xl rounded bg-white p-6 shadow-lg">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold mt-3">
                        Ask Your Question
                    </h2>

                    <button
                        onClick={onClose}
                        className="mt-4 rounded-full cursor-pointer p-2 hover:bg-gray-200"
                    >
                        <X />
                    </button>
                </div>

                <div className="flex flex-col">
                    <label className="w-full mb-2">Write your question</label>
                    <input
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Write your question"
                        className="w-full rounded border border-gray-300 bg-white py-2 pl-4 pr-10
                 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-transparent"
                    />
                </div>

                <div
                    onClick={() => handelQuestion()}
                    className="w-full flex items-center justify-end"
                >
                    <button className="px-5 py-3 bg-orange-500 text-white rounded mt-5">
                        Add Question
                    </button>
                </div>
            </div>
        </div>
    );
};
