import { InstagramIcon } from "lucide-react";
import Image from "next/image";

export const WhoWearWant = () => {
    return (
        <section className="px-4 py-8 md:px-12 md:py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-8">
                #WHO<span className="font-normal">WEAR</span>WHAT
            </h2>
            <div className="flex flex-wrap justify-center">
                {["g1", "g2", "g3", "g4", "g5", "g6"].map((g, idx) => (
                    <div
                        key={idx}
                        className=" w-1/2 sm:w-1/3 md:w-1/6 px-1 mb-4 relative overflow-hidden group"
                    >
                        <Image
                            width={500}
                            height={80}
                            src={`/${g}.png`}
                            alt="Gallery"
                            className="transition-transform duration-300 group-hover:scale-110 rounded-2xl"
                        />
                        <div className="absolute inset-0 bg-orange-500 bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-50 transition-opacity duration-300">
                            <a
                                href="#"
                                className="text-white text-3xl hover:text-gray-300"
                            >
                                <InstagramIcon className="size-18 transition-all duration-500 transform group-hover:scale-90 group-hover:rotate-180 group-hover:opacity-80" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
