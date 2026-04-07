"use client";
import React from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { curveCardinal } from "d3-shape";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip as ChartTooltip, // ✅ renamed
    Legend as ChartLegend, // ✅ renamed
} from "chart.js";

const Chart = () => {
    const cardinal = curveCardinal.tension(0.2);
    ChartJS.register(ArcElement, ChartTooltip, ChartLegend);

    const paiData = {
        labels: ["Pending Payment", "Received Payment", "Recent Orders"],
        datasets: [
            {
                label: "Overall Sales",
                data: [25, 60, 15], // sample data
                backgroundColor: [
                    "rgba(239, 68, 68, 0.8)", // red for pending
                    "rgba(34, 197, 94, 0.8)", // green for received
                    "rgba(59, 130, 246, 0.8)", // blue for orders
                ],
                borderColor: [
                    "rgba(239, 68, 68, 1)",
                    "rgba(34, 197, 94, 1)",
                    "rgba(59, 130, 246, 1)",
                ],
                borderWidth: 2,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                position: "top",
                labels: { font: { size: 10 } },
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.label}: ${context.raw}%`,
                },
            },
        },
        responsive: true,
    };

    const data = [
        { month: "Jan", laptop: 4000, phone: 3000, watch: 2000 },
        { month: "Feb", laptop: 3500, phone: 2500, watch: 1800 },
        { month: "Mar", laptop: 5000, phone: 4000, watch: 3000 },
        { month: "Apr", laptop: 4700, phone: 4200, watch: 2800 },
        { month: "May", laptop: 5200, phone: 4600, watch: 3100 },
        { month: "Jun", laptop: 6100, phone: 4900, watch: 3300 },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 pb-5">
            <div>
                <div className="w-full h-[400px] bg-white p-4 rounded shadow-md py-2">
                    <h2 className="text-xl font-semibold mb-4">
                        Product-wise Monthly Revenue
                    </h2>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 10, right: 30, left: 0, bottom: 50 }}
                        >
                            <defs>
                                <linearGradient
                                    id="colorLaptop"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#2563eb"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#2563eb"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="colorPhone"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#16a34a"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#16a34a"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="colorWatch"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#f59e0b"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#f59e0b"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />

                            <Area
                                type={cardinal}
                                dataKey="laptop"
                                stroke="#2563eb"
                                fill="url(#colorLaptop)"
                                strokeWidth={3}
                            />
                            <Area
                                type={cardinal}
                                dataKey="phone"
                                stroke="#16a34a"
                                fill="url(#colorPhone)"
                                strokeWidth={3}
                            />
                            <Area
                                type={cardinal}
                                dataKey="watch"
                                stroke="#f59e0b"
                                fill="url(#colorWatch)"
                                strokeWidth={3}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div>
                <div className="bg-white p-6 rounded shadow-md w-full  h-[400px]">
                    <h2 className="text-xl font-semibold mb-4 text-center">
                        Overall Sales
                    </h2>
                    <div className="w-full h-[300px]">
                        <Pie data={paiData} options={options} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chart;
