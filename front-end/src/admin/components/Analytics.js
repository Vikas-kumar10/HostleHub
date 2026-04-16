import React, { useEffect, useState } from "react";
import { fetchAnalyticsData } from "../../api/adminApi";
import { Bar, Pie } from "react-chartjs-2";
import "chart.js/auto"; // Import for Chart.js auto-registration
import Sidebar from "./Sidebar";
import "../../css_admin/css_components/Analytics.css";

const Analytics = () => {
    const [analytics, setAnalytics] = useState({
        totalUsers: 0,
        totalSales: 0,
        totalOrders: 0,
        revenue: 0,
        categorySales: {},
    });

    useEffect(() => {
        const loadAnalytics = async () => {
            const data = await fetchAnalyticsData();
            if (data) {
                setAnalytics(data);
            }
        };
        loadAnalytics();
    }, []);

    // Sales by Category Chart Data
    const salesByCategoryData = {
        labels: Object.keys(analytics.categorySales),
        datasets: [
            {
                label: "Sales by Category",
                data: Object.values(analytics.categorySales),
                backgroundColor: ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"],
            },
        ],
    };

    return (
        <div className="admin-dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <h2>Analytics Dashboard</h2>

                <div className="stats-container">
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p>{analytics.totalUsers}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Sales</h3>
                        <p>₹{analytics.totalSales}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Orders</h3>
                        <p>{analytics.totalOrders}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Revenue</h3>
                        <p>₹{analytics.revenue}</p>
                    </div>
                </div>

                <div className="chart-container">
                    <h3>Sales by Category</h3>
                    <Pie data={salesByCategoryData} />
                </div>
            </div>
        </div>
    );
};

export default Analytics;
