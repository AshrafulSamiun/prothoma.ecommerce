import Image from "next/image";
import Link from "next/link";

export const Offer = () => {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative bg-[#F3F3F3] rounded-lg overflow-hidden flex flex-col md:flex-row items-center shadow-sm p-1 group ">
                        {/* LEFT TEXT */}
                        <div className="p-8 w-full md:w-3/5 z-10 text-center md:text-left transition-transform duration-500 group-hover:scale-[1.03]">
                            <p className="text-sm font-semibold text-gray-700">
                                Save up to{" "}
                                <span className="text-[#F97316]">50% off</span>
                            </p>
                            <h2 className="text-3xl md:text-4xl font-bold text-black mt-2 mb-6">
                                Women&apos;s collection
                            </h2>
                            <Link
                                href={`/collection/women-fashion/4`}
                                className="inline-flex items-center bg-[#F3854C] hover:bg-[#EA580C] text-white font-semibold py-3 px-8 rounded-md transition-colors duration-300 mt-2"
                            >
                                SHOP NOW
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 ml-2"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </Link>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="relative w-full md:w-2/5 h-64 flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03]">
                            <Image
                                src="/card-girl.png"
                                alt="Woman wearing a white zip-up top"
                                fill
                                className="h-full w-full object-cover object-top"
                            />
                        </div>

                        {/* BACKGROUND CIRCLE */}
                        <div className="hidden md:block absolute inset-0 z-0 pointer-events-none transition-transform duration-500 group-hover:scale-[1.3]">
                            <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[380px] h-[380px] border-[16px] border-[#FDEFE6] rounded-full"></div>
                        </div>
                    </div>

                    <div className="relative bg-[#F3F3F3] rounded-lg overflow-hidden flex flex-col md:flex-row items-center shadow-sm p-1 group">
                        <div className="p-8 w-full md:w-3/5 z-10 text-center md:text-left transition-transform duration-500 group-hover:scale-[1.03]">
                            <p className="text-sm font-semibold text-gray-700">
                                Save up to{" "}
                                <span className="text-[#F97316]">50% off</span>
                            </p>
                            <h2 className="text-3xl md:text-4xl font-bold text-black mt-2 mb-6">
                                {`Men's`} <br className="hidden md:block" />{" "}
                                collection
                            </h2>
                            <Link
                                href={`/collection/mens-fashion/5`}
                                className="inline-flex items-center bg-[#F3854C] hover:bg-[#EA580C] text-white font-semibold py-3 px-8 rounded-md transition-colors duration-300 mt-2"
                            >
                                SHOP NOW
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 ml-2"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </Link>
                        </div>

                        <div className="relative w-full md:w-2/5 h-64 flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03]">
                            <Image
                                src="/card-boy.png"
                                alt="Man wearing a black shirt and a baseball cap"
                                fill
                                className="h-full w-full object-cover object-top"
                            />
                        </div>

                        <div className="hidden md:block absolute inset-0 z-0 pointer-events-none transition-transform duration-500 group-hover:scale-[1.3]">
                            <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[380px] h-[380px] border-[16px] border-[#FDEFE6] rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
