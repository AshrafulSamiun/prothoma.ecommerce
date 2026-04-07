import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import {
    addAddress,
    getAllAddress,
    getBillingAddress,
    getShippingAddress,
} from "@/Redux/hook/addressHook";
import { getAllCountry } from "@/Redux/hook/countryHook";
import { provinceByCountry } from "@/Redux/hook/provinceHook";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const ShippingAddressAdd = ({
    setIsShippingAddressOpen,
    isShippingAddressOpen,
    type,
}) => {
    const dispatch = useDispatch();
    const { countrys } = useSelector((state) => state.country);
    const { provinces } = useSelector((state) => state.province);
    const { address, error } = useSelector((state) => state.address);

    useEffect(() => {
        dispatch(getAllCountry());
        dispatch(provinceByCountry(1));
    }, []);

    const {
        control,
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            full_name: "",
            address_line1: "",
            address_line2: "",
            phone: "",
            country_id: "",
            state_id: "",
            city: "",
            postal_code: "",
        },
    });

    useEffect(() => {
        if (countrys?.length) {
            const defaultCountry = countrys.find(
                (item) => Number(item.id) === 14
            );

            if (defaultCountry) {
                reset((prev) => ({
                    ...prev,
                    country_id: defaultCountry.id,
                }));
            }
        }
    }, [countrys, reset]);

    const onSubmit = async (data) => {
        const user_id = localStorage.getItem("userId");
        const newData = {
            user_id,
            ...data,
            is_default: "1",
            address_type: type === "Shipping Address" ? "1" : "2",
        };
        const res = await dispatch(addAddress(newData)).unwrap();
        if (res?.status) {
            dispatch(getBillingAddress(user_id));
            dispatch(getShippingAddress(user_id));
            dispatch(getAllAddress(user_id));
            toast.success(res?.message);
        }
        setIsShippingAddressOpen(!isShippingAddressOpen);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded w-full max-h-[500px] overflow-y-auto max-w-2xl shadow-lg relative">
                <div className="flex items-center justify-between">
                    <h5 className="text-[18px] font-semibold">{type}</h5>

                    <div
                        onClick={() =>
                            setIsShippingAddressOpen(!isShippingAddressOpen)
                        }
                        className="hover:bg-gray-300 w-fit p-2 rounded-full duration-500 "
                    >
                        <X className="text-gray-500" />
                    </div>
                </div>

                <div>
                    <form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
                        <div className="w-full">
                            <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                Title
                            </p>
                            <input
                                type="text"
                                {...register("full_name")}
                                placeholder="Enter your address title"
                                className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                            />
                        </div>
                        <div className="w-full mt-3">
                            <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                Address Line 1
                            </p>
                            <input
                                type="text"
                                {...register("address_line1")}
                                placeholder="Enter your address"
                                className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                            />
                        </div>

                        <div className="w-full mt-3">
                            <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                Address Line 2
                            </p>
                            <input
                                type="text"
                                {...register("address_line2")}
                                placeholder="Enter your address"
                                className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                            />
                        </div>

                        <div className="w-full mt-3">
                            <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                Phone Number
                            </p>
                            <input
                                type="text"
                                {...register("phone")}
                                placeholder="Enter your phone number."
                                className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="w-full mt-3">
                                <DropdownReactHookFrom
                                    control={control}
                                    label="Country"
                                    name="country_id"
                                    placeholder="Select a Country"
                                    options={countrys}
                                />
                            </div>

                            <div className="w-full mt-3">
                                <DropdownReactHookFrom
                                    control={control}
                                    label="State"
                                    name="state_id"
                                    placeholder="Select a State"
                                    options={provinces}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="w-full mt-3">
                                <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                    City
                                </p>
                                <input
                                    type="text"
                                    {...register("city")}
                                    placeholder="Enter your city name."
                                    className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                                />
                            </div>

                            <div className="w-full mt-3">
                                <p className="text-[16px] text-gray-700 font-semibold font-sans">
                                    Postal Code
                                </p>
                                <input
                                    type="text"
                                    {...register("postal_code")}
                                    placeholder="Enter your postal code."
                                    className="w-full py-2 rounded border border-gray-400 focus:border-0 px-3"
                                />
                            </div>
                        </div>

                        <div className="flex items-end justify-end mt-6">
                            <button
                                type="submit"
                                className="bg-orange-500 rounded px-4 py-2 text-white font-sans font-semibold text-md"
                            >
                                Add Address
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
