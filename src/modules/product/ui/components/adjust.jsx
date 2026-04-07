import Button from "@/app/components/Common/Button";
import { DropdownReactHookFrom } from "@/app/components/Common/hook-form-dropdown";
import { InputReactHookForm } from "@/app/components/Common/hook-form-input";
import { adjust, getAllLocationWithTrush } from "@/Redux/hook/locationHook";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const Adjust = ({ id, text, setOpen }) => {
    const dispatch = useDispatch();
    const { locations, adjustment } = useSelector((state) => state.location);

    useEffect(() => {
        dispatch(getAllLocationWithTrush());
    }, []);

    const { handleSubmit, control, register } = useForm({
        defaultValues: {
            location_id: "",
            type: "",
            quantity: "",
            note: "",
        },
    });

    const onSubmit = async (data) => {
        const input = { ...data, variant_id: id };
        const res = await dispatch(adjust(input)).unwrap();

        if (res?.message === "Stock adjusted successfully.") {
            toast.success(res?.message);
            setOpen(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center h-screen w-screen z-[60] p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden relative">
                {/* Header */}
                <div className={`px-6 py-4 ${text === "adjust In" ? "bg-gradient-to-r from-green-500 to-green-400" : "bg-gradient-to-r from-red-500 to-red-400"}`}>
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-white capitalize">{text}</h2>
                        <button
                            onClick={() => setOpen(false)}
                            className="p-1.5 cursor-pointer text-white hover:bg-white/20 rounded-full transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <DropdownReactHookFrom
                            control={control}
                            label="Location"
                            name="location_id"
                            options={locations?.data?.data}
                            placeholder="Select Location"
                        />

                        <DropdownReactHookFrom
                            control={control}
                            label="Type"
                            name="type"
                            options={[
                                { id: "adjustment_in", label: "Adjustment In" },
                                { id: "adjustment_out", label: "Adjustment Out" },
                            ]}
                            placeholder="Select Type"
                        />

                        <InputReactHookForm
                            control={control}
                            label="Quantity"
                            name="quantity"
                            placeholder="Enter quantity"
                        />

                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Note
                            </label>
                            <textarea
                                rows={3}
                                {...register("note")}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                                placeholder="Enter your note"
                            ></textarea>
                        </div>

                        <div className="pt-2">
                            <Button name="Submit Adjustment" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
