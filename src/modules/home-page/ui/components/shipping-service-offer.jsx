import Image from "next/image";

export const ShippingServiceOffer = () => {
    return (
        <section className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="py-10 border-t border-b border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-y-0 text-center md:text-left">
                        {/* Free Shipping */}
                        <div className="flex justify-center items-center space-x-4 md:border-r border-gray-200 md:pr-8">
                            <Image
                                src="/icon1.png"
                                width={100}
                                height={100}
                                alt="icon"
                            />
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    Free Shipping
                                </h4>
                                <p className="text-sm text-gray-500">
                                    Free Shipping World Wide
                                </p>
                            </div>
                        </div>

                        {/* 24 X 7 Service */}
                        <div className="flex justify-center items-center space-x-4 md:border-r border-gray-200 md:px-8">
                            <div className="text-orange-500">
                                <Image
                                    src="/icon2.png"
                                    width={80}
                                    height={80}
                                    alt="icon"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    24 X 7 Service
                                </h4>
                                <p className="text-sm text-gray-500">
                                    Online Service For New Customer
                                </p>
                            </div>
                        </div>

                        {/* Festival Offer */}
                        <div className="flex justify-center items-center space-x-4 md:pl-8">
                            <Image
                                src="/icon3.png"
                                width={80}
                                height={80}
                                alt="icon"
                            />
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    Festival Offer
                                </h4>
                                <p className="text-sm text-gray-500">
                                    New Online Special Festival Offer
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
