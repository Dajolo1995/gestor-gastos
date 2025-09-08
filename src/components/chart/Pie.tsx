// src/components/charts/SimplePie.tsx
import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { defaultPalette } from "@/tools/theme";

type Datum = { label: string; value: number };
type Props = { data: Datum[]; size?: number };

export default function SimplePie({ data, size = 300 }: Props) {
  const colors = useMemo(
    () => [...defaultPalette].sort(() => Math.random() - 0.5),
    [data]
  );

  const dataSource = useMemo(
    () => ({
      labels: data.map(d => d.label),
      datasets: [
        {
          data: data.map(d => d.value),
          backgroundColor: colors,
          borderWidth: 0,
        },
      ],
    }),
    [data, colors]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false, // <- importante para respetar el alto del contenedor
      plugins: { legend: { position: "bottom" as const } },
    }),
    []
  );

  return (
    <div style={{ width: size, height: size }}>
      <Pie data={dataSource} options={options} />
    </div>
  );
}
