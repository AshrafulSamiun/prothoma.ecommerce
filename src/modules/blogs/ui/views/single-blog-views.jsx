"use client";
import { getSingleBlog } from "@/Redux/hook/blogHook";
import dayjs from "dayjs";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const SingleBlogViews = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const { blogs } = useSelector((state) => state.blog);
    const id = params.id;

    useEffect(() => {
        dispatch(getSingleBlog(id));
    }, [id]);

    console.log(blogs);
    return (
        <div className="container mx-auto max-w-4xl px-4 py-8">
            {/* Blog Image */}
            <div className="w-full overflow-hidden rounded-lg">
                <Image
                    className="rounded object-cover"
                    src={blogs?.image_url}
                    alt={blogs?.title || "blog image"}
                    width={1200}
                    height={500}
                    priority
                />
            </div>

            {/* Blog Title */}
            <h1 className="mt-6 text-3xl font-bold text-gray-900">
                {blogs?.title}
            </h1>

            {/* Meta Info */}
            <p className="mt-2 text-sm text-gray-500">
                {dayjs(blogs?.created_at).format("DD MMMM YYYY")}
            </p>

            {/* Short Description */}
            <h4 className="mt-7 text-lg font-semibold text-gray-800">
                Short Description
            </h4>
            <p className="mt-2 text-gray-700 leading-relaxed">
                {blogs?.short_description}
            </p>

            {/* Blog Content */}
            <div
                className="mt-5"
                dangerouslySetInnerHTML={{ __html: blogs?.content }}
            />
        </div>
    );
};
