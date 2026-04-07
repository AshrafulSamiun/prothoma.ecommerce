import Badge from "@/app/components/Common/badge";
import Pagination from "@/app/components/Common/pagination";
import { deleteBlogs, getAllBlog, restoreBlog } from "@/Redux/hook/blogHook";
import { ArchiveRestoreIcon, EyeIcon, TrashIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

export const BlogTable = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const { adminBlogs, pagination, isLoading } = useSelector(
        (state) => state.blog,
    );

    useEffect(() => {
        dispatch(getAllBlog(page));
    }, [dispatch, page]);

    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            html: `Do you want to delete <b>${name}</b>?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (!result.isConfirmed) return;

        try {
            const res = await dispatch(deleteBlogs(id)).unwrap();

            if (res?.status) {
                await dispatch(getAllBlog(page));
                Swal.fire({
                    title: "Deleted!",
                    html: `<b>${name}</b> has been deleted.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            }
        } catch (error) {
            Swal.fire({
                title: "Error!",
                text: error?.message || error?.data?.message || "Something went wrong",
                icon: "error",
            });
        }
    };

    return (
        <div className="bg-gray-50 flex justify-center">
            <div className="w-full max-w-6xl bg-white shadow-lg rounded overflow-hidden md:pb-5 m-2">
                <div className="w-full overflow-x-auto">
                    {isLoading ? (
                        <table className="min-w-[900px] w-full border-collapse text-xs md:text-sm">
                            <tbody>
                                {[1, 2, 3, 4].map((i) => (
                                    <tr key={i} className="border-t">
                                        {[...Array(6)].map((_, j) => (
                                            <td
                                                key={j}
                                                className="px-2 py-2 animate-pulse"
                                            >
                                                <div className="h-5 bg-gray-200 rounded w-full"></div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : adminBlogs?.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 text-lg">
                            No blogs found.
                        </div>
                    ) : (
                        <table className="min-w-[900px] w-full border-collapse text-xs md:text-sm">
                            <thead className="bg-blue-300">
                                <tr className="text-left text-gray-700 uppercase text-[9px] md:text-sm">
                                    <th className="px-2 py-2">Image</th>
                                    <th className="px-2 py-2">Blog Title</th>
                                    <th className="px-2 py-2">Slug</th>
                                    <th className="px-2 py-2">Published</th>
                                    <th className="px-2 py-2">Created At</th>
                                    <th className="px-2 py-2 text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {adminBlogs.map((item) => (
                                    <tr
                                        key={item?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-2 py-2">
                                            <div className="relative h-12 w-12 md:h-14 md:w-14 overflow-hidden rounded-lg bg-gray-100">
                                                {item?.image_url ? (
                                                    <Image
                                                        src={item.image_url}
                                                        alt={item?.title || "Blog image"}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                ) : null}
                                            </div>
                                        </td>
                                        <td className="px-2 py-2 text-[10px] md:text-sm text-gray-800">
                                            {item?.title}
                                        </td>
                                        <td className="px-2 py-2 text-[10px] md:text-sm text-gray-700">
                                            {item?.slug}
                                        </td>
                                        <td className="px-2 py-2">
                                            <Badge
                                                text={
                                                    item?.is_published
                                                        ? "Published"
                                                        : "Draft"
                                                }
                                                variant={
                                                    item?.is_published
                                                        ? "success"
                                                        : "warning"
                                                }
                                            />
                                        </td>
                                        <td className="px-2 py-2 text-[10px] md:text-sm text-gray-700">
                                            {item?.created_at
                                                ? new Date(item.created_at).toLocaleDateString()
                                                : "-"}
                                        </td>
                                        <td className="px-2 py-2 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        router.push(
                                                            `/admin/blogs/${item.slug}/${item.id}`,
                                                        )
                                                    }
                                                    type="button"
                                                    className="bg-blue-500 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center"
                                                >
                                                    <EyeIcon size={15} color="white" />
                                                </button>
                                                {item?.deleted_at ? (
                                                    <button
                                                        onClick={async () => {
                                                            const res =
                                                                await dispatch(
                                                                    restoreBlog(
                                                                        item.id,
                                                                    ),
                                                                ).unwrap();

                                                            if (res?.message) {
                                                                await dispatch(
                                                                    getAllBlog(
                                                                        page,
                                                                    ),
                                                                );
                                                                Swal.fire({
                                                                    title: "Restored!",
                                                                    html: `<b>${item.title}</b> has been restored.`,
                                                                    icon: "success",
                                                                    timer: 1500,
                                                                    showConfirmButton: false,
                                                                });
                                                            }
                                                        }}
                                                        type="button"
                                                        className="bg-green-500 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center"
                                                    >
                                                        <ArchiveRestoreIcon
                                                            size={15}
                                                            color="white"
                                                        />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                item.id,
                                                                item.title,
                                                            )
                                                        }
                                                        type="button"
                                                        className="bg-orange-500 rounded w-6 h-6 md:w-7 md:h-7 flex items-center justify-center"
                                                    >
                                                        <TrashIcon
                                                            size={15}
                                                            color="white"
                                                        />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
                <Pagination
                    currentPage={pagination?.current_page}
                    totalPages={pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};
