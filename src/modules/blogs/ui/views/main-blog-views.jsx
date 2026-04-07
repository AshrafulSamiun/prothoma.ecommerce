"use client";

import { getAllBlogForFrontend } from "@/Redux/hook/blogHook";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const MainBlogViews = () => {
    const dispatch = useDispatch();
    const { blogs } = useSelector((state) => state.blog);

    useEffect(() => {
        dispatch(getAllBlogForFrontend());
    }, [dispatch]);

    console.log(blogs);

    return (
        <div>
            <div className="bg-gray-50 py-8 mt-3 text-center">
                <h2 className="text-3xl font-semibold uppercase">Blog</h2>
                <p className="text-md font-semibold uppercase">Home / Blogs</p>
            </div>

            <div className="container mx-auto">
                <div className="grid grid-cols-4 gap-3 items-center justify-center py-5">
                    {blogs?.map((item, i) => {
                        return (
                            <div
                                key={i}
                                className="blog-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
                            >
                                <Link
                                    href={`/blog/${item.slug}/${item.id}`}
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    <div className="classic-effect">
                                        <div className="relative blog-image h-56 overflow-hidden">
                                            <Image
                                                fill
                                                src={item.image_url}
                                                className="w-full h-full object-cover hover:opacity-70 inset-0 bg-red/80 "
                                                alt="Fashion blog post"
                                            />
                                        </div>
                                        <span></span>
                                    </div>
                                </Link>
                                <div className="p-6">
                                    <h4 className="text-sm text-gray-500 mb-2">
                                        {dayjs(item.created_at).format(
                                            "DD MMMM YYYY"
                                        )}
                                    </h4>
                                    <Link
                                        href={`/blog/${item.slug}/${item.id}`}
                                        className="hover:text-blue-600 transition-colors"
                                    >
                                        <p className="font-semibold text-lg mb-4 line-clamp-2">
                                            {item.title}
                                        </p>
                                    </Link>
                                    <p className="text-sm mb-4 line-clamp-2">
                                        {item.short_description}
                                    </p>
                                    <hr className="border-gray-200 my-4" />
                                    <h6 className="text-sm text-gray-600">
                                        by: John Dio, 2 Comments
                                    </h6>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
