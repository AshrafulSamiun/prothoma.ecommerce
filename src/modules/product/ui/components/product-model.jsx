"use client";
import { useRef, useState } from "react";
import Stepper from "./stepper";
import { ProductVariant } from "./product-variant";
import { Suppliers } from "./supplier";
import { Inventory } from "./inventory";
import { Images } from "./images";
import { useDispatch } from "react-redux";
import { addProductVariant } from "../../server/Hooks/varient-hook";
import { toast } from "sonner";

export const ProductModel = ({ productName, name, setOpenModel }) => {
    const dispatch = useDispatch();
    const [variant_id, setVariant_id] = useState("");
    const [open, setOpen] = useState(true);
    const [step, setStep] = useState(1);
    const variantFormRef = useRef();

    const steps = ["Product Variant", "Supplier", "Inventory", "Images"];

    const addVariant = async (data) => {
        try {
            const formData = new FormData();

            formData.append("product_id", productName);
            formData.append("sku", data.sku);
            formData.append("color_id", data.color_id);
            formData.append("size_id", data.size_id);
            formData.append("cost_price", data.cost_price);
            formData.append("selling_price", data.selling_price);
            formData.append("barcode", data.barcode);
            formData.append("opening_stock", data.opening_stock);
            formData.append("opening_cost_price", data.opening_cost_price);

            const res = await dispatch(addProductVariant(formData)).unwrap();

            if (res.status) {
                setVariant_id(res?.variant?.id);
                toast.success(res.message);
                setStep(2);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        open && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center h-screen w-screen z-50 p-2 md:p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] md:h-[85vh] flex flex-col relative overflow-hidden">
                    {/* Close Button */}
                    <button
                        onClick={() => setOpenModel(false)}
                        className="absolute p-2 cursor-pointer top-3 right-3 text-gray-500 hover:text-gray-700 hover:bg-orange-100 rounded-full h-9 w-9 z-10 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>

                    {/* Stepper */}
                    <div className="px-4 md:px-8 pt-4 md:pt-6 pb-2">
                        <Stepper steps={steps} currentStep={step} />
                    </div>

                    {/* Content Area - Fixed Height */}
                    <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-2">
                        {step === 1 && (
                            <ProductVariant
                                ref={variantFormRef}
                                addVariant={addVariant}
                            />
                        )}
                        {step === 2 && (
                            <Suppliers id={variant_id} setStep={setStep} />
                        )}
                        {step === 3 && <Inventory id={variant_id} />}
                        {step === 4 && (
                            <Images id={variant_id} setOpenModel={setOpenModel} />
                        )}
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex justify-between items-center px-4 md:px-8 py-3 md:py-4 border-t border-gray-200 bg-gray-50">
                        {step > 1 ? (
                            <button
                                type="button"
                                onClick={() => setStep(step - 1)}
                                className="px-4 md:px-6 py-2 md:py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors text-xs md:text-sm"
                            >
                                Back
                            </button>
                        ) : (
                            <div></div>
                        )}

                        {step < steps.length && (
                            <button
                                type="button"
                                onClick={() => {
                                    if (step === 1) {
                                        variantFormRef.current.submitForm();
                                    } else {
                                        setStep(step + 1);
                                    }
                                }}
                                className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg text-xs md:text-sm"
                            >
                                Next
                            </button>
                        )}

                        {step === steps.length && (
                            <button
                                type="button"
                                onClick={() => setOpenModel(false)}
                                className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg text-xs md:text-sm"
                            >
                                Finish
                            </button>
                        )}
                    </div>
                </div>
            </div>
        )
    );
};
