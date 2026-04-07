"use client";
import { latestBlogForFrontend } from "@/Redux/hook/frontendHook";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import dayjs from "dayjs";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Blogs = () => {
    const dispatch = useDispatch();
    const { blogs } = useSelector((state) => state.frontend);
    const nextRef = useRef(null);
    const prevRef = useRef(null);

    useEffect(() => {
        dispatch(latestBlogForFrontend());
    }, []);

    return (
        <section className="blog-section">
            <div className="text-center py-12">
                <h4 className="text-lg font-medium text-orange-600 uppercase tracking-wider">
                    From the Blog
                </h4>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                    Fashion for you
                </h2>
                <div className="w-20 h-1 bg-orange-600 rounded-2xl mx-auto mt-4"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={24}
                    navigation={{
                        nextEl: nextRef.current,
                        prevEl: prevRef.current,
                    }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.nextEl = nextRef.current;
                        swiper.params.navigation.prevEl = prevRef.current;
                    }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1280: { slidesPerView: 4 },
                    }}
                    loop
                >
                    {blogs?.map((item, i) => {
                        return (
                            <SwiperSlide key={i}>
                                <div className="blog-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl">
                                    <Link
                                        href={`/blog/${item.slug}/${item.id}`}
                                        className="hover:text-blue-600 transition-colors"
                                    >
                                        <div className="classic-effect">
                                            <div className="relative blog-image h-56 overflow-hidden">
                                                <Image
                                                    fill
                                                    src={item.image_url}
                                                    className="w-full h-full object-cover hover:opacity-70 inset-0 bg-red/80 "
                                                    alt="Fashion blog post"
                                                />
                                            </div>
                                            <span></span>
                                        </div>
                                    </Link>
                                    <div className="p-6">
                                        <h4 className="text-sm text-gray-500 mb-2">
                                            {dayjs(item.created_at).format(
                                                "DD MMMM YYYY"
                                            )}
                                        </h4>
                                        <Link
                                            href={`/blog/${item.slug}/${item.id}`}
                                            className="hover:text-blue-600 transition-colors"
                                        >
                                            <p className="font-semibold text-lg mb-4 line-clamp-2">
                                                {item.title}
                                            </p>
                                        </Link>
                                        <p className="text-sm mb-4 line-clamp-2">
                                            {item.short_description}
                                        </p>
                                        <hr className="border-gray-200 my-4" />
                                        <h6 className="text-sm text-gray-600">
                                            by: John Dio, 2 Comments
                                        </h6>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                <div
                    ref={prevRef}
                    className="swiper-button-prev absolute top-1/2 left-[-20px] -translate-y-1/2 z-20
               w-10 h-10 bg-white rounded-full shadow flex items-center justify-center"
                >
                    <ChevronLeft className="rotate-180 text-orange-500" />
                </div>

                <div
                    ref={nextRef}
                    className="swiper-button-next absolute top-1/2 right-[-20px] -translate-y-1/2 z-20
               w-10 h-10 bg-white rounded-full shadow flex items-center justify-center"
                >
                    <ChevronLeft className="text-orange-500" />
                </div>
            </div>

            {/* View More Button */}
            <div className="text-center mt-12">
                <Link
                    href="/blog"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-500 transition-colors"
                >
                    View More Articles
                    <svg
                        className="ml-2 -mr-1 h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </Link>
            </div>
        </section>
    );
};
