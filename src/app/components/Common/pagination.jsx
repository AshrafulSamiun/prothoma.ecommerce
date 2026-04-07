import React from "react";

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages = [];
        const maxVisible = 5;

        let start = Math.max(1, currentPage - 2);
        let end = Math.min(totalPages, currentPage + 2);

        if (currentPage <= 3) {
            end = Math.min(totalPages, maxVisible);
        }

        if (currentPage >= totalPages - 2) {
            start = Math.max(1, totalPages - (maxVisible - 1));
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };

    const pages = getPages();

    return (
        <nav className="flex justify-center py-3">
            <ul className="flex items-center gap-2">
                {/* Prev */}
                <li>
                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="md:px-3 px-2 md:h-9 h-7 rounded border text-sm font-medium
              bg-white text-gray-600
              hover:bg-gray-100
              disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        ←
                    </button>
                </li>

                {/* First page */}
                {pages[0] > 1 && (
                    <>
                        <li>
                            <button
                                onClick={() => onPageChange(1)}
                                className="md:px-4 px-2 md:h-9 h-7 rounded-lg border text-sm
                  bg-white text-gray-700 hover:bg-gray-100"
                            >
                                1
                            </button>
                        </li>
                        <span className="px-2 text-gray-400">...</span>
                    </>
                )}

                {/* Pages */}
                {pages.map((page) => (
                    <li key={page}>
                        <button
                            onClick={() => onPageChange(page)}
                            className={`md:px-4 px-2 md:h-9 h-7 rounded text-sm font-semibold transition
                ${
                    page === currentPage
                        ? "bg-orange-600 text-white"
                        : "bg-white border text-gray-700 hover:bg-gray-100"
                }`}
                        >
                            {page}
                        </button>
                    </li>
                ))}

                {/* Last page */}
                {pages[pages.length - 1] < totalPages && (
                    <>
                        <span className="px-2 text-gray-400">...</span>
                        <li>
                            <button
                                onClick={() => onPageChange(totalPages)}
                                className="px-4 h-9 rounded-lg border text-sm
                  bg-white text-gray-700 hover:bg-gray-100"
                            >
                                {totalPages}
                            </button>
                        </li>
                    </>
                )}

                {/* Next */}
                <li>
                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="md:px-3 px-2 md:h-9 h-7 rounded border text-sm font-medium
              bg-white text-gray-600
              hover:bg-gray-100
              disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        →
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Pagination;
