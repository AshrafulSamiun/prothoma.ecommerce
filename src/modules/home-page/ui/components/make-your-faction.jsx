import Image from "next/image";
import Link from "next/link";

export const MakeYourFaction = () => {
    return (
        <section className="relative bg-gray-800 py-2 sm:py-20 lg:py-15 overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0">
                <div
                    className="absolute top-[112%] left-0 transform -translate-y-1/2 -rotate-90 origin-top-left hidden lg:block"
                    style={{ left: "-10px" }}
                >
                    <h1 className="text-8xl md:text-8xl font-extrabold text-gray-200/5 tracking-[0.05em]">
                        FASHION
                    </h1>
                </div>
                <div className="absolute bottom-10 right-[28%] w-32 h-32 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    {/* <!-- Image and SVG for mobile: stacked and centered --> */}
                    <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative mb-8 lg:mb-0">
                        <div className="relative flex flex-col items-center justify-center w-full">
                            {/* <!-- SVG circle text: larger on mobile --> */}
                            <div className="relative text-xs font-medium tracking-widest uppercase text-white/50 w-48 h-48 sm:w-[300px] sm:h-[300px] lg:absolute lg:w-[450px] lg:h-[450px]">
                                <svg
                                    viewBox="0 0 100 100"
                                    className="animate-spin-slow fill-current w-full h-full"
                                >
                                    <defs>
                                        <path
                                            id="circle"
                                            d=" M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0 "
                                        ></path>
                                    </defs>
                                    <text fontSize="5.2" dy="1.9">
                                        <textPath xlinkHref="#circle">
                                            SUMMER COLLECTION ARRIVALS• SUMMER
                                            COLLECTION ARRIVALS•
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                            {/* <!-- Image inside border circle: smaller on mobile --> */}
                            <div className="relative mt-[-11rem] sm:mt-[0rem] lg:mt-6 w-40 h-40 sm:w-72 sm:h-72 lg:absolute lg:w-[380px] lg:h-[380px] sm:w-[420px] sm:h-[420px] border-[10px] sm:border-[20px] lg:border-[35px] border-orange-400/20 rounded-full flex items-center justify-center">
                                <Image
                                    fill
                                    src="/fashion-girl.png"
                                    alt="Fashion model in white dress"
                                    className="relative z-10 max-w-[120px] sm:max-w-xs md:max-w-sm lg:max-w-none mx-auto"
                                />
                            </div>
                        </div>
                    </div>

                    {/* <!-- Text content --> */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left">
                        <p className="font-semibold text-orange-400">
                            New Arrivals
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3 leading-tight">
                            Make Your Fashion Story Unique Every Day
                        </h2>
                        <p className="text-gray-300 mt-6 max-w-lg mx-auto lg:mx-0">
                            Refresh your style with on-trend pieces from our
                            clothing collection.
                        </p>
                        <Link
                            href={`/collection/clothing/3`}
                            className="bg-orange-400 text-white font-semibold py-3 px-8 mt-8 rounded-md shadow-lg hover:bg-orange-500 transition duration-300 inline-flex items-center space-x-2"
                        >
                            <span>SHOP NOW</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};
