"use client";
import { brandsForFrontend } from "@/Redux/hook/frontendHook";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const OurPartner = () => {
    const dispatch = useDispatch();
    const { brands } = useSelector((state) => state.frontend);

    useEffect(() => {
        dispatch(brandsForFrontend());
    }, []);

    if (!brands || brands.length === 0) return null;

    return (
        <section className="py-16 px-4 bg-[#f5f5b7]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="font-black text-3xl md:text-5xl text-red-600">
                        Our Partners
                    </h2>
                    <div className="flex items-center justify-center mt-3 space-x-2">
                        <div className="flex space-x-1">
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        </div>
                        <div className="h-[2px] w-54 bg-red-600"></div>
                        <div className="flex space-x-1">
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        </div>
                    </div>
                    <p className="text-stone-900 mt-4 max-w-3xl mx-auto font-bold">
                        We collaborate with leading brands and partners to bring
                        you the best products and services.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center items-center gap-y-8 md:gap-y-0 md:gap-x-12 md:flex-nowrap">
                    {brands?.map((b, i) => (
                        <div
                            key={i}
                            className="w-1/2 sm:w-1/3 md:w-1/5 flex justify-center"
                        >
                            <div className="relative w-32 h-24 md:w-70 md:h-48 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 hover:shadow-lg transition-shadow duration-300">
                                <Image
                                    width={200}
                                    height={80}
                                    src={b.image_url}
                                    alt={b.name}
                                    className="object-contain  opacity-80 hover:opacity-100 transition-all duration-300"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
