// app/404.jsx (or pages/404.jsx if using pages directory)
import Link from "next/link";

export default function Custom404() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="text-center">
                {/* Breadcrumb */}
                <p className="text-sm text-gray-500 mb-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>{" "}
                    / 404 Page
                </p>

                {/* 404 Number */}
                <h1 className="text-9xl font-bold text-gray-400 mb-4">404</h1>

                {/* Page Not Found */}
                <p className="text-xl text-gray-500 mb-6">Page Not Found</p>

                {/* Back to Home Button */}
                <Link
                    href="/"
                    className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded transition"
                >
                    Back To Home
                </Link>
            </div>
        </div>
    );
}
