"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { editColor, getColorById } from "@/modules/color/api-state/color-hook";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { ListButton } from "@/app/components/Common/list-button";

const Page = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const router = useRouter();
    const { colors, error } = useSelector((state) => state.color);

    useEffect(() => {
        dispatch(getColorById(id));
    }, [dispatch, id]);

    const { handleSubmit, reset, register, control } = useForm({
        defaultValues: {
            name: "",
            status: "",
            code: "",
        },
    });

    useEffect(() => {
        if (colors?.color?.id) {
            reset({
                name: colors?.color?.name || "",
                status:
                    colors?.color?.status !== null &&
                    colors?.color?.status !== undefined
                        ? String(colors.color.status)
                        : "",
                code: colors?.color?.code || "",
            });
        }
    }, [reset, colors]);

    const onSubmit = async (data) => {
        const res = await dispatch(editColor({ id, input: data })).unwrap();
        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/color");
        }

        if (res?.status === false) {
            toast.error(res?.message);
        }
    };

    return (
        <div>
            <div className="flex justify-between">
                <div>
                    <Breadcrumb
                        firstValue="Color Section"
                        mainValue={`Home / Vendor Dashboard / Colors / ${colors?.color?.name}`}
                    />
                </div>
                <div>
                    <ListButton route="/admin/color" text=" Colors List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Update Color
                    </h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Color Name
                            </label>
                            <input
                                name="name"
                                {...register("name")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your color name here."
                            />
                            {error?.errors?.name?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.name[0]}
                                </p>
                            ) : null}
                        </div>

                        <DropdownReactHookFrom
                            control={control}
                            label="Color Status"
                            name="status"
                            options={[
                                { id: 1, label: "Active" },
                                { id: 0, label: "Inactive" },
                            ]}
                            placeholder="Select a Status"
                        />

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Color Code
                            </label>
                            <input
                                name="code"
                                {...register("code")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your color code here."
                            />
                            {error?.errors?.code?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.code[0]}
                                </p>
                            ) : null}
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full rounded bg-orange-500 px-5 py-2 text-white hover:bg-orange-600"
                            >
                                Update Color
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Page;
