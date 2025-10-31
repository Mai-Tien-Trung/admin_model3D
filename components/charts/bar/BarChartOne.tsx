import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

export default function BarChartOne() {
  const [categories, setCategories] = useState<string[]>([]);
  const [seriesData, setSeriesData] = useState<number[]>([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/admin/analytics/logins-per-day")
      .then((res) => res.json())
      .then((json) => {
        console.log("API DATA:", json);

        const labels = Object.keys(json); // ["2025-09-17", "2025-09-21", ...]
        const values = Object.values(json).map((val) => Number(val));

        console.log("LABELS:", labels);
        console.log("VALUES:", values);

        setCategories(labels);
        setSeriesData(values);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const options: ApexOptions = {
    colors: ["#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 4, colors: ["transparent"] },
    xaxis: {
      categories: categories, // <-- lấy từ API
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { rotate: -45 }, // xoay cho dễ đọc
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
    },
    yaxis: { title: { text: "Login Count" } },
    grid: { yaxis: { lines: { show: true } } },
    fill: { opacity: 1 },
    tooltip: {
      y: { formatter: (val: number) => `${val} logins` },
    },
  };

  const series = [
    {
      name: "Logins",
      data: seriesData, // <-- lấy từ API
    },
  ];

  return (
    <div className="max-w-full overflow-x-auto custom-scrollbar">
      <div id="chartOne" className="min-w-[600px]">
        <Chart options={options} series={series} type="bar" height={300} />
      </div>
    </div>
  );
}
