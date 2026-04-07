"use client";

import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { ListButton } from "@/app/components/Common/list-button";
import { getSingleBlog, updateBlogs } from "@/Redux/hook/blogHook";
import JoditEditor from "jodit-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const EditBlogViews = () => {
    const editor = useRef(null);
    const dispatch = useDispatch();
    const router = useRouter();
    const { currentBlog, error } = useSelector((state) => state.blog);
    const { id } = useParams();

    const { setValue, watch, register, handleSubmit, control, reset } = useForm(
        {
            defaultValues: {
                title: "",
                short_description: "",
                content: "",
                is_published: false,
                blog_image: null,
            },
        },
    );

    useEffect(() => {
        dispatch(getSingleBlog(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (!currentBlog?.id) {
            return;
        }

        reset({
            title: currentBlog.title || "",
            short_description: currentBlog.short_description || "",
            content: currentBlog.content || "",
            is_published: Boolean(currentBlog.is_published),
            blog_image: null,
        });
    }, [currentBlog, reset]);

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("short_description", data.short_description || "");
        formData.append("content", data.content || "");
        formData.append("is_published", data.is_published ? "1" : "0");

        if (data.blog_image && data.blog_image.length > 0) {
            formData.append("blog_image", data.blog_image[0]);
        }

        const res = await dispatch(
            updateBlogs({ id: String(id), input: formData }),
        ).unwrap();

        if (res?.status) {
            toast.success(res.message || "Blog updated successfully.");
            router.push("/admin/blogs");
        } else {
            toast.error(res?.message || "Blog update failed.");
        }
    };

    return (
        <div>
            <div className="flex justify-between">
                <Breadcrumb
                    firstValue="Blog Section"
                    mainValue={`Home / Vendor Dashboard / Blogs / ${currentBlog?.title || "Edit Blog"}`}
                />
                <div>
                    <ListButton route="/admin/blogs" text="Blogs List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-4 md:p-6">
                <div className="w-full max-w-5xl bg-white shadow-lg rounded p-5 md:p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Update Blog
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                    Blog Title
                                </label>
                                <input
                                    {...register("title")}
                                    placeholder="Enter blog title"
                                    className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                />
                                {error?.errors?.title?.[0] ? (
                                    <p className="ml-1 text-xs text-red-500 md:text-sm">
                                        {error.errors.title[0]}
                                    </p>
                                ) : null}
                            </div>

                            <div className="space-y-3 flex justify-between  items-start">
                                <div>
                                    <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                        Blog Image
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        {...register("blog_image")}
                                        className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>
                                {currentBlog?.image_url ? (
                                    <div className="relative h-28 w-28 overflow-hidden rounded-lg border border-gray-200">
                                        <Image
                                            src={currentBlog.image_url}
                                            alt={
                                                currentBlog.title ||
                                                "Blog image"
                                            }
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ) : null}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                    Short Description
                                </label>
                                <textarea
                                    rows={3}
                                    {...register("short_description")}
                                    placeholder="Write a short blog description"
                                    className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                    Blog Content
                                </label>
                                <Controller
                                    name="content"
                                    control={control}
                                    render={() => (
                                        <JoditEditor
                                            ref={editor}
                                            value={watch("content")}
                                            onChange={(newContent) =>
                                                setValue("content", newContent)
                                            }
                                        />
                                    )}
                                />
                            </div>

                            <div className="md:col-span-2 flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-3">
                                <input
                                    id="is_published"
                                    type="checkbox"
                                    {...register("is_published")}
                                    className="h-4 w-4"
                                />
                                <label
                                    htmlFor="is_published"
                                    className="text-sm text-gray-700"
                                >
                                    Publish this blog
                                </label>
                            </div>
                        </div>

                        <Button name="Update Blog" />
                    </form>
                </div>
            </div>
        </div>
    );
};
