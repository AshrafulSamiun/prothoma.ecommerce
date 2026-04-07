import React from "react";
import Image from "next/image";

const products = [
    {
        id: 1,
        title: "Couture Edge",
        subtitle: "Purple Mini Dress",
        price: 3.46,
        oldPrice: 3.64,
        discount: "5% Off",
        image: "/images/product1.jpg",
    },
    {
        id: 2,
        title: "Glamour Gaze",
        subtitle: "Chic Mini Dress",
        price: 3.4,
        discount: "5% Off",
        image: "/images/product2.jpg",
    },
    // …add rest of products here
];

const page = () => {
    return (
        <>
            <div className="bg-white">
                {/* Header */}
                <section className="text-center py-6">
                    <h1 className="text-3xl font-semibold">Collections</h1>
                    <p className="text-sm text-gray-500">HOME / TOP FILTER</p>
                </section>

                {/* Banner */}
                <div className="relative w-full max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center bg-gray-50 rounded-2xl overflow-hidden">
                        <div className="w-full md:w-1/3">
                            <Image
                                src="/images/banner-left.jpg"
                                alt="banner left"
                                width={400}
                                height={400}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="w-full md:w-1/3 p-6 text-center">
                            <h2 className="text-red-500 text-sm">
                                Fashion Style Forward
                            </h2>
                            <h1 className="text-2xl font-bold mt-2">
                                Get The Fashion You Deserve
                            </h1>
                            <p className="text-gray-500 mt-2 text-sm">
                                Where beauty meets inner a world of exquisite
                                products, expert tips that will empower your
                                unique beauty.
                            </p>
                        </div>
                        <div className="w-full md:w-1/3">
                            <Image
                                src="/images/banner-right.jpg"
                                alt="banner right"
                                width={400}
                                height={400}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between max-w-7xl mx-auto mt-6 gap-2 px-4">
                    <button className="border rounded px-4 py-2 text-sm">
                        Filter Panel
                    </button>
                    <select className="border rounded px-4 py-2 text-sm">
                        <option>Ascending Order</option>
                        <option>Descending Order</option>
                    </select>
                    <select className="border rounded px-4 py-2 text-sm">
                        <option>10 Products</option>
                        <option>20 Products</option>
                    </select>
                    <div className="flex space-x-2">
                        <button className="p-2 border rounded">
                            {/* grid icon */}🔳
                        </button>
                        <button className="p-2 border rounded">
                            {/* list icon */}📄
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-8 px-4">
                    {products.map((item) => (
                        <div
                            key={item.id}
                            className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition"
                        >
                            <div className="relative w-full h-64">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-medium">{item.title}</h3>
                                <p className="text-gray-500 text-sm">
                                    {item.subtitle}
                                </p>
                                <div className="flex items-center space-x-2 mt-2">
                                    <span className="text-lg font-bold">
                                        ${item.price}
                                    </span>
                                    {item.oldPrice && (
                                        <span className="line-through text-gray-400 text-sm">
                                            ${item.oldPrice}
                                        </span>
                                    )}
                                    <span className="text-red-500 text-xs">
                                        {item.discount}
                                    </span>
                                </div>
                                <p className="text-xs text-orange-500 mt-1">
                                    Limited Time Offer: {item.discount}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-10 space-x-2">
                    <button className="px-3 py-1 border rounded">‹</button>
                    <button className="px-3 py-1 bg-orange-500 text-white rounded">
                        1
                    </button>
                    <button className="px-3 py-1 border rounded">2</button>
                    <button className="px-3 py-1 border rounded">3</button>
                    <button className="px-3 py-1 border rounded">›</button>
                </div>
            </div>
        </>
    );
};

export default page;
