export const CenterLoader = () => {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="relative">
                <div className="h-14 w-14 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
                <div className="absolute inset-0 rounded-full blur-md bg-indigo-400 opacity-40 animate-pulse"></div>
            </div>
        </div>
    );
};
