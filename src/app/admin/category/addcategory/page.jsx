"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import Dropdown from "@/app/components/Common/Dropdown";
import TextField from "@/app/components/Common/TextField";
import {
    addCategory,
    getAllCategory,
    getAllCategoryWithouttrashed,
} from "@/Redux/hook/categoryHook";
import { clearCategoryState } from "@/Redux/Reducer/categoryReducer";
import { FormDataClass } from "@/Utils/FormDataClass";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

const page = () => {
    const dispatch = useDispatch();
    const route = useRouter();
    const [imageFile, setImageFile] = useState(null);
    const { category, categories, error } = useSelector(
        (state) => state.category,
    );
    const [form] = useState(
        new FormDataClass({
            name: "",
            description: "",
            status: "",
            level: "",
            parent_id: "",
        }),
    );

    useEffect(() => {
        dispatch(getAllCategoryWithouttrashed());
    }, []);

    const handleChange = (e) => {
        form.setFieldData(e.target.name, e.target.value);
    };

    const handelSubmit = (e) => {
        e.preventDefault();
        const value = form.getFormData();

        const formData = new FormData();

        // append text fields
        Object.keys(value).forEach((key) => {
            if (value[key] !== "" && value[key] !== null) {
                formData.append(key, value[key]);
            }
        });
        // console.log(formData);
        // return;

        // append file
        if (imageFile) {
            formData.append("category_image", imageFile);
        }

        Swal.fire({
            title: "Are you sure?",
            html: `
             <p>Do you want to submit this form?</p>
                `,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, submit it!",
        }).then(async (result) => {
            dispatch(clearCategoryState());
            dispatch(addCategory(formData));
            if (result.isConfirmed && category?.status === true) {
                Swal.fire({
                    title: "Submitting...",
                    text: "Please wait while we process your request.",
                    allowOutsideClick: false,
                    didOpen: () => {
                        Swal.showLoading();
                    },
                });

                try {
                    // 🧠 Simulate API or async call
                    await new Promise((resolve) => setTimeout(resolve, 1500));

                    // ✅ Success message
                    Swal.fire({
                        title: "Submitted!",
                        text: "Your form has been successfully submitted.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false,
                    });

                    route.push("/admin/category");
                } catch (error) {
                    // ❌ Error message
                    Swal.fire({
                        title: "Error!",
                        text: "Something went wrong while submitting.",
                        icon: "error",
                        confirmButtonColor: "#d33",
                    });
                }
            } else {
                Swal.fire({
                    title: "Cancelled",
                    text: "Form submission was cancelled.",
                    icon: "info",
                    timer: 200,
                    showConfirmButton: false,
                });
            }
        });
    };

    const handelImage = (e) => {
        const file = e.target.files[0];
        setImageFile(file);
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Category Section"
                mainValue="Home / Vendor Dashboard / Category / Add Category"
            />

            <div className="bg-gray-50 px-3 py-4 md:px-6">
                <div className="mx-auto w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-6">
                    <h2 className="mb-5 text-center text-base font-semibold  tracking-wide text-gray-800 md:text-lg">
                        Add New Category
                    </h2>

                    <form
                        onSubmit={handelSubmit}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                        <TextField
                            label="Category Name"
                            name="name"
                            placeholder="Enter your category name here."
                            type="text"
                            error={error?.errors?.name[0]}
                            handleChange={handleChange}
                        />

                        <Dropdown
                            array={[
                                {
                                    id: 0,
                                    name: "Parent Level",
                                },
                                {
                                    id: 1,
                                    name: "Child Level",
                                },
                            ]}
                            handleChange={handleChange}
                            label="Level"
                            name="level"
                        />

                        <Dropdown
                            array={categories?.categories}
                            handleChange={handleChange}
                            label="Parent Category"
                            name="parent_id"
                        />
                        <Dropdown
                            array={[
                                {
                                    id: 1,
                                    name: "Active",
                                },
                                {
                                    id: 0,
                                    name: "Inactive",
                                },
                            ]}
                            handleChange={handleChange}
                            label="Category Status"
                            name="status"
                        />

                        <div>
                            <label className="mb-1 block text-xs font-medium text-gray-700 md:text-sm">
                                Category Description
                            </label>
                            <textarea
                                placeholder="Enter category description..."
                                name="description"
                                onChange={handleChange}
                                className="min-h-18 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            ></textarea>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-gray-700 md:text-sm">
                                Category Image
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                name="category_image"
                                className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-orange-600"
                                onChange={handelImage}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <Button name="Add New Category" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default page;
