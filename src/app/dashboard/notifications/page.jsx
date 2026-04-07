import React from "react";
export const metadata = {
    title: "Cloud State | Notifications",
};

const page = () => {
    return (
        <>
            <div className="p-8">
                <h2 className="text-xl font-semibold mb-4">Notifications</h2>
                <div className="space-y-4">
                    {/* <!-- Notification Item --> */}
                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Your order has been successfully placed. Order ID:
                            #1013. Thank you for choosing us.
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 24 Jun 2024 02:29 PM
                        </p>
                    </div>

                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Your Refund request status has been rejected
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 21 Jun 2024 05:42 PM
                        </p>
                    </div>

                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Order Update: Your order #1008 has been updated and
                            current order status is in delivered. Thank you for
                            your patience!
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 21 Jun 2024 03:49 PM
                        </p>
                    </div>

                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Your order has been successfully placed. Order ID:
                            #1005. Thank you for choosing us.
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 21 Jun 2024 03:45 PM
                        </p>
                    </div>

                    {/* <!-- Add More Notifications --> */}
                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Order Update: Your order #1000 has been updated and
                            current order status is in shipped. Thank you for
                            your patience!
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 21 Jun 2024 03:34 PM
                        </p>
                    </div>

                    <div className="border-b pb-4 bg-white p-4 rounded">
                        <p className="text-gray-800">
                            Your order has been successfully placed. Order ID:
                            #1001. Thank you for choosing us.
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                            📅 21 Jun 2024 03:02 PM
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default page;
