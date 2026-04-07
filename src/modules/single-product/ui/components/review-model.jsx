import { singleProduct } from "@/Redux/hook/productHook";
import { addReview } from "@/Redux/hook/reviewHook";
import { UploadCloud, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReactStarsRating from "react-awesome-stars-rating";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export const ReviewModel = ({ open, onClose, productId }) => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [imageFiles, setImageFiles] = useState([]);

    if (!open) return null;

    const handleRemoveImage = (index) => {
        const files = Array.from(imageFiles);
        files.splice(index, 1);
        setImageFiles(files);
    };
    const handleSubmit = async () => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            router.push(
                `/login?redirect=${encodeURIComponent(
                    window.location.pathname
                )}`
            );
            return;
        }

        const res = await dispatch(
            addReview({
                id: productId,
                input: {
                    rating,
                    comment,
                },
            })
        ).unwrap();

        if (res?.message === "Review submitted") {
            toast.success(res?.message);
            dispatch(singleProduct(productId));
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-xl rounded bg-white p-6 shadow-lg">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold mt-3">
                        Give your Review
                    </h2>

                    <button
                        onClick={onClose}
                        className="mt-4 rounded-full cursor-pointer p-2 hover:bg-gray-200"
                    >
                        <X />
                    </button>
                </div>

                <div>
                    <ReactStarsRating
                        className="flex items-center justify-center gap-3"
                        onChange={(value) => setRating(value)}
                        value={rating}
                    />

                    <div className="mt-3 flex flex-col">
                        <label className="block mt-2 text-gray-700 mb-1">
                            Comment
                        </label>
                        <textarea
                            onChange={(e) => setComment(e.target.value)}
                            className="h-24 border border-gray-400 rounded focus:outline-none p-3"
                            placeholder="Enter your exprience here."
                        ></textarea>
                    </div>

                    <div className="mt-9">
                        <label
                            htmlFor="product_images"
                            className="flex flex-col items-center justify-center w-full min-h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                        >
                            {imageFiles && imageFiles.length > 0 ? (
                                <div className="flex flex-wrap gap-2 justify-center p-2">
                                    {Array.from(imageFiles).map(
                                        (image, index) => (
                                            <div
                                                key={index}
                                                className="relative group"
                                            >
                                                <Image
                                                    src={URL.createObjectURL(
                                                        image
                                                    )}
                                                    alt={`Preview ${index}`}
                                                    width={100}
                                                    height={100}
                                                    className="object-cover rounded-lg"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemoveImage(index)
                                                    }
                                                    className="absolute top-1 right-1 bg-black/50 hover:bg-black text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        )
                                    )}
                                </div>
                            ) : (
                                <>
                                    <UploadCloud className="h-8 w-8 mb-2 text-gray-400" />
                                    <p className="text-sm text-gray-600">
                                        Click to upload or drag and drop
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        PNG, JPG up to 2MB
                                    </p>
                                </>
                            )}

                            <input
                                type="file"
                                name="product_images"
                                id="product_images"
                                multiple
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => setImageFiles(e.target.files)}
                            />
                        </label>
                    </div>

                    <button
                        onClick={() => handleSubmit()}
                        className="mt-5 w-full bg-orange-500 py-2 text-white rounded"
                    >
                        Add Review
                    </button>
                </div>
            </div>
        </div>
    );
};
