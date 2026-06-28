"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { demoReport } from "@/lib/demo-data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

ChartJS.defaults.font.family =
  '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif';
ChartJS.defaults.color = "#7c857f";

const sage = "#5b8a72";
const clay = "#d98b5f";
const grid = "#ece9df";

const axisTitle = (text: string) => ({
  display: true,
  text,
  rotation: 0,
});

const legendOptions = {
  display: true as const,
  position: "bottom" as const,
  labels: { usePointStyle: true, padding: 16 },
};

export function WeightChart() {
  const { labels, weight, bodyFat } = demoReport.weightChart;

  return (
    <div className="relative h-[260px]">
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "体重(kg)",
              data: weight,
              borderColor: sage,
              backgroundColor: "rgba(91,138,114,.08)",
              borderWidth: 3,
              tension: 0.35,
              fill: true,
              pointRadius: 4,
              pointBackgroundColor: sage,
              yAxisID: "y",
            },
            {
              label: "体脂肪率(%)",
              data: bodyFat,
              borderColor: clay,
              backgroundColor: "transparent",
              borderWidth: 3,
              tension: 0.35,
              pointRadius: 4,
              pointBackgroundColor: clay,
              yAxisID: "y1",
              borderDash: [5, 4],
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: legendOptions },
          scales: {
            y: {
              position: "left",
              grid: { color: grid },
              title: axisTitle("kg"),
            },
            y1: {
              position: "right",
              grid: { drawOnChartArea: false },
              title: axisTitle("%"),
            },
            x: { grid: { color: grid } },
          },
        }}
      />
    </div>
  );
}

export function CalorieChart() {
  const { labels, intake, burn } = demoReport.calorieChart;

  return (
    <div className="relative h-[260px]">
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "摂取",
              data: intake,
              backgroundColor: clay,
              borderRadius: 6,
              barPercentage: 0.6,
            },
            {
              label: "消費",
              data: burn,
              backgroundColor: sage,
              borderRadius: 6,
              barPercentage: 0.6,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { ...legendOptions, labels: { usePointStyle: true, padding: 14 } },
          },
          scales: {
            y: { grid: { color: grid }, title: axisTitle("kcal") },
            x: { grid: { display: false } },
          },
        }}
      />
    </div>
  );
}

export function PfcChart() {
  const { labels, values } = demoReport.pfcChart;

  return (
    <div className="relative h-[260px]">
      <Doughnut
        data={{
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: [sage, clay, "#c9b97f"],
              borderWidth: 2,
              borderColor: "#fff",
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: {
            legend: { ...legendOptions, labels: { usePointStyle: true, padding: 14 } },
          },
        }}
      />
    </div>
  );
}
