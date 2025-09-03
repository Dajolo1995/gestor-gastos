// src/lib/chart.ts
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, TimeScale, // escalas
  PointElement, LineElement, BarElement, ArcElement, // elementos
  Tooltip, Legend, Filler, Title, // plugins
} from "chart.js";

ChartJS.register(
  CategoryScale, LinearScale, TimeScale,
  PointElement, LineElement, BarElement, ArcElement,
  Tooltip, Legend, Filler, Title
);

export { ChartJS };
