"use client";
import { StarIcon } from "lucide-react";
import { useState } from "react";
import { ReviewModel } from "./review-model";
import dayjs from "dayjs";

export const Review = ({ productId, review }) => {
    const [open, setOpen] = useState(false);

    const ratingCounts = [1, 2, 3, 4, 5].reduce((acc, star) => {
        acc[star] = review?.reviews_list?.filter(
            (r) => Number(r.rating) === star
        ).length;
        return acc;
    }, {});

    return (
        <div className="text-gray-600 border p-5 grid grid-cols-1 md:grid-cols-2 gap-5 border-gray-400 rounded">
            <div>
                <div className="flex items-center gap-5">
                    <h3 className="text-4xl font-semibold text-black">
                        {review?.average_rating}
                    </h3>
                    <div>
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <StarIcon
                                    key={i}
                                    className={
                                        i <= Number(review?.average_rating)
                                            ? "fill-yellow-500 text-yellow-500"
                                            : "text-yellow-500"
                                    }
                                />
                            ))}
                        </div>
                        <p className="text-md mt-1 font-semibold">
                            Based on {review?.total_reviews}{" "}
                            {Number(review?.total_reviews) > 1
                                ? "Ratings"
                                : "Rating"}
                        </p>
                    </div>
                </div>
                <hr className="border-[1px] rounded-full border-gray-400 mt-3" />

                <div className="w-full mt-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Review this product
                    </h2>
                    <p className="text-gray-500 text-sm mb-4">
                        Let other customers know what you think
                    </p>

                    {/* Rating Rows */}
                    <div className="space-y-3">
                        {[5, 4, 3, 2, 1].map((star) => {
                            const count = ratingCounts[star] || 0;
                            const percentage = review?.total_reviews
                                ? (count / review?.total_reviews) * 100
                                : 0;

                            return (
                                <div
                                    key={star}
                                    className="flex items-center gap-2"
                                >
                                    <span className="w-10">{star}★</span>

                                    <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                        <div
                                            className={`h-2 rounded-full ${
                                                star >= 4
                                                    ? "bg-green-600"
                                                    : star === 3
                                                    ? "bg-yellow-500"
                                                    : star === 2
                                                    ? "bg-orange-400"
                                                    : "bg-red-500"
                                            }`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>

                                    <span className="w-6 text-gray-600 text-sm">
                                        {count}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <button
                        onClick={() => setOpen(true)}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 mt-5 rounded font-semibold"
                    >
                        Write Review
                    </button>
                </div>
            </div>
            <div className="space-y-2 overflow-y-auto h-[400px]">
                {review?.reviews_list?.map((item, i) => (
                    <div
                        key={i}
                        className="flex items-start gap-3 border border-gray-400 p-3 rounded"
                    >
                        <div>
                            <h2 className="text-5xl text-black border py-2 px-4 border-gray-400 rounded">
                                J
                            </h2>
                        </div>
                        <div className="w-full">
                            <div className="flex items-center justify-between w-full">
                                <div>
                                    <h4 className="text-lg text-black font-semibold capitalize">
                                        {item?.user?.name}
                                    </h4>
                                    <p className="text-sm font-semibold">
                                        {dayjs(item?.created_at).format(
                                            "MMM DD, YYYY"
                                        )}
                                    </p>
                                </div>
                                <div>
                                    <div className="flex items-center">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <StarIcon
                                                key={i}
                                                className={
                                                    i <= Number(item?.rating)
                                                        ? "fill-yellow-500 text-yellow-500 size-4"
                                                        : "text-yellow-500 size-4"
                                                }
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p>{item?.comment}</p>
                        </div>
                    </div>
                ))}
            </div>

            {open && (
                <ReviewModel
                    productId={productId}
                    open={open}
                    onClose={() => setOpen(false)}
                />
            )}
        </div>
    );
};
