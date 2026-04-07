"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import TextField from "@/app/components/Common/TextField";
import { addUnits } from "@/Redux/hook/unitHook";
import { FormDataClass } from "@/Utils/FormDataClass";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

const page = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { unit, error } = useSelector((state) => state.unit);
    const [form] = useState(
        new FormDataClass({
            name: "",
            description: "",
            abbr: "",
        }),
    );

    const handleChange = (e) => {
        form.setFieldData(e.target.name, e.target.value);
    };

    const handelSubmit = async (e) => {
        e.preventDefault();
        const value = form.getFormData();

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
            const res = await dispatch(addUnits(value)).unwrap();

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

                    router.push("/admin/units");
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
            <Breadcrumb
                firstValue="Unit Section"
                mainValue="Home / Vendor Dashboard / Units / Add Unit"
            />

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Add New Unit
                    </h2>

                    <form onSubmit={handelSubmit} className="space-y-2">
                        <TextField
                            label="Unit Name"
                            name="name"
                            placeholder="Enter your unit name here."
                            type="text"
                            handleChange={handleChange}
                            error={error?.errors.name[0]}
                        />
                        <TextField
                            label="Unit Abbr"
                            name="abbr"
                            placeholder="Enter your unit abbr here."
                            type="text"
                            handleChange={handleChange}
                            error={error?.errors.abbr[0]}
                        />

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Unit Description
                            </label>
                            <textarea
                                placeholder="Enter category description..."
                                name="description"
                                onChange={handleChange}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                            ></textarea>
                        </div>

                        <Button name="Add New Unit" />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default page;
