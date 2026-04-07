"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { bannerSlider } from "@/Redux/hook/frontendHook";
import Link from "next/link";

export const Banner = () => {
    const slides = ["/banner1.png", "/banner2.png"];
    const dispatch = useDispatch();
    const { banners } = useSelector((state) => state.frontend);

    useEffect(() => {
        dispatch(bannerSlider());
    }, []);

    return (
        <div className="relative">
            <Swiper
                modules={[Navigation, Pagination]}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                pagination={{
                    clickable: true,
                    bulletClass: "my-bullet",
                    bulletActiveClass: "my-bullet-active",
                }}
                loop={true}
                spaceBetween={30}
                slidesPerView={1}
            >
                {banners?.data?.map((img, i) => (
                    <SwiperSlide key={i}>
                        <div
                            className="relative w-full md:h-[500px] h-[200px] rounded overflow-hidden flex items-center justify-center"
                            style={{
                                backgroundImage: `url(${img.image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            <div className="absolute inset-0 bg-black/50" />

                            <div className="relative z-10 max-w-xl px-6 text-white text-center flex flex-col items-center">
                                <h2 className="text-2xl md:text-4xl font-bold mb-3">
                                    {img.title}
                                </h2>
                                <p className="text-sm md:text-base text-gray-200 mb-5">
                                    {img.description}
                                </p>
                                <Link
                                    href={img.button.link}
                                    className="bg-orange-500 hover:bg-orange-600 transition md:px-6 px-4 py-2 rounded text-md font-semibold"
                                >
                                    {img.button.text}
                                </Link>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Next */}
            <div className="custom-next absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer z-10">
                <svg width="32" height="32" viewBox="0 0 24 24">
                    <path
                        d="M10 6l6 6-6 6"
                        stroke="#ff751f"
                        strokeWidth="2"
                        fill="none"
                    />
                </svg>
            </div>

            {/* Custom Prev */}
            <div className="custom-prev absolute top-1/2 left-4 -translate-y-1/2 cursor-pointer z-10">
                <svg width="32" height="32" viewBox="0 0 24 24">
                    <path
                        d="M14 6l-6 6 6 6"
                        stroke="#ff751f"
                        strokeWidth="2"
                        fill="none"
                    />
                </svg>
            </div>
        </div>
    );
};
