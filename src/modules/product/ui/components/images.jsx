"use client";

import Image from "next/image";
import { UploadCloud, X, ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useParams } from "next/navigation";
import {
    addImage,
    getVarientImage,
    deleteImage,
} from "../../server/Hooks/varient-hook";
import { baseURL } from "@/Redux/hook/authHook";
import { toast } from "sonner";
import Swal from "sweetalert2";

export const Images = ({ id, setOpenModel }) => {
    const [imageFiles, setImageFiles] = useState([]);
    const [uploadedImages, setUploadedImages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(false);
    const dispatch = useDispatch();
    const { productName } = useParams();
    const imageUrl = baseURL.replace("/api", "/");

    const { register, handleSubmit, reset } = useForm();

    const fetchUploadedImages = async () => {
        if (!id) return;
        setIsFetching(true);

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/product_varient/${id}/images`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error(`HTTP error: ${res.status}`);
            }

            const data = await res.json();
            console.log("API Response:", data);

            let images = [];

            // Handle case where API returns array directly like [{}, {}]
            if (Array.isArray(data)) {
                images = data;
            }
            // Handle case where API returns { status: true, 0: {}, 1: {} }
            else if (data && typeof data === "object") {
                // Check if it has numeric keys (array-like)
                const keys = Object.keys(data);
                const isArrayLike = keys.every((k) => !isNaN(parseInt(k)));

                if (isArrayLike) {
                    images = Object.values(data).filter(
                        (item) => typeof item === "object",
                    );
                } else if (
                    data.product_images &&
                    Array.isArray(data.product_images)
                ) {
                    images = data.product_images;
                } else if (data.data && Array.isArray(data.data)) {
                    images = data.data;
                }
            }

            console.log("Processed images:", images);
            setUploadedImages(images);
        } catch (error) {
            console.error("Failed to fetch images:", error);
            setUploadedImages([]);
        } finally {
            setIsFetching(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchUploadedImages();
        }
    }, [id]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        const newImages = files.map((file) => ({
            file,
            is_primary: false,
            status: true,
        }));

        setImageFiles((prev) => [...prev, ...newImages]);
    };

    const handleRemoveImage = (index) => {
        const updated = [...imageFiles];
        updated.splice(index, 1);
        setImageFiles(updated);
    };

    const handlePrimaryChange = (index) => {
        const updated = imageFiles.map((img, i) => ({
            ...img,
            is_primary: i === index,
        }));

        setImageFiles(updated);
    };

    const onSubmit = async () => {
        if (imageFiles.length === 0) return;

        setIsLoading(true);

        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();

            formData.append("product_id", productName);
            formData.append("variant_id", id);

            imageFiles.forEach((img, index) => {
                formData.append(
                    `variant_images[${index}][variant_image]`,
                    img.file,
                );

                formData.append(
                    `variant_images[${index}][is_primary]`,
                    img.is_primary ? 1 : 0,
                );

                formData.append(
                    `variant_images[${index}][status]`,
                    img.status ? 1 : 0,
                );
            });

            const res = await fetch(`${baseURL}/product-images`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const data = await res.json();

            if (data?.status) {
                toast.success(data?.message || "Images uploaded successfully");
                setImageFiles([]);
                reset();
                await fetchUploadedImages();
            } else {
                toast.error(data?.message || "Failed to upload images");
            }
        } catch (error) {
            console.error("Upload error:", error);
            toast.error("Failed to upload images");
        } finally {
            setIsLoading(false);
        }
    };

    const getImageUrl = (img) => {
        if (!img) return "/placeholder.png";
        // alert(`${imageUrl}${img.image.path}`);

        if (img.image && img.image.path) {
            return `${imageUrl}${img.image.path}`;
        }
        if (img.variant_image) return img.variant_image;
        if (img.image_url) return img.image_url;
        if (img.image) return img.image;
        if (img.url) return img.url;
        if (img.src) return img.src;
        if (img.path) return `${imageUrl}${img.path}`;
        return img;
    };

    const handleDeleteImage = async (imageId) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        });

        if (!result.isConfirmed) return;

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/product-images/${imageId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (data?.status) {
                toast.success("Image deleted successfully");
                await fetchUploadedImages();
            } else {
                toast.error(data?.message || "Failed to delete image");
            }
        } catch (error) {
            console.error("Delete error:", error);
            toast.error("Failed to delete image");
        }
    };

    return (
        <div className="py-2 space-y-4">
            {/* Uploaded Images Section */}
            {isFetching ? (
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>
            ) : uploadedImages.length > 0 ? (
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xs font-semibold text-gray-600 uppercase">
                            Uploaded Images ({uploadedImages.length})
                        </h4>
                        <button
                            type="button"
                            onClick={fetchUploadedImages}
                            className="text-xs text-orange-500 hover:text-orange-600 font-medium"
                        >
                            Refresh
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl">
                        {uploadedImages.map((img, index) => (
                            <div
                                key={img.id || index}
                                className="relative group"
                            >
                                <div className="relative border-2 border-gray-200 rounded-xl p-1.5 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                                    <Image
                                        src={getImageUrl(img)}
                                        alt={`Uploaded ${index + 1}`}
                                        width={80}
                                        height={80}
                                        className="object-cover rounded-lg w-20 h-20"
                                        onError={(e) => {
                                            e.target.src = "/placeholder.png";
                                        }}
                                    />
                                    {(img.is_primary == 1 ||
                                        img.is_primary === true) && (
                                        <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-medium whitespace-nowrap">
                                            Primary
                                        </span>
                                    )}
                                </div>
                                {img.id && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDeleteImage(img.id)
                                        }
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600 z-10"
                                        title="Delete image"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            {/* Upload Form */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <label
                    htmlFor="variant_images"
                    className="flex flex-col items-center justify-center w-full min-h-40 md:min-h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-orange-400 hover:bg-orange-50/30 transition-all duration-300"
                >
                    {imageFiles.length > 0 ? (
                        <div className="w-full p-3 md:p-4">
                            <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
                                {imageFiles.map((img, index) => (
                                    <div key={index} className="relative group">
                                        <div className="relative border-2 border-gray-200 rounded-xl p-1.5 md:p-2 bg-white shadow-sm hover:shadow-md transition-shadow">
                                            <Image
                                                src={URL.createObjectURL(
                                                    img.file,
                                                )}
                                                alt="preview"
                                                width={80}
                                                height={80}
                                                className="object-cover rounded-lg w-16 h-16 md:w-20 md:h-20"
                                            />

                                            {/* Remove Button */}
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    handleRemoveImage(index);
                                                }}
                                                className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                                            >
                                                <X size={12} />
                                            </button>

                                            {/* Primary Badge */}
                                            {img.is_primary && (
                                                <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-[9px] md:text-[10px] px-1.5 py-0.5 rounded-full font-medium">
                                                    Primary
                                                </span>
                                            )}
                                        </div>

                                        {/* Primary Checkbox */}
                                        <div className="mt-1.5 flex items-center justify-center">
                                            <label className="flex items-center gap-1 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={img.is_primary}
                                                    onChange={() =>
                                                        handlePrimaryChange(
                                                            index,
                                                        )
                                                    }
                                                    className="w-3.5 h-3.5 text-orange-500 rounded border-gray-300 focus:ring-orange-400"
                                                />
                                                <span className="text-[10px] md:text-xs text-gray-600">
                                                    Primary
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                ))}

                                {/* Add More Button */}
                                <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-2 cursor-pointer hover:border-orange-400 hover:bg-orange-50/30 transition-colors min-w-[80px] md:min-w-[96px] h-[80px] md:h-[96px]">
                                    <div className="text-center">
                                        <UploadCloud className="h-6 w-6 md:h-8 md:w-8 mx-auto text-gray-400" />
                                        <span className="text-[10px] md:text-xs text-gray-500 mt-1 block">
                                            Add More
                                        </span>
                                    </div>
                                    <input
                                        type="file"
                                        id="variant_images"
                                        multiple
                                        {...register("variant_images")}
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="bg-orange-100 rounded-full p-4 mb-3">
                                <UploadCloud className="h-10 w-10 md:h-12 md:w-12 text-orange-400" />
                            </div>
                            <p className="text-sm md:text-base text-gray-700 font-medium">
                                Click to upload more images
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 mt-1">
                                PNG, JPG up to 2MB
                            </p>
                            <p className="text-[10px] md:text-xs text-gray-400 mt-1">
                                Drag and drop files here
                            </p>
                        </>
                    )}

                    {imageFiles.length === 0 && (
                        <input
                            type="file"
                            id="variant_images"
                            multiple
                            {...register("variant_images")}
                            onChange={handleImageChange}
                            className="hidden"
                        />
                    )}
                </label>

                {imageFiles.length > 0 && (
                    <div className="mt-4 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setImageFiles([]);
                                reset();
                            }}
                            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors text-xs md:text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg text-xs md:text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <svg
                                        className="animate-spin h-4 w-4"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="none"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                    Uploading...
                                </>
                            ) : (
                                <>Upload Images ({imageFiles.length})</>
                            )}
                        </button>
                    </div>
                )}
            </form>

            {/* Empty State */}
            {!isFetching &&
                uploadedImages.length === 0 &&
                imageFiles.length === 0 && (
                    <div className="text-center py-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-3">
                            <ImageIcon className="h-8 w-8 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500">
                            No images uploaded yet
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                            Upload images to see them here
                        </p>
                    </div>
                )}
        </div>
    );
};
