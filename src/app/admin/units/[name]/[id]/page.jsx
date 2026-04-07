"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { getSingleUnits, updateUnit } from "@/Redux/hook/unitHook";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { ListButton } from "@/app/components/Common/list-button";

const page = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { unit, error } = useSelector((state) => state.unit);
    const { id } = useParams();

    const { handleSubmit, register, reset } = useForm({
        defaultValues: {
            name: "",
            abbr: "",
            description: "",
        },
    });

    useEffect(() => {
        if (unit?.unit) {
            reset({
                name: unit.unit.name || "",
                abbr: unit.unit.abbr || "",
                description: unit.unit.description || "",
            });
        }
    }, [unit, reset]);

    const onSubmit = async (data) => {
        const res = await dispatch(updateUnit({ id, input: data })).unwrap();
        if (res?.status) {
            toast.success(res?.message);
            router.push("/admin/units");
        }

        if (res?.status === false) {
            toast.error(res?.message);
        }
    };

    useEffect(() => {
        dispatch(getSingleUnits(id));
    }, [dispatch, id]);

    return (
        <div>
            <div className="flex justify-between">
                <div>
                    <Breadcrumb
                        firstValue="Unit Section"
                        mainValue={`Home / Vendor Dashboard / Unit / ${unit?.unit?.name}`}
                    />
                </div>
                <div>
                    <ListButton route="/admin/units" text=" Units List" />
                </div>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded p-8">
                    <h2 className="md:text-lg text-md text-center uppercase font-semibold text-gray-800 mb-6">
                        Update Unit
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-2"
                    >
                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Unit Name
                            </label>
                            <input
                                name="name"
                                {...register("name")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your unit name here."
                            />
                            {error?.errors?.name?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.name[0]}
                                </p>
                            ) : null}
                        </div>

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Unit Abbr
                            </label>
                            <input
                                name="abbr"
                                {...register("abbr")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                type="text"
                                placeholder="Enter your unit abbr here."
                            />
                            {error?.errors?.abbr?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.abbr[0]}
                                </p>
                            ) : null}
                        </div>

                        <div>
                            <label className="block mt-2 md:ml-2 ml-1 md:text-sm text-xs text-gray-700 mb-1">
                                Unit Description
                            </label>
                            <textarea
                                name="description"
                                {...register("description")}
                                className="w-full border rounded-lg border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                placeholder="Enter category description..."
                            ></textarea>
                            {error?.errors?.description?.[0] ? (
                                <p className="ml-1 text-xs text-red-500 md:text-sm">
                                    {error.errors.description[0]}
                                </p>
                            ) : null}
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full rounded bg-orange-500 px-5 py-2 text-white hover:bg-orange-600"
                            >
                                Update Unit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default page;
