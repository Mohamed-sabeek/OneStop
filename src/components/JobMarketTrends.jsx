import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { useLocation } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

const JobMarketTrends = () => {
    const canvasRef = useRef(null);
    const chartInstance = useRef(null);
    const location = useLocation();
    const isDashboard = location.pathname.includes('/dashboard');

    useEffect(() => {
        if (canvasRef.current) {
            // Destroy existing chart if it exists
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }

            const ctx = canvasRef.current.getContext('2d');
            chartInstance.current = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['AI Engineer', 'Cybersecurity Analyst', 'Cloud Architect', 'Data Scientist'],
                    datasets: [
                        {
                            label: 'Growth Index',
                            data: [85, 78, 65, 90],
                            backgroundColor: ['#BD1E51', '#F1B814', '#490B3D', '#BD1E51']
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        title: { display: true, text: 'Top Growing Careers' }
                    }
                }
            });
        }

        // Cleanup function to destroy chart on unmount
        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, []);

    if (isDashboard) {
        return (
            <section id="job-market-trends" className="w-full">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/20 rounded-lg text-gray-200">
                        <TrendingUp size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-white font-poppins">Global Market Trends</h2>
                </div>
                <div className="w-full h-[320px]">
                    <canvas ref={canvasRef} />
                </div>
            </section>
        );
    }

    return (
        <section id="job-market-trends" className="py-16 px-6 bg-[#0B1120]">
            <div className="bg-[#1E293B] rounded-xl shadow-lg p-6 max-w-5xl mx-auto border border-transparent">
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-100 font-poppins">
                    Job Market Trends
                </h2>
                <div className="h-[320px] w-full">
                    <canvas ref={canvasRef} />
                </div>
            </div>
        </section>
    );
};

export default JobMarketTrends;
