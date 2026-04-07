"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import {
    getAllCity,
    getAllCountry,
    getAllState,
    getSingleLocation,
    updateLocation,
} from "@/Redux/hook/locationHook";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const EditLocationViews = () => {
    const { id } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { locations, country, city, state } = useSelector(
        (state) => state.location,
    );

    const { handleSubmit, register, control, reset, watch } = useForm({
        defaultValues: {
            name: "",
            code: "",
            type: "",
            address: "",
            city_id: "",
            state_id: "",
            country_id: "",
            phone: "",
            manager_name: "",
            is_active: "",
        },
    });

    useEffect(() => {
        dispatch(getSingleLocation(id));
        dispatch(getAllCountry());
        dispatch(getAllState());
        dispatch(getAllCity(watch("state_id")));
    }, [watch("state_id")]);

    useEffect(() => {
        if (locations?.data) {
            reset({
                name: locations.data.name || "",
                code: locations.data.code || "",
                type: locations.data.type || "",
                address: locations.data.address || "",
                city_id: locations.data.city_id || "",
                state_id: locations.data.state_id || "",
                country_id: locations.data.country_id || "",
                phone: locations.data.phone || "",
                manager_name: locations.data.manager_name || "",
                is_active: locations.data.is_active || "",
            });
        }
    }, [locations, reset]);

    const onSubmit = async (data) => {
        const res = await dispatch(
            updateLocation({ id, input: data }),
        ).unwrap();

        if (res?.success) {
            toast.success(res.message);
            router.push("/admin/location");
        }

        if (res?.success === false) {
            toast.error(res.message);
        }
    };

    return (
        <div>
            <Breadcrumb
                firstValue="Location Section"
                mainValue="Home / Vendor Dashboard / Location / Edit Location"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="w-full max-w-3xl mx-auto bg-white shadow rounded p-8">
                    <h2 className="text-sm md:text-xl text-center uppercase font-semibold text-gray-800 mb-6">
                        Edit New Location
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 mb-2 md:mb-4">
                        <InputReactHookForm
                            label="Name"
                            control={control}
                            name="name"
                            placeholder="Enter your location name"
                        />

                        <InputReactHookForm
                            label="Location Code"
                            control={control}
                            name="code"
                            placeholder="Enter your location code"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Location Type"
                            name="type"
                            options={[
                                {
                                    id: "warehouse",
                                    name: "Warehouse",
                                },
                                {
                                    id: "outlet",
                                    name: "Outlet",
                                },
                                {
                                    id: "store",
                                    name: "Store",
                                },
                            ]}
                        />

                        <InputReactHookForm
                            label="Manager Name"
                            control={control}
                            name="manager_name"
                            placeholder="Enter your manager name"
                        />

                        <InputReactHookForm
                            label="Manager Phone"
                            control={control}
                            name="phone"
                            placeholder="Enter your manager phone"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Country"
                            name="country_id"
                            options={country?.countries}
                        />
                        <DropdownReactHookFrom
                            control={control}
                            label="State"
                            name="state_id"
                            options={state?.provinces}
                        />
                        <DropdownReactHookFrom
                            control={control}
                            label="City"
                            name="city_id"
                            options={city?.data}
                        />

                        <div>
                            <label className="block mb-1 text-xs md:text-sm text-gray-700 font-medium">
                                Address
                            </label>
                            <textarea
                                {...register("address")}
                                placeholder="Enter supplier address"
                                className="border border-gray-300 text-xs md:text-sm w-full rounded px-3 py-2 focus:outline-none"
                            />
                        </div>

                        <DropdownReactHookFrom
                            control={control}
                            label="Status"
                            name="is_active"
                            options={[
                                {
                                    id: 1,
                                    name: "Active",
                                },
                                {
                                    id: 0,
                                    name: "Inactive",
                                },
                            ]}
                        />
                    </div>

                    <Button name="Edit New Location" />
                </div>
            </form>
        </div>
    );
};
