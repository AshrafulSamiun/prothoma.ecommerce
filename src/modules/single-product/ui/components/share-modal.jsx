"use client";
import { useEffect, useState } from "react";
import {
    Facebook,
    Instagram,
    Linkedin,
    Mail,
    Twitch,
    Twitter,
    X,
} from "lucide-react";
import { toast } from "sonner";

export const ShareModal = ({ onClose, productName }) => {
    const [media, setMedia] = useState("facebook");
    useEffect(() => {
        const handleEsc = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
            onClick={onClose}
        >
            <div
                className="bg-white p-6 rounded shadow-xl w-full max-w-xl relative animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
                inside
            >
                <button
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                    onClick={onClose}
                >
                    <X size={20} />
                </button>

                <h2 className="text-xl font-semibold font-sans mb-4">
                    Share this product
                </h2>

                <div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMedia("facebook")}
                            className={
                                media === "facebook"
                                    ? "p-2 rounded bg-orange-500 text-white"
                                    : "p-2 rounded bg-gray-200"
                            }
                        >
                            <Facebook />
                        </button>
                        <button
                            onClick={() => setMedia("x")}
                            className={
                                media === "x"
                                    ? "p-2 rounded bg-orange-500 text-white"
                                    : "p-2 rounded bg-gray-200"
                            }
                        >
                            <Twitter />
                        </button>
                        <button
                            onClick={() => setMedia("linkedin")}
                            className={
                                media === "linkedin"
                                    ? "p-2 rounded bg-orange-500 text-white"
                                    : "p-2 rounded bg-gray-200"
                            }
                        >
                            <Linkedin />
                        </button>
                        <button
                            onClick={() => setMedia("mail")}
                            className={
                                media === "mail"
                                    ? "p-2 rounded bg-orange-500 text-white"
                                    : "p-2 rounded bg-gray-200"
                            }
                        >
                            <Mail />
                        </button>
                        <button
                            onClick={() => setMedia("instagram")}
                            className={
                                media === "instagram"
                                    ? "p-2 rounded bg-orange-500 text-white"
                                    : "p-2 rounded bg-gray-200"
                            }
                        >
                            <Instagram />
                        </button>
                    </div>
                    <div className="flex items-center gap-5 w-full mt-5">
                        <p className="border border-gray-400 rounded px-5 py-3 w-3/4">{`https://www.${media}.com/${productName}`}</p>
                        <button
                            onClick={() => {
                                const link = `https://www.${media}.com/${productName}`;
                                navigator.clipboard.writeText(link);
                                toast.success("Link Copy.");
                            }}
                            className="flex gap-3 bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600 rounded"
                        >
                            Copy Link
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
