"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
    ArchiveRestoreIcon,
    EllipsisVertical,
    EyeIcon,
    TrashIcon,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {
    deleteCategory,
    getAllCategory,
    reStoreCategory,
} from "@/Redux/hook/categoryHook";
import { useRouter } from "next/navigation";
import Badge from "../Common/badge";
import { toast } from "sonner";
import Pagination from "../Common/pagination";

const CategoryTable = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [page, setPage] = useState(1);
    const { categories, isLoading } = useSelector((state) => state.category);

    useEffect(() => {
        dispatch(getAllCategory(page));
    }, [page]);

    const handelDelete = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Are you want to delete ${name}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await dispatch(deleteCategory(id)).unwrap();
                if (res?.status) {
                    dispatch(getAllCategory());
                    Swal.fire({
                        title: "Deleted!",
                        text: `${name} has been deleted.`,
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false,
                    });
                }
            }
        });
    };

    const viewCategory = (id, slug) => {
        router.push(`/admin/category/${slug}/${id}`);
    };

    return (
        <div className="bg-gray-50 flex justify-center ">
            <div className="w-full max-w-5xl bg-white shadow-lg rounded overflow-hidden md:pb-5 pb-0">
                <div className="w-full overflow-x-auto p-10">
                    {isLoading ? (
                        <table className="min-w-[700px] overflow-x-auto w-full border-collapse text-xs md:text-sm">
                            <tbody>
                                {[1, 2, 3, 4].map((i) => (
                                    <tr key={i} className="border-t">
                                        {[...Array(6)].map((_, j) => (
                                            <td
                                                key={j}
                                                className="px-1 py-1 md:px-2 md:py-2 animate-pulse"
                                            >
                                                <div className="h-5 bg-gray-200 rounded w-full"></div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : !categories?.categories?.length ? (
                        <div className="text-center py-12 text-gray-500 text-lg">
                            No products found 😢
                        </div>
                    ) : (
                        <table className="w-full border-collapse text-xs md:text-sm">
                            <thead className="bg-gray-100">
                                <tr className="text-left text-gray-600 uppercase text-[8px] md:text-sm">
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Image
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Category Name
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Level
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Parent Category
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2">
                                        Status
                                    </th>
                                    <th className="px-1 py-1 md:px-2 md:py-2 text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories?.categories?.map((cate) => (
                                    <tr
                                        key={cate?.id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >
                                        <td className="px-1 py-1 md:px-2 md:py-2">
                                            {cate?.image_url && (
                                                <Image
                                                    src={cate?.image_url}
                                                    alt={cate?.name}
                                                    width={50}
                                                    height={50}
                                                    className="rounded-lg object-cover w-10 h-10 md:w-12 md:h-12"
                                                />
                                            )}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 md:py-2 font-medium md:text-sm text-[9px] text-gray-800">
                                            {cate?.name}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 md:py-2 font-medium md:text-sm text-[9px] text-gray-600">
                                            {cate?.level === "0"
                                                ? "Parent Level"
                                                : "Child Level"}
                                        </td>
                                        <td className="px-1 py-1 md:px-2 md:py-2 font-medium text-gray-600">
                                            <Badge
                                                text={
                                                    cate?.parent_id === null
                                                        ? cate?.name
                                                        : categories?.categories?.find(
                                                              (item) =>
                                                                  Number(
                                                                      item.id,
                                                                  ) ===
                                                                  Number(
                                                                      cate?.parent_id,
                                                                  ),
                                                          )?.name
                                                }
                                            />
                                        </td>
                                        <td className="px-1 py-1 md:px-2 md:py-2 font-medium">
                                            <Badge
                                                text={
                                                    cate?.deleted_at
                                                        ? "Deleted"
                                                        : "Active"
                                                }
                                                variant={
                                                    cate?.deleted_at
                                                        ? "danger"
                                                        : "success"
                                                }
                                            />
                                        </td>
                                        <td className="px-1 py-1 md:px-2 md:py-2 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        viewCategory(
                                                            cate?.id,
                                                            cate?.slug,
                                                        )
                                                    }
                                                    type="button"
                                                    className="bg-orange-500 rounded w-6 h-6 md:w-9 md:h-9 flex items-center justify-center cursor-pointer"
                                                >
                                                    <EyeIcon
                                                        size={15}
                                                        color="white"
                                                    />
                                                </button>
                                                {cate?.deleted_at ? (
                                                    <button
                                                        onClick={async () => {
                                                            const res =
                                                                await dispatch(
                                                                    reStoreCategory(
                                                                        cate?.id,
                                                                    ),
                                                                ).unwrap();

                                                            if (res.status) {
                                                                toast.success(
                                                                    res?.message,
                                                                );
                                                                await dispatch(
                                                                    getAllCategory(),
                                                                );
                                                            }

                                                            if (!res.status) {
                                                                toast.error(
                                                                    res?.message,
                                                                );
                                                            }
                                                        }}
                                                        type="button"
                                                        className="bg-green-500 hover:bg-green-600 rounded w-6 h-6 md:w-9 md:h-9 flex items-center justify-center cursor-pointer"
                                                    >
                                                        <ArchiveRestoreIcon
                                                            size={15}
                                                            color="white"
                                                        />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() =>
                                                            handelDelete(
                                                                cate?.id,
                                                                cate?.name,
                                                            )
                                                        }
                                                        type="button"
                                                        className="bg-orange-500 rounded w-6 h-6 md:w-9 md:h-9 flex items-center justify-center cursor-pointer"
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
                    currentPage={categories?.pagination?.current_page}
                    totalPages={categories?.pagination?.last_page}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
};

export default CategoryTable;
