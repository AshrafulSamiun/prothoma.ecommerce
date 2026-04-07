"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { addColor } from "../../api-state/color-hook";
import { FormDataClass } from "@/Utils/FormDataClass";
import TextField from "@/app/components/Common/TextField";
import Dropdown from "@/app/components/Common/Dropdown";
import Button from "@/app/components/Common/Button";
import { ListButton } from "@/app/components/Common/list-button";

export const AddColorView = () => {
    const dispatch = useDispatch();
    const { error } = useSelector((state) => state.color);
    const router = useRouter();
    const [form] = useState(
        new FormDataClass({
            name: "",
            code: "",
            status: "",
        })
    );

    const handleChange = (e) => {
        form.setFieldData(e.target.name, e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = form.getFormData();

        Swal.fire({
            title: "Are you sure?",
            html: `<p>Do you want to submit this form?</p>`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, submit it!",
        }).then(async (result) => {
            const res = await dispatch(addColor(data)).unwrap();
            if (result.isConfirmed && res?.status === true) {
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

                    router.push("/admin/color");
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
                    timer: 1200,
                    showConfirmButton: false,
                });
            }
        });
    };

    return (
        <div>
            <div className="flex justify-between">
                <div>
                    <Breadcrumb
                        firstValue="Color Section"
                        mainValue="Home / Vendor Dashboard / Colors / Add Color"
                    />
                </div>
                <div>
                    <ListButton route="/admin/color" text=" Colors List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Add New Color
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-2">
                        <TextField
                            label="Color Name"
                            name="name"
                            placeholder="Enter your color name here."
                            type="text"
                            handleChange={handleChange}
                            error={error?.errors?.name?.[0]}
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
                            label="Color Status"
                            name="status"
                        />

                        <TextField
                            label="Color Code"
                            name="code"
                            placeholder="Enter your color code here."
                            type="text"
                            handleChange={handleChange}
                            error={error?.errors?.code?.[0]}
                        />

                        <Button name="Add New Color" />
                    </form>
                </div>
            </div>
        </div>
    );
};
