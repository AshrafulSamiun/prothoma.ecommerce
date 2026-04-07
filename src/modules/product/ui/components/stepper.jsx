"use client";
import { Check } from "lucide-react";

export default function Stepper({ steps, currentStep }) {
    return (
        <div className="w-full mx-auto">
            {/* Desktop Stepper */}
            <div className="hidden md:flex items-center justify-between w-full">
                {steps.map((step, index) => (
                    <div key={index} className="flex items-center w-full">
                        <div className="flex flex-col items-center">
                            <div
                                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 
                                ${
                                    index + 1 < currentStep
                                        ? "bg-orange-500 border-orange-500 text-white"
                                        : index + 1 === currentStep
                                        ? "bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-200"
                                        : "border-gray-300 text-gray-400"
                                }`}
                            >
                                {index + 1 < currentStep ? (
                                    <Check size={18} />
                                ) : (
                                    index + 1
                                )}
                            </div>
                            <span
                                className={`mt-2 text-xs font-medium whitespace-nowrap ${
                                    index + 1 <= currentStep
                                        ? "text-orange-600"
                                        : "text-gray-400"
                                }`}
                            >
                                {step}
                            </span>
                        </div>

                        {index !== steps.length - 1 && (
                            <div
                                className={`flex-1 h-1 mx-3 rounded-full transition-all duration-300 ${
                                    index + 1 < currentStep
                                        ? "bg-orange-500"
                                        : "bg-gray-200"
                                }`}
                            ></div>
                        )}
                    </div>
                ))}
            </div>

            {/* Mobile Stepper */}
            <div className="md:hidden">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">
                        Step {currentStep} of {steps.length}
                    </span>
                    <span className="text-xs font-medium text-orange-600">
                        {steps[currentStep - 1]}
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full transition-all duration-300"
                        style={{
                            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                        }}
                    ></div>
                </div>
                <div className="flex justify-between mt-2">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium transition-all duration-300 ${
                                index + 1 < currentStep
                                    ? "bg-orange-500 text-white"
                                    : index + 1 === currentStep
                                    ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                                    : "bg-gray-200 text-gray-500"
                            }`}
                        >
                            {index + 1 < currentStep ? (
                                <Check size={14} />
                            ) : (
                                index + 1
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
