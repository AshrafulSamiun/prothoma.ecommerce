"use client";
import { useRouter } from "next/navigation";

export const AddButton = ({ text, route }) => {
    const router = useRouter();
    return (
        <button
            onClick={() => router.push(route)}
            className="cursor-pointer bg-orange-500 text-white md:px-4 md:py-2 px-2 py-1 md:text-sm text-[10px] rounded hover:bg-orange-600"
        >
            + {text}
        </button>
    );
};
