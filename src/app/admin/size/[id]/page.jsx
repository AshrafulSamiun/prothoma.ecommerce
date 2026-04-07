"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { getSingleSize, updateSize } from "@/modules/size/api-state/size-hook";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { ListButton } from "@/app/components/Common/list-button";

const Page = () => {
    const { id } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { sizes, error } = useSelector((state) => state.size);

    useEffect(() => {
        dispatch(getSingleSize(id));
    }, [dispatch, id]);

    const { handleSubmit, reset, register, control } = useForm({
        defaultValues: {
            name: "",
            code: "",
            status: "",
        },
    });

    useEffect(() => {
        if (sizes?.size?.id) {
            reset({
                name: sizes?.size?.name || "",
                code: sizes?.size?.code || "",
                status:
                    sizes?.size?.status !== null &&
                    sizes?.size?.status !== undefined
                        ? String(sizes.size.status)
                        : "",
            });
        }
    }, [reset, sizes]);

    const onSubmit = async (data) => {
        const res = await dispatch(updateSize({ id, input: data })).unwrap();
        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/size");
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
                        firstValue="Size Section"
                        mainValue={`Home / Vendor Dashboard / Sizes / ${sizes?.size?.name}`}
                    />
                </div>
                <div>
                    <ListButton route="/admin/size" text=" Sizes List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Update Size
                    </h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Size Name
                            </label>
                            <input
                                name="name"
                                {...register("name")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your size name here."
                            />
                            {error?.errors?.name?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.name[0]}
                                </p>
                            ) : null}
                        </div>

                        <DropdownReactHookFrom
                            control={control}
                            label="Size Status"
                            name="status"
                            options={[
                                { id: 1, label: "Active" },
                                { id: 0, label: "Inactive" },
                            ]}
                            placeholder="Select a Status"
                        />

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Size Code
                            </label>
                            <input
                                name="code"
                                {...register("code")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your size code here."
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
                                Update Size
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Page;
