"use client";
import { brandsForFrontend } from "@/Redux/hook/frontendHook";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const Brand = () => {
    const dispatch = useDispatch();
    const { brands } = useSelector((state) => state.frontend);

    useEffect(() => {
        dispatch(brandsForFrontend());
    }, []);

    return (
        <section className="py-12">
            <div className="flex flex-wrap justify-center items-center gap-y-8 md:gap-y-0 md:gap-x-12 px-4 md:flex-nowrap">
                {brands?.map((b, i) => (
                    <div
                        key={i}
                        className="relative w-1/2 sm:w-1/3 md:w-1/5 max-h-24 md:max-h-32 flex justify-center"
                    >
                        <Image
                            width={100}
                            height={100}
                            src={b.image_url}
                            alt={b.name}
                            className="grayscale opacity-60 hover:opacity-100 transition-all duration-300"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};
